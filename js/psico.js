// Generador de psicotécnicos. Cada ejercicio se crea al momento, con su solución calculada.
// Devuelve { tipo, q, o: [4 opciones], c: índice correcto, e: explicación }.

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const ABC = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'; // abecedario español: 27 letras, con Ñ

function opciones(correcta, distractores) {
  const set = new Set([String(correcta)]);
  for (const d of distractores) {
    if (set.size >= 4) break;
    set.add(String(d));
  }
  let extra = 1;
  while (set.size < 4) {
    const n = Number(correcta);
    set.add(String(Number.isFinite(n) ? n + extra * (extra % 2 ? 1 : -1) * 2 : correcta + extra));
    extra++;
  }
  const o = [...set].sort(() => Math.random() - 0.5);
  return { o, c: o.indexOf(String(correcta)) };
}

// ---------- Series numéricas ----------

function serieNumerica() {
  const modo = pick(['suma', 'producto', 'diferencias', 'alterna', 'fibo', 'cuadrados', 'mixta']);
  let s = [];
  let e = '';
  if (modo === 'suma') {
    const a = rnd(2, 40), d = pick([3, 4, 5, 6, 7, 8, 9, 11, 12, -3, -4, -6, -7]);
    for (let i = 0; i < 7; i++) s.push(a + d * i);
    e = `Cada término ${d > 0 ? 'suma' : 'resta'} ${Math.abs(d)}.`;
  } else if (modo === 'producto') {
    const a = rnd(1, 5), r = pick([2, 3]);
    for (let i = 0; i < 6; i++) s.push(a * r ** i);
    e = `Cada término se multiplica por ${r}.`;
  } else if (modo === 'diferencias') {
    const a = rnd(1, 20), d0 = rnd(1, 4), inc = pick([1, 2]);
    s = [a];
    for (let i = 0; i < 6; i++) s.push(s[i] + d0 + inc * i);
    e = `Las diferencias entre términos crecen de ${inc} en ${inc}: +${d0}, +${d0 + inc}, +${d0 + 2 * inc}…`;
  } else if (modo === 'alterna') {
    const a = rnd(1, 15), b = rnd(20, 60), da = pick([2, 3, 4, 5]), db = pick([-2, -3, -5, 4, 6]);
    for (let i = 0; i < 4; i++) s.push(a + da * i, b + db * i);
    s = s.slice(0, 7);
    e = `Son dos series intercaladas: posiciones impares ${da > 0 ? '+' : ''}${da}; posiciones pares ${db > 0 ? '+' : ''}${db}.`;
  } else if (modo === 'fibo') {
    s = [rnd(1, 5), rnd(2, 7)];
    for (let i = 2; i < 7; i++) s.push(s[i - 1] + s[i - 2]);
    e = 'Cada término es la suma de los dos anteriores.';
  } else if (modo === 'cuadrados') {
    const k = rnd(-3, 5), i0 = rnd(1, 4);
    for (let i = 0; i < 6; i++) s.push((i0 + i) ** 2 + k);
    e = `Son cuadrados (${i0}², ${i0 + 1}², ${i0 + 2}²…) ${k === 0 ? '' : (k > 0 ? 'más ' + k : 'menos ' + -k)}.`.replace(' .', '.');
  } else {
    const a = rnd(1, 6), m = pick([2, 3]), d = rnd(1, 5);
    s = [a];
    for (let i = 1; i < 7; i++) s.push(i % 2 ? s[i - 1] * m : s[i - 1] + d);
    e = `Se alterna: ×${m}, +${d}, ×${m}, +${d}…`;
  }
  const sol = s.pop();
  const { o, c } = opciones(sol, [sol + 1, sol - 1, sol + 2, sol - 2, sol + 3, Math.round(sol * 1.1)]);
  return { tipo: 'series', q: `¿Qué número continúa la serie?\n${s.join(', ')}, ?`, o, c, e };
}

// ---------- Series de letras ----------

function serieLetras() {
  const salto = pick([2, 3, 4, -2, -3]);
  const alterna = Math.random() < 0.35;
  let i = salto > 0 ? rnd(0, 6) : rnd(20, 26);
  const s = [];
  let e;
  if (!alterna) {
    for (let k = 0; k < 6; k++) { s.push(ABC[(i + 27 * 3) % 27]); i += salto; }
    e = `Se ${salto > 0 ? 'avanza' : 'retrocede'} ${Math.abs(salto)} letras cada vez (abecedario español con Ñ, 27 letras).`;
  } else {
    const s2 = pick([1, 2]);
    for (let k = 0; k < 6; k++) { s.push(ABC[(i + 27 * 3) % 27]); i += k % 2 ? s2 : Math.abs(salto); }
    e = `Se alternan saltos de ${Math.abs(salto)} y ${s2} letras (abecedario español con Ñ).`;
  }
  const sol = s.pop();
  const idx = ABC.indexOf(sol);
  const { o, c } = opciones(sol, [ABC[(idx + 1) % 27], ABC[(idx + 26) % 27], ABC[(idx + 2) % 27], ABC[(idx + 25) % 27]]);
  return { tipo: 'letras', q: `¿Qué letra continúa la serie?\n${s.join(' ')} ?`, o, c, e };
}

// ---------- Cálculo ----------

function calculo() {
  const modo = pick(['porcentaje', 'tres', 'fraccion', 'descuento', 'media']);
  if (modo === 'porcentaje') {
    const p = pick([5, 10, 12, 15, 20, 25, 30, 35, 40, 60, 75]), b = pick([40, 60, 80, 120, 160, 200, 240, 320, 360, 480, 600]);
    const sol = (p * b) / 100;
    const { o, c } = opciones(fmt(sol), [fmt(sol * 1.1), fmt(sol + p), fmt(sol / 2), fmt((b * (p + 5)) / 100), fmt(sol - 5)]);
    return { tipo: 'calculo', q: `¿Cuánto es el ${p} % de ${b}?`, o, c, e: `${b} × ${p} / 100 = ${fmt(sol)}.` };
  }
  if (modo === 'tres') {
    const a = pick([2, 3, 4, 5, 6, 8]), b = a * pick([3, 4, 5, 6, 7, 9, 12]), x = a * pick([2, 3, 5, 7]) + (Math.random() < .5 ? 0 : a);
    const sol = (b / a) * x;
    const objeto = pick([['administrativos', 'expedientes'], ['impresoras', 'copias por minuto'], ['cajas', 'carpetas']]);
    const { o, c } = opciones(fmt(sol), [fmt(sol + b / a), fmt(sol - b / a), fmt(sol * 1.5), fmt(sol + 10)]);
    return {
      tipo: 'calculo',
      q: `Si ${a} ${objeto[0]} equivalen a ${b} ${objeto[1]}, ¿a cuántos ${objeto[1]} equivalen ${x} ${objeto[0]}?`,
      o, c, e: `Regla de tres directa: ${b} / ${a} = ${fmt(b / a)} por unidad; × ${x} = ${fmt(sol)}.`,
    };
  }
  if (modo === 'fraccion') {
    const d = pick([3, 4, 5, 6, 8]), n = rnd(1, d - 1), t = d * pick([6, 9, 12, 15, 20, 25]);
    const sol = (t / d) * n;
    const { o, c } = opciones(fmt(sol), [fmt(sol + t / d), fmt(sol - t / d), fmt(t / n), fmt(sol * 2)]);
    return { tipo: 'calculo', q: `¿Cuánto son ${n}/${d} de ${t}?`, o, c, e: `${t} / ${d} = ${fmt(t / d)}; × ${n} = ${fmt(sol)}.` };
  }
  if (modo === 'descuento') {
    const precio = pick([40, 60, 80, 120, 150, 200, 250]), p = pick([10, 15, 20, 25, 30, 40]);
    const sol = precio * (1 - p / 100);
    const { o, c } = opciones(fmt(sol), [fmt(precio - p), fmt(sol - 5), fmt(precio * (p / 100)), fmt(sol + 10)]);
    return { tipo: 'calculo', q: `Un artículo cuesta ${precio} €. Con un descuento del ${p} %, ¿cuál es el precio final?`, o, c, e: `${precio} − ${fmt(precio * p / 100)} (${p} %) = ${fmt(sol)} €.` };
  }
  const nums = Array.from({ length: 4 }, () => rnd(4, 20));
  const sum = nums.reduce((a, b) => a + b, 0);
  const sol = sum / 4;
  const { o, c } = opciones(fmt(sol), [fmt(sol + 1), fmt(sol - 1), fmt(sol + 0.5), fmt(sum / 3)]);
  return { tipo: 'calculo', q: `¿Cuál es la media aritmética de ${nums.join(', ')}?`, o, c, e: `Suma ${sum} / 4 = ${fmt(sol)}.` };
}

function fmt(n) {
  const r = Math.round(n * 100) / 100;
  return String(r).replace('.', ',');
}

// ---------- Atención: comparar códigos ----------

function atencion() {
  const chars = 'ABCDEFGHJKLMNPRSTUVXZ0123456789';
  const filas = 5;
  let errores = 0;
  const lineas = [];
  for (let i = 0; i < filas; i++) {
    const a = Array.from({ length: 7 }, () => pick(chars)).join('');
    let b = a;
    if (Math.random() < 0.5) {
      const pos = rnd(0, 6);
      let ch = pick(chars);
      while (ch === a[pos]) ch = pick(chars);
      b = a.slice(0, pos) + ch + a.slice(pos + 1);
      errores++;
    }
    lineas.push(`${a}   ${b}`);
  }
  const { o, c } = opciones(errores, [0, 1, 2, 3, 4, 5].filter((x) => x !== errores));
  return {
    tipo: 'atencion',
    q: `¿En cuántas filas NO coinciden exactamente las dos columnas?\n${lineas.join('\n')}`,
    o, c, e: `Hay ${errores} fila${errores === 1 ? '' : 's'} con alguna diferencia. Compara carácter a carácter, de izquierda a derecha.`,
    mono: true,
  };
}

function contar() {
  const chars = '0123456789';
  const objetivo = pick([...chars]);
  const cad = Array.from({ length: 30 }, () => pick([...chars])).join('');
  const sol = [...cad].filter((x) => x === objetivo).length;
  const grupos = cad.match(/.{1,5}/g).join(' ');
  const { o, c } = opciones(sol, [sol + 1, sol - 1, sol + 2, sol - 2].filter((x) => x >= 0));
  return { tipo: 'atencion', q: `¿Cuántas veces aparece el ${objetivo}?\n${grupos}`, o, c, e: `Aparece ${sol} veces.`, mono: true };
}

export const TIPOS = {
  series: { nombre: 'Series numéricas', gen: serieNumerica },
  letras: { nombre: 'Series de letras', gen: serieLetras },
  calculo: { nombre: 'Cálculo', gen: calculo },
  atencion: { nombre: 'Atención y percepción', gen: () => (Math.random() < 0.5 ? atencion() : contar()) },
};

/** Genera n ejercicios de los tipos indicados (o de todos). */
export function generar(n, tipos = Object.keys(TIPOS)) {
  return Array.from({ length: n }, (_, i) => {
    const t = tipos[i % tipos.length];
    const ej = TIPOS[t].gen();
    return { ...ej, id: `psico-${t}-${i}-${Date.now()}`, psico: t };
  }).sort(() => Math.random() - 0.5);
}
