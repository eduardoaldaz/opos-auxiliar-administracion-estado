// Oposición al Cuerpo General Auxiliar de la AGE: temario (data/temario.js) y exámenes oficiales del INAP.
import { EXAMENES } from './examenes.js';

export { BLOQUES, TEMAS, tema, todos, todasPreguntas, todasClaves } from './temario.js';
export { EXAMENES, TABLAS } from './examenes.js';

export const PSICO = true;      // la 1ª parte incluye psicotécnicos
export const PRACTICO = null;   // sin ejercicio práctico escrito

// Formato del examen (Resolución de 24/11/2026, BOE 26/11/2026, Anexo I).
export const FORMATO = {
  minutos: 110,
  penalizacion: 1 / 3,
  descripcion: 'Como el examen real: 30 de Bloque I + 30 psicotécnicos + 50 de Bloque II · 110 min · los fallos restan 1/3',
  partes: [
    { nombre: '1ª parte · Bloque I + psicotécnicos', sobre: 50, piezas: [{ bloque: 1, n: 30 }, { psico: 30 }] },
    { nombre: '2ª parte · Bloque II', sobre: 50, piezas: [{ bloque: 2, n: 50 }] },
  ],
  // Puntuación directa mínima de referencia: la que fijó el tribunal en la OEP 2025 (examen de mayo de 2026).
  cortes: EXAMENES[0].cortes,
  notaCortes: 'Cada parte se aprueba por separado. Los mínimos son los que fijó el tribunal en la OEP 2025 (examen de mayo de 2026). En tu convocatoria pueden ser otros.',
  notaFecha: 'Aún no se ha publicado. Cuando salga, ponla aquí y verás la cuenta atrás en «Hoy».',
  notaCortesOficial: 'Cada parte se aprueba por separado. Los mínimos son los que fijó el tribunal en esa convocatoria. En tu convocatoria pueden ser otros.',
};
