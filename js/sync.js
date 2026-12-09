// Sincronización del progreso con Supabase (sin librerías: API REST de Auth y PostgREST).
// Acceso sin contraseña: enlace de un solo uso enviado por email. Al pulsarlo vuelve a la app con la
// sesión en la URL; si se abre en otro navegador (p. ej. app instalada en iPhone), se puede pegar el enlace. El progreso entero se guarda como un JSON
// por usuario en la tabla public.progreso, protegida con RLS (cada usuario solo ve su fila).
// Si no hay conexión, la app sigue funcionando con localStorage y sincroniza al volver.

import { SUPABASE_URL, SUPABASE_KEY } from './config.js';

const SKEY = 'opos-sesion';
const configurado = () => Boolean(SUPABASE_URL && SUPABASE_KEY);

let sesion = leerSesion();
let estado = { ultima: null, error: null, ocupado: false };
let alCambiar = () => {};
let temporizador = null;

function leerSesion() {
  try { return JSON.parse(localStorage.getItem(SKEY)) || null; } catch { return null; }
}
function guardarSesion(s) {
  sesion = s;
  if (s) localStorage.setItem(SKEY, JSON.stringify(s)); else localStorage.removeItem(SKEY);
}

async function api(ruta, { method = 'GET', body, token, headers = {} } = {}) {
  const r = await fetch(SUPABASE_URL + ruta, {
    method,
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${token || SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const texto = await r.text();
  const datos = texto ? JSON.parse(texto) : null;
  if (!r.ok) {
    const msg = datos?.msg || datos?.message || datos?.error_description || datos?.error || `Error ${r.status}`;
    throw new Error(msg);
  }
  return datos;
}

function deSesion(d) {
  return {
    access: d.access_token,
    refresh: d.refresh_token,
    expira: Date.now() + (d.expires_in || 3600) * 1000,
    email: d.user?.email || sesion?.email,
    uid: d.user?.id || sesion?.uid,
  };
}

async function token() {
  if (!sesion) return null;
  if (Date.now() < sesion.expira - 60_000) return sesion.access;
  try {
    const d = await api('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: sesion.refresh } });
    guardarSesion({ ...deSesion(d), nueva: sesion.nueva });
    return sesion.access;
  } catch (e) {
    // Refresh caducado o revocado: hay que volver a entrar.
    if (/invalid|not valid|expired|not found|revoked/i.test(e.message)) { guardarSesion(null); throw new Error("La sesión ha caducado: vuelve a entrar con tu email"); }
    throw e;
  }
}

// ---------- API pública ----------

export const disponible = configurado;
export const usuario = () => (sesion ? { email: sesion.email } : null);
export const info = () => ({ ...estado });
export function onCambio(fn) { alCambiar = fn; }

export async function pedirEnlace(email) {
  const vuelta = encodeURIComponent(location.origin + location.pathname);
  await api(`/auth/v1/otp?redirect_to=${vuelta}`, { method: 'POST', body: { email, create_user: true } });
}

// «nueva»: en la primera sincronización de este dispositivo manda la copia de la nube, si la hay.
async function entrarCon(d) {
  if (!d.user) d.user = await api('/auth/v1/user', { token: d.access_token });
  guardarSesion({ ...deSesion(d), nueva: true });
}

// Vuelta desde el enlace del email: la sesión llega en el fragmento (#access_token=…).
// Devuelve true si ha entrado, un mensaje de error si el enlace falló, o null si no venía de un enlace.
export async function leerRedireccion() {
  const h = location.hash.replace(/^#/, '');
  if (!/(^|&)(access_token|error_description)=/.test(h)) return null;
  const q = new URLSearchParams(h);
  history.replaceState(null, '', location.pathname + '#/ajustes');
  if (q.get('error_description')) return q.get('error_description').replace(/\+/g, ' ');
  await entrarCon({ access_token: q.get('access_token'), refresh_token: q.get('refresh_token'), expires_in: Number(q.get('expires_in')) || 3600 });
  return true;
}

// Entrar pegando el enlace del email (útil si el enlace se abre en otro navegador).
export async function entrarConEnlace(texto) {
  let u;
  try { u = new URL(texto.trim()); } catch { throw new Error('Eso no parece el enlace del email'); }
  const token_hash = u.searchParams.get('token');
  if (!token_hash) throw new Error('Eso no parece el enlace del email');
  const type = u.searchParams.get('type') || 'magiclink';
  await entrarCon(await api('/auth/v1/verify', { method: 'POST', body: { type: type === 'signup' ? 'signup' : 'magiclink', token_hash } }));
}

export async function salir() {
  try { if (sesion) await api('/auth/v1/logout', { method: 'POST', token: sesion.access }); } catch { /* sin conexión: basta con olvidar la sesión */ }
  guardarSesion(null);
  estado = { ultima: null, error: null, ocupado: false };
}

// Descarga la copia de la nube. Devuelve { datos, actualizado } o null si no hay fila.
async function bajar() {
  const t = await token();
  const filas = await api(`/rest/v1/progreso?select=datos,actualizado&user_id=eq.${sesion.uid}`, { token: t });
  return filas?.[0] || null;
}

async function subir(datos) {
  const t = await token();
  await api('/rest/v1/progreso?on_conflict=user_id', {
    method: 'POST',
    token: t,
    headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
    body: { user_id: sesion.uid, datos, actualizado: new Date(datos.actualizado || Date.now()).toISOString() },
  });
}

// Sincroniza en los dos sentidos: gana la versión modificada más recientemente.
// Excepción: la primera vez en un dispositivo, si ya hay copia en la nube, se baja esa
// (antes se llama a respaldar() para guardar aparte lo que hubiera en el dispositivo).
// getLocal() devuelve el estado local; setLocal(datos) lo reemplaza. Devuelve 'bajado', 'subido' o 'igual'.
export async function sincronizar(getLocal, setLocal, respaldar = () => {}) {
  if (!configurado() || !sesion || estado.ocupado) return null;
  estado = { ...estado, ocupado: true, error: null };
  alCambiar();
  try {
    const local = getLocal();
    const remoto = await bajar();
    const tLocal = local.actualizado || 0;
    const tRemoto = remoto ? new Date(remoto.actualizado).getTime() : 0;
    let res = 'igual';
    if (remoto && sesion.nueva) { respaldar(); setLocal(remoto.datos); res = 'bajado'; }
    else if (remoto && tRemoto > tLocal) { setLocal(remoto.datos); res = 'bajado'; }
    else if (!remoto || tLocal > tRemoto) { await subir(local); res = 'subido'; }
    if (sesion?.nueva) guardarSesion({ ...sesion, nueva: false });
    estado = { ultima: Date.now(), error: null, ocupado: false };
    alCambiar(res);
    return res;
  } catch (e) {
    estado = { ...estado, error: navigator.onLine ? e.message : 'Sin conexión', ocupado: false };
    alCambiar();
    return null;
  }
}

// Subida diferida tras cada cambio local (agrupa varias respuestas seguidas en una sola petición).
export function programarSubida(getLocal) {
  if (!configurado() || !sesion || sesion.nueva) return;
  clearTimeout(temporizador);
  temporizador = setTimeout(async () => {
    try {
      await subir(getLocal());
      estado = { ultima: Date.now(), error: null, ocupado: false };
    } catch (e) {
      estado = { ...estado, error: navigator.onLine ? e.message : 'Sin conexión' };
    }
    alCambiar();
  }, 2500);
}
