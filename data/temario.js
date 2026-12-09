// Índice del temario: programa del Anexo I de la convocatoria (BOE 26/11/2026, Cuerpo General Auxiliar, ingreso libre).
// Para añadir el contenido de un tema: crear data/temas/tNN.js e importarlo en CONTENIDO.
// IMPORTANTE: añade preguntas y claves siempre AL FINAL de su lista. Su posición es su identificador
// y el progreso guardado depende de ella.

import t01 from './temas/t01.js';
import t02 from './temas/t02.js';
import t03 from './temas/t03.js';
import t04 from './temas/t04.js';
import t05 from './temas/t05.js';
import t06 from './temas/t06.js';
import t07 from './temas/t07.js';
import t08 from './temas/t08.js';
import t09 from './temas/t09.js';
import t10 from './temas/t10.js';
import t11 from './temas/t11.js';
import t12 from './temas/t12.js';
import t13 from './temas/t13.js';
import t14 from './temas/t14.js';
import t15 from './temas/t15.js';
import t16 from './temas/t16.js';
import t17 from './temas/t17.js';
import t18 from './temas/t18.js';
import t19 from './temas/t19.js';
import t20 from './temas/t20.js';
import t21 from './temas/t21.js';
import t22 from './temas/t22.js';
import t23 from './temas/t23.js';
import t24 from './temas/t24.js';
import t25 from './temas/t25.js';
import t26 from './temas/t26.js';
import t27 from './temas/t27.js';
import t28 from './temas/t28.js';

export const BLOQUES = [
  { id: 1, nombre: 'Bloque I. Organización pública' },
  { id: 2, nombre: 'Bloque II. Actividad administrativa y ofimática' },
];

export const TEMAS = [
  { id: 1, bloque: 1, titulo: 'La Constitución Española de 1978', desc: 'Características. Los principios constitucionales y los valores superiores. Derechos y deberes fundamentales. Su garantía y suspensión.' },
  { id: 2, bloque: 1, titulo: 'El Tribunal Constitucional. La reforma de la Constitución. La Corona', desc: 'La Corona: funciones constitucionales del Rey. Sucesión y regencia.' },
  { id: 3, bloque: 1, titulo: 'Las Cortes Generales. El Defensor del Pueblo', desc: 'Composición, atribuciones y funcionamiento del Congreso de los Diputados y del Senado. El Defensor del Pueblo.' },
  { id: 4, bloque: 1, titulo: 'El Poder Judicial. El Consejo General del Poder Judicial. El Tribunal Supremo', desc: 'La organización judicial española.' },
  { id: 5, bloque: 1, titulo: 'El Gobierno y la Administración', desc: 'El Presidente del Gobierno. El Consejo de Ministros. Designación, causas de cese y responsabilidad del Gobierno.' },
  { id: 6, bloque: 1, titulo: 'El Gobierno Abierto. La Agenda 2030 y los Objetivos de Desarrollo Sostenible', desc: 'El Gobierno Abierto: concepto y principios informadores.' },
  { id: 7, bloque: 1, titulo: 'La Ley 19/2013, de transparencia, acceso a la información pública y buen gobierno', desc: 'Ley 19/2013, de 9 de diciembre.' },
  { id: 8, bloque: 1, titulo: 'La Administración General del Estado', desc: 'Órganos centrales. Órganos superiores y órganos directivos. Órganos territoriales. Otros órganos administrativos. La Administración del Estado en el exterior.' },
  { id: 9, bloque: 1, titulo: 'La organización territorial del Estado. Las Comunidades Autónomas. La Administración local', desc: 'Constitución y distribución de competencias entre el Estado y las Comunidades Autónomas. Entidades de la Administración local. La provincia, el municipio y la isla.' },
  { id: 10, bloque: 1, titulo: 'La organización de la Unión Europea', desc: 'El Consejo Europeo, el Consejo, el Parlamento Europeo, la Comisión Europea y el Tribunal de Justicia de la Unión Europea.' },
  { id: 11, bloque: 1, titulo: 'Procedimiento administrativo común y régimen jurídico del sector público. Recursos', desc: 'Leyes 39/2015 y 40/2015. El procedimiento y sus fases. Revisión de oficio y recursos administrativos. El recurso contencioso-administrativo: actividad impugnable y partes.' },
  { id: 12, bloque: 1, titulo: 'La protección de datos personales', desc: 'Régimen jurídico: principios, derechos y obligaciones.' },
  { id: 13, bloque: 1, titulo: 'El personal funcionario: clases, selección, provisión de puestos y situaciones administrativas', desc: 'Concepto y clases. Régimen jurídico. Registro Central de Personal. Programación de efectivos y Oferta de Empleo Público.' },
  { id: 14, bloque: 1, titulo: 'Derechos y deberes de los funcionarios. Carrera, retribuciones, régimen disciplinario y Seguridad Social', desc: 'La carrera administrativa. Promoción interna. Retribuciones e indemnizaciones. Régimen disciplinario. Seguridad Social de los funcionarios.' },
  { id: 15, bloque: 1, titulo: 'El presupuesto del Estado', desc: 'Contenido, elaboración y estructura. Fases del ciclo presupuestario.' },
  { id: 16, bloque: 1, titulo: 'Políticas de igualdad y contra la violencia de género. Igualdad de trato y no discriminación LGTBI. Discapacidad y dependencia', desc: 'Discapacidad y dependencia: régimen jurídico.' },

  { id: 17, bloque: 2, num: 1, titulo: 'Atención al público', desc: 'Acogida e información al ciudadano. Atención de personas con discapacidad.' },
  { id: 18, bloque: 2, num: 2, titulo: 'Los servicios de información administrativa', desc: 'Información general y particular al ciudadano. Iniciativas. Reclamaciones. Quejas. Peticiones.' },
  { id: 19, bloque: 2, num: 3, titulo: 'Documento, registro y archivo', desc: 'Funciones del registro y del archivo. Clases de archivo y criterios de ordenación.' },
  { id: 20, bloque: 2, num: 4, titulo: 'Administración electrónica y servicios al ciudadano', desc: 'Páginas web públicas. Servicios telemáticos. Oficinas integradas. Ventanilla única empresarial. Punto de Acceso General.' },
  { id: 21, bloque: 2, num: 5, titulo: 'Informática básica', desc: 'Hardware y software. Almacenamiento de datos. Sistemas operativos. Seguridad de la información.' },
  { id: 22, bloque: 2, num: 6, titulo: 'El entorno Windows 11', desc: 'Ventanas, iconos, menús contextuales, cuadros de diálogo. El escritorio y sus elementos. El menú Inicio.' },
  { id: 23, bloque: 2, num: 7, titulo: 'El Explorador de Windows', desc: 'Carpetas y archivos. Búsquedas. «Este equipo» y «Acceso rápido». Accesorios. Herramientas del sistema.' },
  { id: 24, bloque: 2, num: 8, titulo: 'Word 365', desc: 'Creación y estructura del documento. Gestión, grabación, recuperación e impresión. Personalización.' },
  { id: 25, bloque: 2, num: 9, titulo: 'Excel 365', desc: 'Libros, hojas y celdas. Datos. Fórmulas y funciones. Gráficos. Gestión de datos. Personalización.' },
  { id: 26, bloque: 2, num: 10, titulo: 'Access 365', desc: 'Tablas. Consultas. Formularios. Informes. Relaciones.' },
  { id: 27, bloque: 2, num: 11, titulo: 'Outlook 365, Teams y OneDrive', desc: 'Crear, enviar, recibir, responder y reenviar. Reglas. Libreta de direcciones. Entorno colaborativo.' },
  { id: 28, bloque: 2, num: 12, titulo: 'Internet y asistentes de IA', desc: 'Navegadores web. Asistentes de inteligencia artificial en el puesto de trabajo. Uso responsable y riesgos.' },
];

// Formato del examen según la convocatoria (Resolución de 24/11/2026, BOE 26/11/2026, Anexo I).
export const EXAMEN = {
  minutos: 110,
  penalizacion: 1 / 3,
  parte1: { bloqueI: 30, psico: 30, sobre: 50, minimo: 25 },
  parte2: { bloqueII: 50, sobre: 50, minimo: 25 },
};

const CONTENIDO = {
  1: t01, 2: t02, 3: t03, 4: t04, 5: t05, 6: t06, 7: t07, 8: t08, 9: t09, 10: t10, 11: t11, 12: t12, 13: t13, 14: t14, 15: t15, 16: t16, 17: t17, 18: t18, 19: t19, 20: t20, 21: t21, 22: t22, 23: t23, 24: t24, 25: t25, 26: t26, 27: t27, 28: t28,
};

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
