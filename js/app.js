// Opos Mercy — app de estudio. Sin dependencias: rutas por hash y pantallas como funciones.

import * as S from './store.js';
import * as Sync from './sync.js';
import { BLOQUES, EXAMEN, tema, todos, todasPreguntas, todasClaves } from '../data/temario.js';
import { TIPOS, generar } from './psico.js';
import { EXAMENES, TABLAS } from '../data/examenes.js';

const app = document.getElementById('app');
const LETRAS = ['a', 'b', 'c', 'd', 'e'];

// ---------- Utilidades ----------

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const fmtNota = (n) => n.toFixed(2).replace('.', ',');
const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;

function toast(msg) {
  document.querySelector('.toast')?.remove();
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.append(t);
  setTimeout(() => t.remove(), 2400);
}

function diasHasta(iso) {
  if (!iso) return null;
  const a = new Date(S.hoy() + 'T12:00:00');
  const b = new Date(iso + 'T12:00:00');
  return Math.round((b - a) / 86400000);
}

// ---------- Métricas ----------

function dominioTema(t) {
  const st = S.get().preguntas;
  if (!t.preguntas.length) return { dominio: 0, vistas: 0, total: 0 };
  let bien = 0, vistas = 0;
  for (const p of t.preguntas) {
    const s = st[p.id];
    if (!s) continue;
    vistas++;
    if (s.ultima === 'ok') bien++;
  }
  return { dominio: pct(bien, t.preguntas.length), vistas, total: t.preguntas.length };
}

function idsFallos() {
  const oficiales = EXAMENES.flatMap((x) => [...x.parte1, ...x.parte2, ...x.reserva]);
  const mapa = new Map([...todasPreguntas(), ...oficiales].map((p) => [p.id, p]));
  return Object.keys(S.get().fallos).filter((id) => mapa.has(id)).map((id) => mapa.get(id));
}

function colaTarjetas(temaIds = null, maxNuevas = 12) {
  let claves = todasClaves();
  if (temaIds?.length) claves = claves.filter((k) => temaIds.includes(k.tema));
  const repaso = claves.filter((k) => !S.tarjetaNueva(k.id) && S.tarjetaPendiente(k.id));
  const nuevas = claves.filter((k) => S.tarjetaNueva(k.id)).slice(0, maxNuevas);
  return [...shuffle(repaso), ...nuevas];
}

function pendientesRepaso() {
  return todasClaves().filter((k) => !S.tarjetaNueva(k.id) && S.tarjetaPendiente(k.id)).length;
}

function temaRecomendado() {
  const listos = todos().filter((t) => t.listo);
  if (!listos.length) return null;
  return listos
    .map((t) => ({ t, d: dominioTema(t) }))
    .sort((a, b) => a.d.dominio - b.d.dominio || a.d.vistas - b.d.vistas || a.t.id - b.t.id)[0].t;
}

function actualizarBadge() {
  const b = document.querySelector('[data-badge="tarjetas"]');
  const n = pendientesRepaso();
  b.hidden = !n;
  b.textContent = n > 99 ? '99+' : n;
}

// ---------- Sesión de test ----------

let sesion = null;
let resultado = null;
let reloj = null;

function prepararPregunta(p) {
  if (p.psico || p.fijo) return { ...p };
  const orden = shuffle(p.o.map((_, i) => i));
  return { ...p, o: orden.map((i) => p.o[i]), c: orden.indexOf(p.c) };
}

function iniciarTest({ titulo, items, modo = 'practica', minutos = 0, tipo = 'test', enRepaso = false, corte = 0, cortes = null }) {
  if (!items.length) return toast('No hay preguntas disponibles todavía');
  sesion = {
    titulo, modo, tipo, enRepaso, corte, cortes,
    items: items.map(prepararPregunta),
    resp: items.map(() => null),
    revelada: items.map(() => false),
    i: 0,
    inicio: Date.now(),
    limite: minutos ? minutos * 60 : 0,
  };
  location.hash = '#/test';
}

function registrar(idx) {
  const it = sesion.items[idx];
  const r = sesion.resp[idx];
  const res = r === null ? 'blanco' : r === it.c ? 'ok' : 'ko';
  if (it.psico) {
    if (res !== 'blanco') S.responderPsico(it.psico, res === 'ok');
  } else {
    S.responder(it.id, res, sesion.enRepaso);
  }
  return res;
}

function entregar() {
  clearInterval(reloj);
  const s = sesion;
  let ok = 0, ko = 0, blanco = 0;
  s.items.forEach((it, i) => {
    const r = s.resp[i];
    if (s.modo === 'examen') registrar(i);
    else if (!s.revelada[i]) registrar(i); // preguntas no contestadas en práctica cuentan como blanco
    if (r === null) blanco++;
    else if (r === it.c) ok++;
    else ko++;
  });
  const n = s.items.length;
  const segundos = Math.round((Date.now() - s.inicio) / 1000);
  const nota = S.nota(ok, ko, n);
  S.guardarTest({ tipo: s.tipo, titulo: s.titulo, modo: s.modo, n, ok, ko, blanco, nota, segundos });
  resultado = { ...s, ok, ko, blanco, n, nota, segundos };
  sesion = null;
  location.hash = '#/resultado';
}

// ---------- Pantallas ----------

const views = {};
let onKey = null;
let actions = {};

views.hoy = () => {
  const st = S.get();
  const dias = diasHasta(st.ajustes.fechaExamen);
  const racha = S.racha();
  const hoyN = st.dias[S.hoy()] || 0;
  const ultimos = st.tests.slice(-5);
  const media = ultimos.length ? ultimos.reduce((a, t) => a + t.nota, 0) / ultimos.length : null;
  const tarjetas = colaTarjetas().length;
  const fallos = idsFallos().length;
  const rec = temaRecomendado();
  const fecha = new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });

  const tarea = (hecha, titulo, detalle, act, extra = '') => `
    <li><button class="list-item" style="all:unset;display:flex;align-items:center;gap:12px;padding:14px 0;width:100%;cursor:pointer" data-act="${act}" ${extra}>
      <span class="num ${hecha ? 'ready' : ''}">${hecha ? '✓' : '•'}</span>
      <span class="grow"><b>${titulo}</b><br><span class="muted small">${detalle}</span></span>
      <span class="chev">›</span>
    </button></li>`;

  actions = {
    tarjetas: () => (location.hash = '#/tarjetas'),
    fallos: () => iniciarTest({ titulo: 'Repaso de fallos', items: shuffle(idsFallos()).slice(0, 20), enRepaso: true, tipo: 'repaso' }),
    tema: () => rec && iniciarTest({ titulo: `Tema ${rec.id}`, items: shuffle(rec.preguntas).slice(0, 15), tipo: 'tema' }),
    psico: () => iniciarTest({ titulo: 'Psicotécnicos', items: generar(10), tipo: 'psico' }),
    simulacro: () => simulacro(),
  };

  return `
  <div class="stack">
    <header class="stack-sm">
      <p class="muted small">${esc(fecha.charAt(0).toUpperCase() + fecha.slice(1))}</p>
      <div class="row between"><h1>Hola, ${esc(st.ajustes.nombre)}</h1>${botonAjustes}</div>
    </header>

    <div class="desk-cols">
      <div class="stack">
        ${dias !== null && dias >= 0 ? `
        <div class="card accent">
          <div class="row between">
            <div><div class="stat">${dias}</div><div class="stat-label">${dias === 1 ? 'día' : 'días'} para el examen</div></div>
            <div style="text-align:right"><div class="stat">${Math.ceil(dias / 7)}</div><div class="stat-label">semanas</div></div>
          </div>
        </div>` : `
        <a class="card flat row between" href="#/ajustes">
          <span><b>¿Cuándo es el examen?</b><br><span class="muted small">Ponlo en Ajustes y verás la cuenta atrás.</span></span><span class="chev">›</span>
        </a>`}

        <section class="card">
          <h2>Tu plan de hoy</h2>
          <ul class="list" style="margin-top:6px">
            ${tarea(tarjetas === 0, 'Tarjetas de memoria', tarjetas ? `${plural(tarjetas, 'tarjeta', 'tarjetas')} para hoy` : 'Al día. ¡Bien!', 'tarjetas')}
            ${tarea(fallos === 0, 'Repasar fallos', fallos ? `${plural(fallos, 'pregunta', 'preguntas')} por volver a acertar` : 'No tienes fallos pendientes', fallos ? 'fallos' : 'tema')}
            ${rec ? tarea(false, `Test del tema ${rec.id}`, `${esc(rec.titulo)} · 15 preguntas`, 'tema') : ''}
            ${tarea(false, 'Psicotécnicos', '10 ejercicios variados', 'psico')}
          </ul>
        </section>
      </div>

      <div class="stack">
        <div class="grid-2">
          <div class="card"><div class="stat">${racha}</div><div class="stat-label">${racha === 1 ? 'día seguido' : 'días seguidos'}</div></div>
          <div class="card"><div class="stat">${hoyN}</div><div class="stat-label">respuestas hoy</div></div>
        </div>
        <div class="card">
          <div class="row between"><span class="muted small">Media de tus últimos tests</span><b>${media === null ? '—' : fmtNota(media)}</b></div>
          <div class="bar" style="margin-top:10px"><i style="width:${media === null ? 0 : media * 10}%"></i></div>
        </div>
        <button class="btn primary block" data-act="simulacro">Hacer un simulacro de examen</button>
      </div>
    </div>
  </div>`;
};

let bloqueTemario = 1;
views.temario = (bloque) => {
  if (bloque) bloqueTemario = Number(bloque) || 1;
  const temas = todos();
  const b = BLOQUES.find((x) => x.id === bloqueTemario) || BLOQUES[0];
  const lista = temas.filter((t) => t.bloque === b.id);
  const listos = lista.filter((t) => t.listo).length;
  actions = { bloque: (el) => (location.hash = `#/temario/${el.dataset.b}`) };
  return `
  <div class="stack">
    <h1>Temario</h1>
    <div class="tabs" role="tablist" style="max-width:520px">
      ${BLOQUES.map((x) => `<button role="tab" aria-selected="${x.id === b.id}" data-act="bloque" data-b="${x.id}">Bloque ${x.id === 1 ? 'I' : 'II'} · ${temas.filter((t) => t.bloque === x.id).length} temas</button>`).join('')}
    </div>
    <p class="muted small">${esc(b.nombre)} · ${listos} de ${lista.length} temas listos</p>
    ${lista.length ? `<ul class="list tema-grid">
      ${lista.map((t) => {
        const d = dominioTema(t);
        return `<li><a class="list-item card flat" href="#/tema/${t.id}">
          <span class="num ${t.listo ? 'ready' : ''}">${t.num || t.id}</span>
          <span class="grow">
            <span class="tema-tit">${esc(t.titulo)}</span>
            ${t.listo
              ? `<span class="row" style="gap:10px;margin-top:6px"><span class="bar" style="flex:1"><i style="width:${d.dominio}%"></i></span><span class="tiny muted">${d.dominio}%</span></span>`
              : `<span class="tag" style="margin-top:6px">En preparación</span>`}
          </span>
          <span class="chev">›</span>
        </a></li>`;
      }).join('')}
    </ul>` : `<p class="muted small">Pendiente de confirmar la lista de temas con la convocatoria.</p>`}
  </div>`;
};

views.tema = (id, tab = 'esquema') => {
  const t = tema(id);
  if (!t) return views.temario();
  const d = dominioTema(t);
  const fallosTema = idsFallos().filter((p) => p.tema === t.id);

  actions = {
    tab: (el) => (location.hash = `#/tema/${t.id}/${el.dataset.tab}`),
    test10: () => iniciarTest({ titulo: `Tema ${t.id}`, items: shuffle(t.preguntas).slice(0, 10), tipo: 'tema' }),
    testAll: () => iniciarTest({ titulo: `Tema ${t.id} completo`, items: shuffle(t.preguntas), tipo: 'tema' }),
    examen: () => iniciarTest({ titulo: `Tema ${t.id} · examen`, items: shuffle(t.preguntas).slice(0, 20), modo: 'examen', minutos: 20, tipo: 'tema' }),
    fallos: () => iniciarTest({ titulo: `Fallos del tema ${t.id}`, items: shuffle(fallosTema), enRepaso: true, tipo: 'repaso' }),
    tarjetas: () => (location.hash = `#/tarjetas/${t.id}`),
  };

  let cuerpo;
  if (!t.listo) {
    cuerpo = `<div class="card empty"><p><b>Tema en preparación</b></p><p class="small" style="margin-top:6px">Su esquema, sus datos clave y sus preguntas se añadirán pronto.</p></div>`;
  } else if (tab === 'claves') {
    cuerpo = `
    <div class="card">
      <table class="claves">${t.claves.map((k) => `<tr><td>${esc(k.f)}</td><td>${esc(k.b)} <span class="ref">${esc(k.r)}</span></td></tr>`).join('')}</table>
    </div>
    <button class="btn block" data-act="tarjetas">Repasar estas tarjetas</button>`;
  } else if (tab === 'test') {
    cuerpo = `
    <div class="grid">
      <button class="card" style="text-align:left;cursor:pointer" data-act="test10"><b>Test rápido</b><br><span class="muted small">10 preguntas con la solución al momento</span></button>
      <button class="card" style="text-align:left;cursor:pointer" data-act="testAll"><b>Todas las preguntas</b><br><span class="muted small">${t.preguntas.length} preguntas con la solución al momento</span></button>
      <button class="card" style="text-align:left;cursor:pointer" data-act="examen"><b>Modo examen</b><br><span class="muted small">20 preguntas, 20 minutos, los fallos restan</span></button>
      ${fallosTema.length ? `<button class="card" style="text-align:left;cursor:pointer" data-act="fallos"><b>Repasar mis fallos</b><br><span class="muted small">${plural(fallosTema.length, 'pregunta', 'preguntas')}</span></button>` : ''}
    </div>`;
  } else {
    cuerpo = `<article class="card esquema">${t.esquema}</article>`;
  }

  return `
  <div class="stack">
    <a class="back" href="#/temario">‹ Temario</a>
    <header class="stack-sm">
      <span class="tag">${t.bloque === 2 ? `Bloque II · Tema ${t.num}` : `Bloque I · Tema ${t.id}`}</span>
      <h1>${esc(t.titulo)}</h1>
      ${t.desc ? `<p class="muted">${esc(t.desc)}</p>` : ''}
      ${t.listo ? `<p class="muted small">${t.preguntas.length} preguntas · ${t.claves.length} datos clave · dominio ${d.dominio}%</p>` : ''}
    </header>
    ${t.listo ? `<div class="tabs" role="tablist">
      ${[['esquema', 'Esquema'], ['claves', 'Datos clave'], ['test', 'Test']].map(([k, l]) => `<button role="tab" aria-selected="${tab === k}" data-act="tab" data-tab="${k}">${l}</button>`).join('')}
    </div>` : ''}
    ${cuerpo}
  </div>`;
};

function simulacro() {
  const { bloqueI, psico: nPsico } = EXAMEN.parte1;
  const delBloque = (b, n) => shuffle(todasPreguntas().filter((p) => tema(p.tema).bloque === b)).slice(0, n);
  const parte1 = [...delBloque(1, bloqueI), ...generar(nPsico)];
  const parte2 = delBloque(2, EXAMEN.parte2.bloqueII);
  iniciarTest({
    titulo: 'Simulacro completo',
    items: [...parte1, ...parte2],
    modo: 'examen',
    minutos: EXAMEN.minutos,
    tipo: 'simulacro',
    corte: parte1.length,
    cortes: EXAMENES[0].cortes,
  });
}

function examenOficial(id, modo) {
  const x = EXAMENES.find((e) => e.id === id);
  iniciarTest({
    titulo: `${x.titulo} (${x.fecha})`,
    items: [...x.parte1, ...x.parte2],
    modo,
    minutos: modo === 'examen' ? EXAMEN.minutos : 0,
    tipo: 'oficial',
    corte: x.parte1.length,
    cortes: x.cortes,
  });
}

// Puntuación por partes como en el examen: aciertos − fallos/3, comparada con la puntuación directa mínima real.
function puntuarPartes(r) {
  const tramos = [[0, r.corte, EXAMEN.parte1], [r.corte, r.items.length, EXAMEN.parte2]];
  return tramos.map(([a, b, cfg], k) => {
    const corteReal = (r.cortes || [])[k];
    let ok = 0, ko = 0;
    for (let i = a; i < b; i++) {
      if (r.resp[i] === null) continue;
      if (r.resp[i] === r.items[i].c) ok++; else ko++;
    }
    const n = b - a;
    const directa = Math.max(0, ok - ko * EXAMEN.penalizacion);
    const puntos = n ? (directa / n) * cfg.sobre : 0;
    return { nombre: k === 0 ? '1ª parte · Bloque I + psicotécnicos' : '2ª parte · Bloque II', n, ok, ko, directa, puntos, sobre: cfg.sobre, minimo: cfg.minimo, corteReal };
  });
}

let practicarSel = { temas: [], n: 20, modo: 'practica', psico: Object.keys(TIPOS) };

views.practicar = () => {
  const listos = todos().filter((t) => t.listo);
  const fallos = idsFallos();
  const total = todasPreguntas().length;
  const sel = practicarSel;

  actions = {
    rapido: () => iniciarTest({ titulo: 'Test rápido', items: shuffle(todasPreguntas()).slice(0, 10), tipo: 'rapido' }),
    simulacro: () => simulacro(),
    oficial: (el) => examenOficial(el.dataset.id, el.dataset.modo),
    fallos: () => iniciarTest({ titulo: 'Repaso de fallos', items: shuffle(fallos).slice(0, 25), enRepaso: true, tipo: 'repaso' }),
    toggleTema: (el) => {
      const id = Number(el.dataset.id);
      sel.temas = sel.temas.includes(id) ? sel.temas.filter((x) => x !== id) : [...sel.temas, id];
      route();
    },
    n: (el) => { sel.n = Number(el.dataset.n); route(); },
    modo: (el) => { sel.modo = el.dataset.modo; route(); },
    custom: () => {
      const temas = sel.temas.length ? sel.temas : listos.map((t) => t.id);
      const items = shuffle(todasPreguntas().filter((p) => temas.includes(p.tema))).slice(0, sel.n);
      const titulo = sel.temas.length === 1 ? `Tema ${sel.temas[0]}` : `Temas ${temas.join(', ')}`;
      iniciarTest({ titulo, items, modo: sel.modo, minutos: sel.modo === 'examen' ? Math.ceil(sel.n * 0.8) : 0, tipo: 'personalizado' });
    },
    togglePsico: (el) => {
      const k = el.dataset.k;
      sel.psico = sel.psico.includes(k) ? sel.psico.filter((x) => x !== k) : [...sel.psico, k];
      if (!sel.psico.length) sel.psico = [k];
      route();
    },
    psico: () => iniciarTest({ titulo: 'Psicotécnicos', items: generar(15, sel.psico), tipo: 'psico' }),
  };

  return `
  <div class="stack">
    <h1>Practicar</h1>

    <div class="desk-3 grid">
      <button class="card accent" style="text-align:left;cursor:pointer" data-act="simulacro">
        <b style="font-size:1.05rem">Simulacro de examen</b><br>
        <span class="muted small">Como el examen real: 30 de Bloque I + 30 psicotécnicos + 50 de Bloque II · 110 min · los fallos restan 1/3</span>
      </button>
      <button class="card" style="text-align:left;cursor:pointer" data-act="rapido">
        <b style="font-size:1.05rem">Test rápido</b><br><span class="muted small">10 preguntas al azar de ${total}</span>
      </button>
      <button class="card" style="text-align:left;cursor:pointer" data-act="fallos" ${fallos.length ? '' : 'disabled'}>
        <b style="font-size:1.05rem">Repaso de fallos</b><br><span class="muted small">${fallos.length ? plural(fallos.length, 'pregunta pendiente', 'preguntas pendientes') : 'Sin fallos pendientes'}</span>
      </button>
    </div>

    <section class="card stack-sm">
      <h2>Exámenes oficiales</h2>
      <p class="muted small">Exámenes reales del INAP con las respuestas de la plantilla definitiva y una explicación en cada pregunta.</p>
      ${EXAMENES.map((x) => `
      <div class="row between" style="flex-wrap:wrap;gap:10px;padding-top:6px">
        <div><b>${esc(x.titulo)}</b><br><span class="muted small">Ejercicio de ${esc(x.fecha)} · ${x.parte1.length + x.parte2.length} preguntas · mínimos: ${fmtNota(x.cortes[0])} y ${fmtNota(x.cortes[1])}</span>${x.aviso ? `<br><span class="tiny muted">${esc(x.aviso)}</span>` : ''}</div>
        <div class="row" style="gap:8px">
          <button class="btn primary sm" data-act="oficial" data-id="${x.id}" data-modo="examen">Como examen (110 min)</button>
          <button class="btn sm" data-act="oficial" data-id="${x.id}" data-modo="practica">Con explicaciones</button>
        </div>
      </div>`).join('')}
    </section>

    <div class="desk-cols">
      <section class="card stack">
        <h2>Test a tu medida</h2>
        <div class="stack-sm">
          <p class="small muted">Temas (sin elegir ninguno, entran todos)</p>
          <div class="chips">${listos.map((t) => `<button class="chip" aria-pressed="${sel.temas.includes(t.id)}" data-act="toggleTema" data-id="${t.id}">Tema ${t.id}</button>`).join('')}</div>
        </div>
        <div class="stack-sm">
          <p class="small muted">Número de preguntas</p>
          <div class="chips">${[10, 20, 30, 50].map((n) => `<button class="chip" aria-pressed="${sel.n === n}" data-act="n" data-n="${n}">${n}</button>`).join('')}</div>
        </div>
        <div class="stack-sm">
          <p class="small muted">Modo</p>
          <div class="chips">
            <button class="chip" aria-pressed="${sel.modo === 'practica'}" data-act="modo" data-modo="practica">Práctica: solución al momento</button>
            <button class="chip" aria-pressed="${sel.modo === 'examen'}" data-act="modo" data-modo="examen">Examen: con tiempo y penalización</button>
          </div>
        </div>
        <button class="btn primary block" data-act="custom">Empezar</button>
      </section>

      <section class="card stack">
        <h2>Psicotécnicos</h2>
        <p class="small muted">Ejercicios nuevos cada vez: nunca se repiten.</p>
        <div class="chips">${Object.entries(TIPOS).map(([k, v]) => `<button class="chip" aria-pressed="${sel.psico.includes(k)}" data-act="togglePsico" data-k="${k}">${v.nombre}</button>`).join('')}</div>
        <button class="btn block" data-act="psico">15 ejercicios</button>
      </section>
    </div>
  </div>`;
};

// ----- Ejecución del test -----

views.test = () => {
  if (!sesion) { location.hash = '#/practicar'; return ''; }
  const s = sesion;
  const it = s.items[s.i];
  const r = s.resp[s.i];
  const revelada = s.revelada[s.i];
  const examen = s.modo === 'examen';
  const ultimo = s.i === s.items.length - 1;
  document.body.classList.add('focus');

  const claseOpt = (k) => {
    if (examen) return r === k ? 'sel' : '';
    if (!revelada) return '';
    if (k === it.c) return 'ok';
    if (k === r) return 'ko';
    return '';
  };

  const responderPractica = (k) => {
    s.resp[s.i] = k;
    s.revelada[s.i] = true;
    registrar(s.i);
    S.save();
    route();
  };

  actions = {
    opt: (el) => {
      const k = Number(el.dataset.k);
      if (examen) { s.resp[s.i] = s.resp[s.i] === k ? null : k; route(); }
      else if (!revelada) responderPractica(k);
    },
    blanco: () => (examen ? (s.resp[s.i] = null, siguiente()) : responderPractica(null)),
    sig: () => siguiente(),
    ant: () => { if (s.i > 0) { s.i--; route(); } },
    ir: (el) => { s.i = Number(el.dataset.i); route(); },
    entregar: () => entregar(),
    salir: () => {
      if (examen && !s.salirConfirm) { s.salirConfirm = true; toast('Pulsa «Salir» otra vez para abandonar el examen'); return; }
      clearInterval(reloj);
      sesion = null;
      location.hash = '#/practicar';
    },
  };

  function siguiente() {
    if (ultimo) {
      if (examen || revelada) return entregar();
      return;
    }
    s.i++;
    route();
  }

  onKey = (e) => {
    const k = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()];
    if (k !== undefined && k < it.o.length) return actions.opt({ dataset: { k } });
    if (e.key === 'Enter') return (examen && !ultimo) || (!examen && revelada) ? siguiente() : null;
    if (e.key === 'ArrowRight' && (examen || revelada)) return siguiente();
    if (e.key === 'ArrowLeft' && examen) return actions.ant();
  };

  if (s.limite) {
    clearInterval(reloj);
    reloj = setInterval(() => {
      const el = document.querySelector('.timer');
      if (!el || !sesion) return clearInterval(reloj);
      const rest = sesion.limite - (Date.now() - sesion.inicio) / 1000;
      el.textContent = mmss(Math.max(0, rest));
      el.classList.toggle('low', rest < 300);
      if (rest <= 0) { toast('Se acabó el tiempo'); entregar(); }
    }, 500);
  }
  const restante = s.limite ? Math.max(0, s.limite - (Date.now() - s.inicio) / 1000) : 0;
  const contestadas = s.resp.filter((x) => x !== null).length;

  return `
  <div class="test-layout">
    <div class="stack">
      <div class="test-top">
        <button class="btn ghost sm" data-act="salir" aria-label="Salir">✕</button>
        <div class="bar"><i style="width:${((s.i + 1) / s.items.length) * 100}%"></i></div>
        <span class="small" style="font-weight:600">${s.i + 1}/${s.items.length}</span>
        ${s.limite ? `<span class="timer ${restante < 300 ? 'low' : ''}">${mmss(restante)}</span>` : ''}
      </div>

      <div class="row" style="gap:8px">
        <span class="tag">${it.psico ? esc(TIPOS[it.psico].nombre) : it.etiqueta ? esc(it.etiqueta) : `Tema ${it.tema}`}</span>
        ${examen ? '<span class="tag warm">Modo examen</span>' : ''}
      </div>

      ${it.ctx ? `<div class="ctx">${TABLAS[it.ctx]}</div>` : ''}
      <p class="q-text ${it.mono ? 'mono' : ''}">${esc(it.q)}</p>

      <div class="opts">
        ${it.o.map((o, k) => `<button class="opt ${claseOpt(k)}" data-act="opt" data-k="${k}" ${!examen && revelada ? 'disabled' : ''}><span class="l">${LETRAS[k]}</span><span>${esc(o)}</span></button>`).join('')}
      </div>

      ${!examen && revelada ? `
      <div class="explain stack-sm">
        <p><b>${r === it.c ? '¡Correcto!' : r === null ? 'La correcta es la ' + LETRAS[it.c] + ')' : 'No. La correcta es la ' + LETRAS[it.c] + ')'}</b></p>
        <p class="small">${esc(it.e)}</p>
        ${it.r ? `<p class="ref">${esc(it.r)}</p>` : ''}
      </div>` : ''}

      <p class="kbd-hint tiny muted">Teclado: <kbd>1</kbd>–<kbd>4</kbd> o <kbd>A</kbd>–<kbd>D</kbd> para responder · <kbd>Enter</kbd> para seguir${examen ? ' · <kbd>←</kbd> <kbd>→</kbd> para moverte' : ''}</p>

      <div class="actionbar">
        ${examen
          ? `<button class="btn" data-act="ant" ${s.i === 0 ? 'disabled' : ''}>Anterior</button>
             ${ultimo ? '<button class="btn primary" data-act="entregar">Entregar</button>' : `<button class="btn primary" data-act="sig">${r === null ? 'Dejar en blanco' : 'Siguiente'}</button>`}`
          : revelada
            ? `<button class="btn primary" data-act="sig">${ultimo ? 'Ver resultado' : 'Siguiente'}</button>`
            : `<button class="btn" data-act="blanco">No lo sé</button>`}
      </div>
    </div>

    ${examen ? `
    <aside class="qmap-wrap card stack-sm">
      <p class="small"><b>${contestadas}</b> de ${s.items.length} contestadas</p>
      <div class="qmap">${s.items.map((_, k) => `<button class="${s.resp[k] !== null ? 'done' : ''} ${k === s.i ? 'cur' : ''}" data-act="ir" data-i="${k}">${k + 1}</button>`).join('')}</div>
      <button class="btn primary block sm" data-act="entregar" style="margin-top:8px">Entregar examen</button>
    </aside>` : ''}
  </div>`;
};

views.resultado = (filtro) => {
  const r = resultado;
  if (!r) { location.hash = '#/practicar'; return ''; }
  const pen = S.get().ajustes.penalizacion;
  const lista = r.items
    .map((it, i) => ({ it, resp: r.resp[i], i }))
    .filter(({ it, resp }) => (filtro === 'todas' ? true : resp !== it.c));

  actions = {
    filtro: (el) => (location.hash = `#/resultado/${el.dataset.f}`),
    repetir: () => iniciarTest({ titulo: r.titulo, items: r.items.map((it) => ({ ...it })), modo: r.modo, minutos: r.limite / 60, tipo: r.tipo, corte: r.corte, cortes: r.cortes }),
    fallos: () => iniciarTest({ titulo: 'Repaso de fallos', items: shuffle(idsFallos()).slice(0, 25), enRepaso: true, tipo: 'repaso' }),
  };

  const msg = r.nota >= 8 ? '¡Muy bien!' : r.nota >= 6 ? 'Vas por buen camino' : r.nota >= 5 ? 'Aprobado justo: a por más' : 'A repasar: cada fallo es una pregunta que ya no fallarás';

  return `
  <div class="stack">
    <a class="back" href="#/practicar">‹ Practicar</a>
    <div class="card result-hero">
      <p class="muted small">${esc(r.titulo)}</p>
      <div class="stat" style="margin-top:8px">${fmtNota(r.nota)}</div>
      <p class="muted small">sobre 10${pen ? ` · cada fallo resta ${pen === 1 / 3 ? '1/3' : pen === 0.25 ? '1/4' : pen === 0.5 ? '1/2' : pen} de acierto` : ''}</p>
      <p class="small muted" style="margin-top:6px">Puntuación directa: ${r.ok} − ${r.ko} × ${pen === 1 / 3 ? '1/3' : pen} = <b>${fmtNota(Math.max(0, r.ok - r.ko * pen))}</b> de ${r.n}</p>
      ${r.corte ? `<div class="stack-sm" style="margin-top:10px;text-align:left">${puntuarPartes(r).map((p) => `
        <p class="small"><b>${p.nombre}</b>: ${p.ok} aciertos, ${p.ko} fallos, ${p.n - p.ok - p.ko} en blanco → puntuación directa <b style="color:var(--${p.corteReal == null || p.directa >= p.corteReal ? 'ok' : 'ko'})">${fmtNota(p.directa)} de ${p.n}</b>${p.corteReal != null ? ` · mínimo para aprobar: ${fmtNota(p.corteReal)}` : ''}</p>`).join('')}
        <p class="small muted">Cada parte se aprueba por separado. ${r.tipo === 'oficial' ? 'Los mínimos son los que fijó el tribunal en esa convocatoria.' : 'Los mínimos son los que fijó el tribunal en la OEP 2025 (examen de mayo de 2026).'} En tu convocatoria pueden ser otros.</p>
      </div>` : ''}
      <p style="margin-top:10px;font-weight:600">${msg}</p>
    </div>
    <div class="grid stats4">
      <div class="card"><div class="stat" style="color:var(--ok)">${r.ok}</div><div class="stat-label">aciertos</div></div>
      <div class="card"><div class="stat" style="color:var(--ko)">${r.ko}</div><div class="stat-label">fallos</div></div>
      <div class="card"><div class="stat">${r.blanco}</div><div class="stat-label">en blanco</div></div>
      <div class="card"><div class="stat">${mmss(r.segundos)}</div><div class="stat-label">tiempo</div></div>
    </div>
    <div class="row" style="flex-wrap:wrap">
      <button class="btn primary" data-act="repetir">Repetir este test</button>
      ${idsFallos().length ? '<button class="btn" data-act="fallos">Repasar fallos</button>' : ''}
    </div>

    <section class="card">
      <div class="row between">
        <h2>Revisión</h2>
        <div class="tabs" style="width:auto">
          <button aria-selected="${filtro !== 'todas'}" data-act="filtro" data-f="fallos">Fallos y blancos</button>
          <button aria-selected="${filtro === 'todas'}" data-act="filtro" data-f="todas">Todas</button>
        </div>
      </div>
      ${lista.length ? lista.map(({ it, resp, i }) => `
        <div class="review-item stack-sm">
          <p class="small muted">${i + 1}. ${it.psico ? esc(TIPOS[it.psico].nombre) : it.etiqueta ? esc(it.etiqueta) : `Tema ${it.tema}`}
            ${resp === null ? '<span class="tag">En blanco</span>' : resp === it.c ? '<span class="tag ok">Bien</span>' : '<span class="tag ko">Fallo</span>'}</p>
          ${it.ctx ? `<div class="ctx">${TABLAS[it.ctx]}</div>` : ''}
          <p class="q-text ${it.mono ? 'mono' : ''}" style="font-size:1rem">${esc(it.q)}</p>
          ${resp !== null && resp !== it.c ? `<p class="small" style="color:var(--ko)">Tu respuesta: ${LETRAS[resp]}) ${esc(it.o[resp])}</p>` : ''}
          <p class="small" style="color:var(--ok);font-weight:600">Correcta: ${LETRAS[it.c]}) ${esc(it.o[it.c])}</p>
          <p class="small muted">${esc(it.e)} ${it.r ? `<span class="ref">${esc(it.r)}</span>` : ''}</p>
        </div>`).join('') : '<p class="empty">¡Ningún fallo! 🎉</p>'}
    </section>
  </div>`;
};

// ----- Tarjetas -----

let tarjetasSesion = null;

views.tarjetas = (temaId) => {
  const temaIds = temaId ? [Number(temaId)] : null;
  if (!tarjetasSesion || tarjetasSesion.clave !== String(temaId || '')) {
    tarjetasSesion = { clave: String(temaId || ''), cola: colaTarjetas(temaIds), i: 0, girada: false, hechas: 0 };
  }
  const ts = tarjetasSesion;
  const k = ts.cola[ts.i];

  actions = {
    girar: () => { ts.girada = !ts.girada; document.querySelector('.flash')?.classList.toggle('flipped', ts.girada); document.querySelector('.grade')?.toggleAttribute('hidden', !ts.girada); },
    nota: (el) => {
      const q = Number(el.dataset.q);
      S.calificarTarjeta(k.id, q);
      if (q === 0) ts.cola.push(k); // vuelve a salir al final de esta sesión
      ts.i++;
      ts.hechas++;
      ts.girada = false;
      route();
    },
    otra: () => { tarjetasSesion = null; route(); },
  };

  onKey = (e) => {
    if (!k) return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); actions.girar(); }
    if (ts.girada && ['1', '2', '3'].includes(e.key)) actions.nota({ dataset: { q: Number(e.key) - 1 } });
  };

  const titulo = temaId ? `Tarjetas · Tema ${temaId}` : 'Tarjetas';

  if (!k) {
    return `
    <div class="stack">
      ${temaId ? `<a class="back" href="#/tema/${temaId}/claves">‹ Tema ${temaId}</a>` : ''}
      <h1>${titulo}</h1>
      <div class="card empty">
        <p style="font-size:2rem">✓</p>
        <p><b>${ts.hechas ? `¡Hecho! Has repasado ${plural(ts.hechas, 'tarjeta', 'tarjetas')}.` : 'No tienes tarjetas pendientes ahora.'}</b></p>
        <p class="small" style="margin-top:6px">La app te las volverá a enseñar justo antes de que se te olviden.</p>
        <button class="btn" style="margin-top:16px" data-act="otra">Buscar más tarjetas</button>
      </div>
    </div>`;
  }

  const caja = S.cajaTarjeta(k.id);
  return `
  <div class="stack" style="max-width:620px;margin:0 auto">
    ${temaId ? `<a class="back" href="#/tema/${temaId}/claves">‹ Tema ${temaId}</a>` : ''}
    <div class="row between">
      <h1>${titulo}</h1>
      <span class="small muted">${ts.i + 1} / ${ts.cola.length}</span>
    </div>
    <div class="bar"><i style="width:${(ts.i / ts.cola.length) * 100}%"></i></div>
    <div class="flash ${ts.girada ? 'flipped' : ''}" data-act="girar" role="button" tabindex="0" aria-label="Girar tarjeta">
      <div class="flash-inner">
        <div class="flash-face">
          <span class="tag">${caja < 0 ? 'Nueva' : `Tema ${k.tema}`}</span>
          <p class="flash-front">${esc(k.f)}</p>
          <p class="tiny muted">Piensa la respuesta y toca para girar</p>
        </div>
        <div class="flash-face back">
          <p class="flash-back">${esc(k.b)}</p>
          <p class="ref">${esc(k.r)}</p>
        </div>
      </div>
    </div>
    <div class="grade" ${ts.girada ? '' : 'hidden'}>
      <button class="btn again" data-act="nota" data-q="0">No la sabía<small>hoy otra vez</small></button>
      <button class="btn" data-act="nota" data-q="1">Dudé<small>pronto</small></button>
      <button class="btn good" data-act="nota" data-q="2">La sabía<small>más adelante</small></button>
    </div>
    <p class="kbd-hint tiny muted" style="text-align:center"><kbd>Espacio</kbd> girar · <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> calificar</p>
  </div>`;
};

// ----- Progreso y ajustes -----

function sparkline(valores) {
  if (valores.length < 2) return '<p class="muted small">Haz al menos dos tests para ver tu evolución.</p>';
  const w = 600, h = 120, p = 10;
  const x = (i) => p + (i * (w - 2 * p)) / (valores.length - 1);
  const y = (v) => h - p - (v / 10) * (h - 2 * p);
  const pts = valores.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-label="Evolución de la nota">
    <line class="zero" x1="${p}" x2="${w - p}" y1="${y(5)}" y2="${y(5)}"/>
    <polygon class="ar" points="${x(0)},${h - p} ${pts} ${x(valores.length - 1)},${h - p}"/>
    <polyline class="ln" points="${pts}"/>
    ${valores.map((v, i) => `<circle class="pt" cx="${x(i)}" cy="${y(v)}" r="3.5"/>`).join('')}
  </svg>`;
}

const botonAjustes = `<a class="btn ghost sm icon-btn mob-only" href="#/ajustes" aria-label="Ajustes"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></a>`;

// ----- Progreso en la nube (Supabase) -----

let cambiandoPassword = false;

function sincronizarAhora() {
  return Sync.sincronizar(S.get, S.reemplazar, S.guardarRespaldoLocal);
}

function haceCuanto(ts) {
  const s = Math.round((Date.now() - ts) / 1000);
  if (s < 60) return 'hace un momento';
  if (s < 3600) return `hace ${Math.round(s / 60)} min`;
  return new Date(ts).toLocaleString('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
}

function tarjetaNube() {
  const u = Sync.usuario();
  const inf = Sync.info();
  if (u && cambiandoPassword) return `
    <section class="card stack-sm">
      <h2>Pon una contraseña nueva</h2>
      <p class="muted small">Has entrado como <b>${esc(u.email)}</b> con el enlace del email. Escribe la contraseña que usarás a partir de ahora.</p>
      <div class="field"><label for="password">Contraseña nueva</label><input class="input" id="password" type="password" autocomplete="new-password" placeholder="Mínimo 6 caracteres"></div>
      <button class="btn sm" style="align-self:flex-start" data-act="nuevaPassword">Guardar contraseña</button>
    </section>`;
  if (u) return `
    <section class="card stack-sm">
      <h2>Tu progreso en la nube</h2>
      <p class="muted small">Has entrado como <b>${esc(u.email)}</b>. Cada cambio se guarda solo en la nube, así que no lo pierdes aunque cambies de móvil o borres el navegador. Entra con el mismo email y contraseña en otro dispositivo y tendrás el mismo progreso.</p>
      <p class="tiny ${inf.error ? '' : 'muted'}" ${inf.error ? 'style="color:var(--ko)"' : ''}>${inf.error ? `No se ha podido sincronizar: ${esc(inf.error)}. Se reintentará solo.` : inf.ultima ? `Última sincronización: ${haceCuanto(inf.ultima)}` : 'Sincronizando…'}</p>
      <div class="row" style="flex-wrap:wrap">
        <button class="btn sm" data-act="sincronizar">Sincronizar ahora</button>
        <button class="btn ghost sm" data-act="salir">Cerrar sesión</button>
      </div>
    </section>`;
  return '';
}

// ----- Pantalla de inicio de sesión -----

let loginModo = 'entrar'; // 'entrar' | 'crear' | 'olvido'

views.login = () => {
  actions = {
    entrar: (el) => acceder(el, 'entrar'),
    registrar: (el) => acceder(el, 'registrar'),
    modo: (el) => { loginModo = el.dataset.modo; route(); },
    olvido: async (el) => {
      const email = document.getElementById('email').value.trim().toLowerCase();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { toast('Escribe tu email'); return; }
      el.disabled = true; el.textContent = 'Enviando…';
      try { await Sync.recordar(email); toast('Te hemos enviado un email para poner una contraseña nueva'); loginModo = 'entrar'; route(); }
      catch (err) { el.disabled = false; el.textContent = 'Enviarme el email'; toast(err.message); }
    },
  };
  setTimeout(() => {
    document.getElementById('email')?.focus();
    // Intro en un campo «pulsa» el botón de enviar (y su data-act); aquí solo se evita recargar la página.
    document.querySelector('.login form')?.addEventListener('submit', (e) => e.preventDefault());
  });
  const crear = loginModo === 'crear';
  const olvido = loginModo === 'olvido';
  return `
  <div class="login">
    <div class="login-card stack">
      <div class="login-head">
        <div class="login-brand">Opos<span>App</span></div>
        <p class="muted small">Auxiliar Administrativo del Estado</p>
      </div>
      <form class="stack-sm" novalidate>
        <h1>${olvido ? 'Recuperar contraseña' : crear ? 'Crear cuenta' : 'Iniciar sesión'}</h1>
        ${olvido ? '<p class="muted small">Escribe tu email y te mandaremos un enlace para poner una contraseña nueva.</p>' : ''}
        <div class="field"><label for="email">Email</label><input class="input" id="email" type="email" autocomplete="username" inputmode="email" placeholder="tu@email.com"></div>
        ${olvido ? '' : `<div class="field"><label for="password">Contraseña</label><input class="input" id="password" type="password" autocomplete="${crear ? 'new-password' : 'current-password'}" placeholder="${crear ? 'Mínimo 6 caracteres' : ''}"></div>`}
        <button type="submit" class="btn primary block" data-act="${olvido ? 'olvido' : crear ? 'registrar' : 'entrar'}">${olvido ? 'Enviarme el email' : crear ? 'Crear cuenta' : 'Entrar'}</button>
      </form>
      <div class="login-alt small">
        ${olvido ? '<a href="#" data-act="modo" data-modo="entrar">Volver a iniciar sesión</a>'
          : crear ? '¿Ya tienes cuenta? <a href="#" data-act="modo" data-modo="entrar">Inicia sesión</a>'
          : '<a href="#" data-act="modo" data-modo="olvido">He olvidado la contraseña</a><br>¿Primera vez? <a href="#" data-act="modo" data-modo="crear">Crea tu cuenta</a>'}
      </div>
      <p class="tiny muted login-nota">Tu progreso se guarda en tu cuenta: entra con el mismo email y contraseña en el móvil o en el ordenador y lo tendrás todo.</p>
    </div>
  </div>`;
};

async function acceder(el, modo) {
  const email = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value;
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { toast('Escribe un email válido'); return; }
  if (password.length < 6) { toast('La contraseña debe tener al menos 6 caracteres'); return; }
  const texto = el.textContent;
  el.disabled = true; el.textContent = modo === 'entrar' ? 'Entrando…' : 'Creando…';
  try {
    await (modo === 'entrar' ? Sync.entrar(email, password) : Sync.registrar(email, password));
    await trasEntrar();
  } catch (err) { el.disabled = false; el.textContent = texto; toast(navigator.onLine ? err.message : 'Sin conexión: conéctate a Internet para entrar'); }
}

async function trasEntrar() {
  const res = await sincronizarAhora();
  if (cambiandoPassword) { location.hash = '#/ajustes'; route(); return; }
  toast(res === 'bajado' ? 'Hola de nuevo: tu progreso está al día' : 'Listo: tu progreso se guarda en tu cuenta');
  loginModo = 'entrar';
  if (location.hash.startsWith('#/login') || location.hash === '' || location.hash === '#/ajustes') location.hash = '#/';
  route();
}

views.ajustes = () => {
  const st = S.get();
  const pen = st.ajustes.penalizacion;
  actions = {
    exportar: () => {
      const blob = new Blob([S.exportar()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `opos-mercy-copia-${S.hoy()}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
      toast('Copia descargada');
    },
    importar: () => document.getElementById('fileImport').click(),
    nuevaPassword: async (el) => {
      const p = document.getElementById('password').value;
      if (p.length < 6) { toast('La contraseña debe tener al menos 6 caracteres'); return; }
      el.disabled = true;
      try { await Sync.cambiarPassword(p); cambiandoPassword = false; toast('Contraseña cambiada'); route(); }
      catch (err) { el.disabled = false; toast(err.message); }
    },
    sincronizar: async () => {
      const res = await sincronizarAhora();
      toast(res ? 'Sincronizado' : (Sync.info().error || 'No se pudo sincronizar'));
      route();
    },
    salir: async (el) => {
      if (!el.dataset.ok) { el.dataset.ok = '1'; el.textContent = '¿Seguro? Pulsa otra vez'; return; }
      await Sync.salir();
      toast('Sesión cerrada');
      location.hash = '#/login';
      route();
    },
    borrar: (el) => {
      if (!el.dataset.ok) { el.dataset.ok = '1'; el.textContent = '¿Segura? Pulsa otra vez para borrarlo todo'; return; }
      S.borrarTodo();
      toast('Progreso borrado');
      route();
    },
  };

  setTimeout(() => {
    document.getElementById('fecha')?.addEventListener('change', (e) => { S.setAjuste('fechaExamen', e.target.value); toast('Fecha guardada'); });
    document.getElementById('pen')?.addEventListener('change', (e) => { S.setAjuste('penalizacion', Number(e.target.value)); toast('Penalización guardada'); });
    document.getElementById('nombre')?.addEventListener('change', (e) => { S.setAjuste('nombre', e.target.value.trim() || 'Mercy'); toast('Nombre guardado'); });
    document.getElementById('fileImport')?.addEventListener('change', async (e) => {
      const f = e.target.files[0];
      if (!f) return;
      try { S.importar(await f.text()); toast('Copia restaurada'); route(); }
      catch (err) { toast(err.message || 'No se pudo leer el archivo'); }
    });
  });

  return `
  <div class="stack">
    <h1>Ajustes</h1>
    <div class="ajustes-cols">
    <section class="card stack">
      <h2>Tu examen</h2>
      <div class="field"><label for="nombre">Nombre</label><input class="input" id="nombre" value="${esc(st.ajustes.nombre)}"></div>
      <div class="field"><label for="fecha">Fecha del examen</label><input class="input" type="date" id="fecha" value="${esc(st.ajustes.fechaExamen)}">
        <p class="tiny muted">Aún no se ha publicado. Cuando salga, ponla aquí y verás la cuenta atrás en «Hoy».</p></div>
      <div class="field">
        <label for="pen">Penalización por fallo</label>
        <select class="input" id="pen">
          ${[[1 / 3, 'Cada fallo resta 1/3 de acierto (convocatoria actual)'], [0.25, 'Cada fallo resta 1/4 de acierto'], [0.5, 'Cada fallo resta 1/2 acierto'], [0, 'Sin penalización']].map(([v, l]) => `<option value="${v}" ${Math.abs(pen - v) < 1e-9 ? 'selected' : ''}>${l}</option>`).join('')}
        </select>
      </div>
    </section>
    <div class="stack">
    ${Sync.disponible() ? tarjetaNube() : ''}
    <section class="card stack-sm">
      <h2>Copia de seguridad</h2>
      <p class="muted small">${Sync.usuario() ? 'Además de la nube, puedes' : 'Tu progreso se guarda en este dispositivo. Puedes'} descargar una copia en un archivo de vez en cuando.</p>
      <div class="row" style="flex-wrap:wrap">
        <button class="btn sm" data-act="exportar">Descargar copia</button>
        <button class="btn sm" data-act="importar">Restaurar copia</button>
        <input type="file" id="fileImport" accept=".json,application/json" hidden>
      </div>
    </section>
    <section class="card stack-sm">
      <h2>Zona peligrosa</h2>
      <p class="muted small">Borra todas tus respuestas, tarjetas y estadísticas${Sync.usuario() ? ', aquí y en la nube' : ' de este dispositivo'}. No se puede deshacer.</p>
      <button class="btn ghost sm" style="color:var(--ko);align-self:flex-start" data-act="borrar">Borrar todo el progreso</button>
    </section>
    </div>
    </div>
  </div>`;
};

views.progreso = () => {
  const st = S.get();
  const resp = Object.values(st.preguntas);
  const okT = resp.reduce((a, p) => a + p.ok, 0);
  const vistasT = resp.reduce((a, p) => a + p.vistas, 0);
  const tests = st.tests;
  const simulacros = tests.filter((t) => t.tipo === 'simulacro');
  const notas = tests.slice(-20).map((t) => t.nota);

  const dias = [];
  for (let i = 55; i >= 0; i--) {
    const d = S.sumarDias(S.hoy(), -i);
    const n = st.dias[d] || 0;
    dias.push(`<i class="${n === 0 ? '' : n < 15 ? 'l1' : n < 40 ? 'l2' : 'l3'}" title="${d}: ${n} respuestas"></i>`);
  }

  actions = {};

  return `
  <div class="stack">
    <div class="row between"><h1>Progreso</h1>${botonAjustes}</div>
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(140px,1fr))">
      <div class="card"><div class="stat">${vistasT}</div><div class="stat-label">preguntas respondidas</div></div>
      <div class="card"><div class="stat">${pct(okT, vistasT)}%</div><div class="stat-label">de aciertos</div></div>
      <div class="card"><div class="stat">${tests.length}</div><div class="stat-label">tests hechos</div></div>
      <div class="card"><div class="stat">${simulacros.length}</div><div class="stat-label">simulacros</div></div>
    </div>

    <div class="desk-cols">
      <div class="stack">
        <section class="card stack-sm">
          <h2>Evolución de la nota</h2>
          <p class="muted small">Últimos ${notas.length} tests. La línea discontinua marca el 5.</p>
          ${sparkline(notas)}
        </section>
        <section class="card stack-sm">
          <h2>Dominio por tema</h2>
          <p class="muted small">Lo que acertaste la última vez que te salió cada pregunta. Toca un tema para practicarlo.</p>
          ${(() => {
            const ds = todos().filter((t) => t.listo).map((t) => ({ t, d: dominioTema(t) }));
            const flojos = ds.filter((x) => x.d.vistas > 0).sort((x, y) => x.d.dominio - y.d.dominio).slice(0, 3);
            return `
            ${flojos.length ? `<p class="small"><b>A reforzar:</b> ${flojos.map((x) => `<a href="#/tema/${x.t.id}/test">tema ${x.t.id} (${x.d.dominio}%)</a>`).join(' · ')}</p>` : ''}
            <div class="dom-grid">${ds.map(({ t, d }) => `<a class="dom ${d.vistas === 0 ? 'nuevo' : d.dominio < 50 ? 'ko' : d.dominio < 75 ? 'warm' : 'ok'}" href="#/tema/${t.id}/test" title="${esc(t.titulo)} · ${d.vistas} de ${d.total} vistas">
              <b>${t.num || t.id}</b><span>${d.vistas ? d.dominio + '%' : '—'}</span></a>`).join('')}</div>
            <p class="tiny muted row" style="gap:12px;flex-wrap:wrap"><span><i class="dot ok"></i> 75 % o más</span><span><i class="dot warm"></i> 50–74 %</span><span><i class="dot ko"></i> menos del 50 %</span><span><i class="dot nuevo"></i> sin empezar</span></p>`;
          })()}
        </section>
      </div>

      <div class="stack">
        <section class="card stack-sm">
          <h2>Constancia</h2>
          <p class="muted small">Últimas 8 semanas. Cuanto más oscuro, más has practicado ese día.</p>
          <div class="heat">${dias.join('')}</div>
        </section>
        <section class="card stack-sm">
          <h2>Psicotécnicos</h2>
          <ul class="list">${Object.entries(TIPOS).map(([k, v]) => {
            const s = st.psico[k] || { ok: 0, ko: 0 };
            const n = s.ok + s.ko;
            return `<li class="list-item"><span class="grow small">${v.nombre}</span><span class="small muted">${n ? `${pct(s.ok, n)}% de ${n}` : '—'}</span></li>`;
          }).join('')}</ul>
        </section>
      </div>
    </div>
  </div>`;
};

// ---------- Router ----------

let ultimaPregunta = -1;

function route() {
  const [nombre = '', ...args] = location.hash.replace(/^#\/?/, '').split('/');
  let vista = nombre || 'hoy';
  // Sin sesión iniciada, solo se puede ver la pantalla de acceso.
  const sinSesion = Sync.disponible() && !Sync.usuario();
  if (sinSesion) vista = 'login';
  else if (vista === 'login') vista = 'hoy';
  document.body.classList.toggle('auth', vista === 'login');
  if (vista !== 'test') { document.body.classList.remove('focus'); clearInterval(reloj); }
  if (vista !== 'tarjetas') tarjetasSesion = null;
  onKey = null;
  actions = {};
  const fn = views[vista] || views.hoy;
  const html = fn(...args);
  if (html !== '') app.innerHTML = html;
  if (vista === 'test' && sesion && sesion.i !== ultimaPregunta) { window.scrollTo(0, 0); ultimaPregunta = sesion.i; }
  if (vista !== 'test') ultimaPregunta = -1;
  const seccion = { hoy: 'hoy', temario: 'temario', tema: 'temario', practicar: 'practicar', test: 'practicar', resultado: 'practicar', tarjetas: 'tarjetas', progreso: 'progreso', ajustes: 'ajustes' }[vista] || 'hoy';
  document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('on', a.dataset.nav === seccion));
  actualizarBadge();
}

let ultimaRuta = '';
window.addEventListener('hashchange', () => {
  const ruta = location.hash.split('/').slice(0, 3).join('/');
  route();
  if (ruta !== ultimaRuta) window.scrollTo(0, 0);
  ultimaRuta = ruta;
});

app.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el || el.disabled) return;
  const fn = actions[el.dataset.act];
  if (fn) { e.preventDefault(); fn(el); }
});

document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, select, textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
  onKey?.(e);
});

route();

// Sincronización: sube los cambios poco después de cada respuesta y baja lo último al abrir la app,
// al volver a ella y al recuperar la conexión.
S.onSave(() => Sync.programarSubida(S.get));
async function sincronizarYRefrescar() {
  if (!Sync.usuario()) return;
  const res = await sincronizarAhora();
  // Si ha llegado progreso más reciente de otro dispositivo, repinta (salvo en mitad de un test).
  if (res === 'bajado' && !location.hash.startsWith('#/test')) route();
  else if (location.hash.startsWith('#/ajustes')) route();
}
Sync.leerRedireccion()
  .then((r) => {
    if (r === 'recuperar') { cambiandoPassword = true; return trasEntrar(); }
    if (r === 'dentro') return trasEntrar();
    if (r) { toast(r); route(); }
    return sincronizarYRefrescar();
  })
  .catch((e) => toast(e.message));
window.addEventListener('online', sincronizarYRefrescar);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') sincronizarYRefrescar(); });

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  // updateViaCache: 'none' → el navegador nunca usa su caché para sw.js.
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((r) => r.update());
  // Cuando se activa una versión nueva, recarga una vez para mostrarla.
  let recargado = false;
  const habiaControlador = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!habiaControlador || recargado) return;
    recargado = true;
    location.reload();
  });
}
