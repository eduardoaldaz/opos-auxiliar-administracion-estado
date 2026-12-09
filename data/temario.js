// Índice del temario (Anexo I de la convocatoria).
// Para añadir el contenido de un tema: crear data/temas/tNN.js e importarlo en CONTENIDO.
// IMPORTANTE: añade preguntas y claves siempre AL FINAL de su lista. Su posición es su identificador
// y el progreso guardado depende de ella.

import t01 from './temas/t01.js';
import t02 from './temas/t02.js';
import t03 from './temas/t03.js';
import t04 from './temas/t04.js';

export const BLOQUES = [
  { id: 1, nombre: 'Bloque I. Organización pública' },
  { id: 2, nombre: 'Bloque II. Actividad administrativa y ofimática' },
];

export const TEMAS = [
  { id: 1, bloque: 1, titulo: 'La Constitución Española de 1978' },
  { id: 2, bloque: 1, titulo: 'El Tribunal Constitucional. La reforma de la Constitución. La Corona' },
  { id: 3, bloque: 1, titulo: 'Las Cortes Generales. El Defensor del Pueblo' },
  { id: 4, bloque: 1, titulo: 'El Poder Judicial. El Consejo General del Poder Judicial. El Tribunal Supremo' },
  { id: 5, bloque: 1, titulo: 'El Gobierno y la Administración' },
  { id: 6, bloque: 1, titulo: 'El Gobierno Abierto. La Agenda 2030 y los Objetivos de Desarrollo Sostenible' },
  { id: 7, bloque: 1, titulo: 'La Ley 19/2013, de transparencia, acceso a la información pública y buen gobierno' },
  { id: 8, bloque: 1, titulo: 'La Administración General del Estado' },
  { id: 9, bloque: 1, titulo: 'La organización territorial del Estado. Las Comunidades Autónomas. La Administración local' },
  { id: 10, bloque: 1, titulo: 'La organización de la Unión Europea' },
  { id: 11, bloque: 1, titulo: 'Procedimiento administrativo común y régimen jurídico del sector público. Recursos' },
  { id: 12, bloque: 1, titulo: 'La protección de datos personales' },
  { id: 13, bloque: 1, titulo: 'El personal funcionario: clases, selección, provisión de puestos y situaciones administrativas' },
  { id: 14, bloque: 1, titulo: 'Derechos y deberes de los funcionarios. Carrera, retribuciones, régimen disciplinario y Seguridad Social' },
  { id: 15, bloque: 1, titulo: 'El presupuesto del Estado' },
  { id: 16, bloque: 1, titulo: 'Políticas de igualdad y contra la violencia de género. Igualdad de trato y no discriminación LGTBI. Discapacidad y dependencia' },
  // Bloque II (temas 17 a 28): pendiente de confirmar con la convocatoria.
];

const CONTENIDO = { 1: t01, 2: t02, 3: t03, 4: t04 };

export function tema(id) {
  const base = TEMAS.find((t) => t.id === Number(id));
  if (!base) return null;
  const c = CONTENIDO[base.id];
  return {
    ...base,
    listo: Boolean(c),
    esquema: c?.esquema || '',
    claves: (c?.claves || []).map((k, i) => ({ ...k, id: `t${base.id}-k${i}`, tema: base.id })),
    preguntas: (c?.preguntas || []).map((p, i) => ({ ...p, id: `t${base.id}-p${i}`, tema: base.id })),
  };
}

export const todos = () => TEMAS.map((t) => tema(t.id));
export const todasPreguntas = () => todos().flatMap((t) => t.preguntas);
export const todasClaves = () => todos().flatMap((t) => t.claves);
