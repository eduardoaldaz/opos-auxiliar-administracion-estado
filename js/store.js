// Progreso de la opositora, guardado en el navegador (localStorage).
// Si ha entrado con su email, cada cambio se sube además a su copia en la nube (js/sync.js).

const KEY = 'opos-mercy-v1';

const empty = () => ({
  ajustes: { fechaExamen: '', penalizacion: 1 / 3, nombre: 'Mercy', opo: 'age', fechas: {} },
  // fechaExamen es la fecha de la oposición del Estado (de antes de haber varias oposiciones); fechas: opo -> fecha.
  preguntas: {},   // id -> { vistas, ok, ko, ultima: 'ok'|'ko'|'blanco', ts }
  fallos: {},      // id -> { racha }  preguntas a repasar hasta acertarlas 2 veces seguidas
  tarjetas: {},    // id -> { caja, vence (YYYY-MM-DD) }
  tests: [],       // { ts, tipo, titulo, n, ok, ko, blanco, nota, segundos }
  psico: {},       // tipo -> { ok, ko }
  dias: {},        // YYYY-MM-DD -> número de respuestas ese día
  practico: {},    // id del supuesto -> { texto, marcas: [índices], hecho, ts }
});

function normalizar(datos) {
  const base = empty();
  return { ...base, ...datos, ajustes: { ...base.ajustes, ...(datos.ajustes || {}) }, practico: datos.practico || {} };
}

let state = load();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    return normalizar(JSON.parse(raw));
  } catch {
    return empty();
  }
}

let alGuardar = () => {};
export function onSave(fn) { alGuardar = fn; }

// Cada cambio local marca la hora (para saber qué copia es la más reciente) y avisa a la sincronización.
export function save() {
  state.actualizado = Date.now();
  localStorage.setItem(KEY, JSON.stringify(state));
  alGuardar();
}

// Sustituye el progreso por el que llega de la nube, conservando su hora (no es un cambio local).
export function reemplazar(datos) {
  state = normalizar(datos);
  localStorage.setItem(KEY, JSON.stringify(state));
}

// Guarda aparte el progreso local antes de sustituirlo por el de la nube, por si acaso.
export function guardarRespaldoLocal() {
  if (Object.keys(state.preguntas).length || state.tests.length) localStorage.setItem(KEY + '-antes-de-sincronizar', JSON.stringify(state));
}

export const get = () => state;

export function hoy(d = new Date()) {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return z.toISOString().slice(0, 10);
}

export function sumarDias(iso, n) {
  const d = new Date(iso + 'T12:00:00');
  d.setDate(d.getDate() + n);
  return hoy(d);
}

function marcarActividad() {
  const h = hoy();
  state.dias[h] = (state.dias[h] || 0) + 1;
}

// ---------- Preguntas de test ----------

/** resultado: 'ok' | 'ko' | 'blanco'. enRepaso: la pregunta viene de la cola de fallos. */
export function responder(id, resultado, enRepaso = false) {
  const p = state.preguntas[id] || { vistas: 0, ok: 0, ko: 0 };
  p.vistas++;
  if (resultado === 'ok') p.ok++;
  if (resultado === 'ko') p.ko++;
  p.ultima = resultado;
  p.ts = Date.now();
  state.preguntas[id] = p;

  if (resultado === 'ok') {
    if (state.fallos[id]) {
      state.fallos[id].racha++;
      if (state.fallos[id].racha >= 2) delete state.fallos[id];
    }
  } else {
    // Un fallo o un blanco la manda (o la devuelve) a la cola de repaso.
    state.fallos[id] = { racha: 0 };
  }
  if (enRepaso && resultado !== 'ok' && state.fallos[id]) state.fallos[id].racha = 0;
  marcarActividad();
}

export function guardarTest(t) {
  state.tests.push({ ...t, opo: state.ajustes.opo, ts: Date.now() });
  save();
}

/** Nota sobre 10 con la penalización configurada (por defecto, cada fallo resta 1/3 de acierto). */
export function nota(ok, ko, n) {
  if (!n) return 0;
  const pen = Number(state.ajustes.penalizacion) || 0;
  return Math.max(0, ((ok - ko * pen) / n) * 10);
}

// ---------- Tarjetas (repetición espaciada, cajas de Leitner) ----------

const INTERVALOS = [0, 1, 3, 7, 14, 30, 60, 120]; // días hasta volver a ver la tarjeta, por caja

export function tarjetaPendiente(id) {
  const t = state.tarjetas[id];
  return !t || t.vence <= hoy();
}

export function tarjetaNueva(id) {
  return !state.tarjetas[id];
}

/** calidad: 0 = no la sabía, 1 = la sabía con dudas, 2 = la sabía bien */
export function calificarTarjeta(id, calidad) {
  const t = state.tarjetas[id] || { caja: 0 };
  if (calidad === 0) t.caja = 0;
  else if (calidad === 1) t.caja = Math.max(1, t.caja);
  else t.caja = Math.min(INTERVALOS.length - 1, t.caja + 1);
  t.vence = sumarDias(hoy(), calidad === 0 ? 0 : INTERVALOS[t.caja] || 1);
  state.tarjetas[id] = t;
  marcarActividad();
  save();
}

export function cajaTarjeta(id) {
  return state.tarjetas[id]?.caja ?? -1;
}

// ---------- Psicotécnicos ----------

export function responderPsico(tipo, ok) {
  const s = state.psico[tipo] || { ok: 0, ko: 0 };
  ok ? s.ok++ : s.ko++;
  state.psico[tipo] = s;
  marcarActividad();
}

// ---------- Oposiciones ----------
// Las preguntas y tarjetas tienen identificadores distintos en cada oposición (salvo las que comparten a
// propósito), así que el progreso convive en el mismo estado. Los tests se etiquetan con su oposición.

export const opo = () => state.ajustes.opo || 'age';
export const testsDe = (id = opo()) => state.tests.filter((t) => (t.opo || 'age') === id);

export function setOpo(id) {
  state.ajustes.opo = id;
  save();
}

export function fechaExamen(id = opo()) {
  const f = state.ajustes.fechas || {};
  return id in f ? f[id] : id === 'age' ? state.ajustes.fechaExamen || '' : '';
}

export function setFechaExamen(v, id = opo()) {
  state.ajustes.fechas = { ...(state.ajustes.fechas || {}), [id]: v };
  if (id === 'age') state.ajustes.fechaExamen = v;
  save();
}

// ---------- Supuestos prácticos ----------

export const practico = (id) => state.practico[id] || { texto: '', marcas: [], hecho: false };

export function guardarPractico(id, cambios, actividad = false) {
  state.practico[id] = { ...practico(id), ...cambios, ts: Date.now() };
  if (actividad) marcarActividad();
  save();
}

// ---------- Racha ----------

export function racha() {
  let n = 0;
  let d = hoy();
  if (!state.dias[d]) d = sumarDias(d, -1); // si hoy aún no ha estudiado, la racha sigue viva hasta medianoche
  while (state.dias[d]) {
    n++;
    d = sumarDias(d, -1);
  }
  return n;
}

// ---------- Ajustes y copia de seguridad ----------

export function setAjuste(k, v) {
  state.ajustes[k] = v;
  save();
}

export function exportar() {
  return JSON.stringify({ app: 'opos-mercy', version: 1, fecha: new Date().toISOString(), datos: state });
}

export function importar(texto) {
  const obj = JSON.parse(texto);
  if (obj.app !== 'opos-mercy' || !obj.datos) throw new Error('No es una copia de Opos Mercy');
  state = normalizar(obj.datos);
  save();
}

export function borrarTodo() {
  state = empty();
  save();
}
