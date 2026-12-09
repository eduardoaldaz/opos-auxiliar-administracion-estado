// Oposición a oficial administrativo (nivel C) del Ayuntamiento de Fustiñana (Navarra).
// Convocatoria y bases: BON nº 231, de 19 de noviembre de 2026 (código del anuncio L2614258).
// Las materias se exigen según la normativa vigente el 19/11/2026 (base 6.6).
//
// Cada tema está en temas/fNN.js. Sus preguntas y claves propias se identifican por su posición:
// añade siempre AL FINAL de su lista. «reutiliza» y «reutilizaClaves» traen preguntas y tarjetas del
// temario del Estado que entran también aquí: conservan su identificador, así que lo que Mercy ya haya
// respondido allí cuenta también en esta oposición.

import * as AGE from '../temario.js';
import f01 from './temas/f01.js';
import f02 from './temas/f02.js';
import f03 from './temas/f03.js';
import f04 from './temas/f04.js';
import f05 from './temas/f05.js';
import f06 from './temas/f06.js';
import f07 from './temas/f07.js';
import f08 from './temas/f08.js';
import f09 from './temas/f09.js';
import f10 from './temas/f10.js';
import f11 from './temas/f11.js';
import f12 from './temas/f12.js';
import f13 from './temas/f13.js';
import f14 from './temas/f14.js';
import f15 from './temas/f15.js';
import f16 from './temas/f16.js';

export { SUPUESTOS as PRACTICO, INFO as PRACTICO_INFO } from './practico.js';

export const BLOQUES = [{ id: 1, nombre: 'Temario (Anexo I de la convocatoria)' }];

export const TEMAS = [
  { id: 1, bloque: 1, titulo: 'La Constitución Española: Título preliminar y derechos y deberes fundamentales', desc: 'Título preliminar. Título I: De los derechos y deberes fundamentales.' },
  { id: 2, bloque: 1, titulo: 'Ley 39/2015, del Procedimiento Administrativo Común', desc: 'Ley 39/2015, de 1 de octubre, completa.' },
  { id: 3, bloque: 1, titulo: 'Ley 40/2015, de Régimen Jurídico del Sector Público', desc: 'Título preliminar: Capítulo I (disposiciones generales) y Capítulo V (funcionamiento electrónico del sector público).' },
  { id: 4, bloque: 1, titulo: 'Ley 7/1985, Reguladora de las Bases del Régimen Local', desc: 'Título II (el municipio), Título V (disposiciones comunes), Capítulo I del Título VII (personal) y Título XI (infracciones y sanciones).' },
  { id: 5, bloque: 1, titulo: 'Ley Foral 6/1990, de la Administración Local de Navarra', desc: 'Toda la ley excepto el título X (comarcas).' },
  { id: 6, bloque: 1, titulo: 'Ley Foral 5/2018, de Transparencia, acceso a la información pública y buen gobierno', desc: 'Título I. Título II: capítulos I y III (publicidad activa). Título III: capítulos I y II (derecho de acceso y su procedimiento).' },
  { id: 7, bloque: 1, titulo: 'Ley Orgánica 3/2018, de Protección de Datos Personales', desc: 'Título I (disposiciones generales), Título II (principios) y Título III (derechos de las personas).' },
  { id: 8, bloque: 1, titulo: 'Ley Orgánica 3/2007, para la igualdad efectiva de mujeres y hombres', desc: 'Título I: el principio de igualdad y la tutela contra la discriminación.' },
  { id: 9, bloque: 1, titulo: 'Ley Foral 17/2019, de igualdad entre mujeres y hombres', desc: 'Título I (disposiciones generales) y Título II (organización institucional para la igualdad).' },
  { id: 10, bloque: 1, titulo: 'Estatuto del Personal al servicio de las Administraciones Públicas de Navarra', desc: 'Decreto Foral Legislativo 251/1993. Títulos I a IV: disposiciones generales, funcionarios, personal eventual y personal contratado.' },
  { id: 11, bloque: 1, titulo: 'Ley Foral de Ordenación del Territorio y Urbanismo', desc: 'Decreto Foral Legislativo 1/2017. Título preliminar y Título V: intervención en la edificación y usos del suelo y disciplina urbanística.' },
  { id: 12, bloque: 1, titulo: 'El Padrón municipal de habitantes', desc: 'Artículos 15 a 17 de la Ley 7/1985 y Título II del Reglamento de Población y Demarcación Territorial (RD 1690/1986).' },
  { id: 13, bloque: 1, titulo: 'Ley Foral 17/2020, de Actividades con Incidencia Ambiental', desc: 'Capítulo V del Título I (licencia municipal de actividad clasificada) y Título III (disciplina y restauración de la legalidad ambiental).' },
  { id: 14, bloque: 1, titulo: 'Ley Foral 2/2018, de Contratos Públicos', desc: 'Definición de los contratos, publicidad y procedimientos de adjudicación, y actuaciones preparatorias del contrato.' },
  { id: 15, bloque: 1, titulo: 'Ley Foral 2/1995, de Haciendas Locales de Navarra', desc: 'Toda la ley excepto el Título III.' },
  { id: 16, bloque: 1, titulo: 'Ley 38/2003, General de Subvenciones', desc: 'Ley 38/2003, de 17 de noviembre, completa.' },
];

// Formato de la oposición (base 6.5 de la convocatoria).
export const FORMATO = {
  minutos: 60,
  penalizacion: 1 / 3,
  descripcion: 'Como el primer ejercicio: 60 preguntas de todo el temario · 60 min · los fallos restan 1/3 · hay que sacar 30',
  partes: [{ nombre: 'Primer ejercicio · test', sobre: 60, piezas: [{ n: 60 }] }],
  cortes: [30],
  notaFecha: 'La oposición empieza a partir de enero de 2027. El lugar, la fecha y la hora se publican con la lista definitiva de admitidos, en la web del Ayuntamiento.',
  notaCortes: 'Cada acierto vale 1 punto y cada fallo resta 1/3: hace falta llegar a 30 de 60 para pasar al práctico. El tiempo lo fija el tribunal; aquí practicas con 60 minutos.',
};

export const EXAMENES = [];
export const TABLAS = {};
export const PSICO = false;

const CONTENIDO = { 1: f01, 2: f02, 3: f03, 4: f04, 5: f05, 6: f06, 7: f07, 8: f08, 9: f09, 10: f10, 11: f11, 12: f12, 13: f13, 14: f14, 15: f15, 16: f16 };

const ageP = new Map(AGE.todasPreguntas().map((p) => [p.id, p]));
const ageK = new Map(AGE.todasClaves().map((k) => [k.id, k]));
const traer = (mapa, ids, temaId) => (ids || []).map((id) => mapa.get(id)).filter(Boolean).map((x) => ({ ...x, tema: temaId }));

const cache = new Map();
export function tema(id) {
  const base = TEMAS.find((t) => t.id === Number(id));
  if (!base) return null;
  if (cache.has(base.id)) return cache.get(base.id);
  const c = CONTENIDO[base.id];
  const preguntas = [
    ...(c?.preguntas || []).map((p, i) => ({ ...p, id: `fus-t${base.id}-p${i}`, tema: base.id })),
    ...traer(ageP, c?.reutiliza, base.id),
  ];
  const t = {
    ...base,
    listo: Boolean(c?.esquema),
    esquema: c?.esquema || '',
    claves: [...(c?.claves || []).map((k, i) => ({ ...k, id: `fus-t${base.id}-k${i}`, tema: base.id })), ...traer(ageK, c?.reutilizaClaves, base.id)],
    preguntas,
  };
  cache.set(base.id, t);
  return t;
}

export const todos = () => TEMAS.map((t) => tema(t.id));
export const todasPreguntas = () => todos().flatMap((t) => t.preguntas);
export const todasClaves = () => todos().flatMap((t) => t.claves);
