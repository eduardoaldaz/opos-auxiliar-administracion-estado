// Oposiciones que se pueden preparar en la app. Cada una es un módulo con la misma forma:
// BLOQUES, TEMAS, tema(id), todos(), todasPreguntas(), todasClaves(), FORMATO, EXAMENES, TABLAS, PSICO, PRACTICO.
// Para añadir otra: crear su carpeta en data/ con ese módulo y apuntarla aquí. El id no debe cambiar nunca.

export const OPOSICIONES = [
  {
    id: 'age',
    corto: 'Auxiliar AGE',
    nombre: 'Auxiliar Administrativo del Estado',
    lugar: 'Cuerpo General Auxiliar de la Administración del Estado · ingreso libre',
    cargar: () => import('./age.js'),
  },
  {
    id: 'fus',
    corto: 'Oficial adm. Fustiñana',
    nombre: 'Oficial administrativo del Ayuntamiento de Fustiñana',
    lugar: 'Navarra · nivel C · concurso-oposición, 1 plaza en turno libre (BON nº 231, 19/11/2026)',
    cargar: () => import('./fustinana/index.js'),
  },
];

export const oposicion = (id) => OPOSICIONES.find((o) => o.id === id) || OPOSICIONES[0];
