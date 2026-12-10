// Sincronización del progreso con Supabase (sin librerías: API REST de Auth y PostgREST).
// Acceso con email y contraseña (sin confirmación por email). El email solo se usa para recuperar la
// contraseña olvidada: el enlace vuelve a la app con la sesión en la URL (#…type=recovery) y se pide una nueva. El progreso entero se guarda como un JSON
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

const traducir = (m) => (
  /invalid login credentials/i.test(m) ? 'Email o contraseña incorrectos'
  : /already registered|already exists/i.test(m) ? 'Ya existe una cuenta con ese email: pulsa «Entrar»'
  : /password should be at least|weak/i.test(m) ? 'La contraseña debe tener al menos 6 caracteres'
  : /rate limit|too many/i.test(m) ? 'Demasiados intentos seguidos: espera un rato y vuelve a probar'
  : /valid email|invalid format/i.test(m) ? 'Escribe un email válido'
  : /email not confirmed/i.test(m) ? 'Esta cuenta tiene el email sin confirmar: hay que confirmarlo en Supabase'
  : /banned/i.test(m) ? 'Esta cuenta está bloqueada'
  : /database error|unexpected_failure|500/i.test(m) ? 'Error del servidor al entrar: revisa la cuenta en Supabase'
  : m);

async function conTraduccion(fn) {
  try { return await fn(); } catch (e) { throw new Error(traducir(e.message)); }
}

// «nueva»: en la primera sincronización de este dispositivo manda la copia de la nube, si la hay.
async function entrarCon(d) {
  if (!d.user) d.user = await api('/auth/v1/user', { token: d.access_token });
  guardarSesion({ ...deSesion(d), nueva: true });
}

export const entrar = (email, password) => conTraduccion(async () =>
  entrarCon(await api('/auth/v1/token?grant_type=password', { method: 'POST', body: { email, password } })));

export const registrar = (email, password) => conTraduccion(async () => {
  const d = await api('/auth/v1/signup', { method: 'POST', body: { email, password } });
  // Si el email ya existía, Supabase no da sesión: se prueba a entrar con esa contraseña.
  if (!d.access_token) return entrarCon(await api('/auth/v1/token?grant_type=password', { method: 'POST', body: { email, password } }));
  return entrarCon(d);
});

export const recordar = (email) => conTraduccion(() => {
  const vuelta = encodeURIComponent(location.origin + location.pathname);
  return api(`/auth/v1/recover?redirect_to=${vuelta}`, { method: 'POST', body: { email } });
});

export const cambiarPassword = (password) => conTraduccion(async () => {
  await api('/auth/v1/user', { method: 'PUT', token: await token(), body: { password } });
});

// Vuelta desde el enlace de «He olvidado la contraseña»: la sesión llega en el fragmento (#access_token=…).
// Devuelve 'recuperar' si hay que pedir la contraseña nueva, un mensaje si el enlace falló, o null.
export async function leerRedireccion() {
  const h = location.hash.replace(/^#/, '');
  if (!/(^|&)(access_token|error_description)=/.test(h)) return null;
  const q = new URLSearchParams(h);
  history.replaceState(null, '', location.pathname + '#/ajustes');
  if (q.get('error_description')) return /expired|invalid/i.test(q.get('error_description')) ? 'El enlace ha caducado o ya se usó: pide otro' : q.get('error_description');
  await entrarCon({ access_token: q.get('access_token'), refresh_token: q.get('refresh_token'), expires_in: Number(q.get('expires_in')) || 3600 });
  return q.get('type') === 'recovery' ? 'recuperar' : 'dentro';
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
