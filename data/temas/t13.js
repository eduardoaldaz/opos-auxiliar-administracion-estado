// Tema 13. El personal funcionario: clases, selección, provisión de puestos y situaciones administrativas.
// Fuente: Real Decreto Legislativo 5/2015, de 30 de octubre, texto refundido de la Ley del Estatuto Básico del Empleado Público (TREBEP).

export default {
  esquema: `
<h3>Clases de empleados públicos (art. 8 TREBEP)</h3>
<ul>
  <li><b>Funcionarios de carrera</b> (art. 9): vinculados por una relación <b>estatutaria</b> regulada por el Derecho Administrativo, con carácter <b>permanente</b>. Solo ellos pueden ejercer las funciones que implican <b>participación en el ejercicio de potestades públicas</b> o en la salvaguardia de los intereses generales.</li>
  <li><b>Funcionarios interinos</b> (art. 10): nombrados por razones de necesidad y urgencia. Casos: plazas <b>vacantes</b> (máximo <b>3 años</b>), <b>sustitución</b> transitoria de titulares, <b>programas</b> de carácter temporal (máximo 3 años, ampliable 12 meses) y <b>exceso o acumulación de tareas</b> (máximo <b>9 meses en 18</b>).</li>
  <li><b>Personal laboral</b> (art. 11): fijo, por tiempo indefinido o temporal; contrato de trabajo.</li>
  <li><b>Personal eventual</b> (art. 12): funciones de <b>confianza o asesoramiento especial</b>; su nombramiento y cese son libres, y cesa automáticamente cuando cesa la autoridad a la que asesora.</li>
  <li>Además, el <b>personal directivo profesional</b> (art. 13).</li>
</ul>

<h3>Grupos de clasificación (art. 76)</h3>
<ul>
  <li><b>A</b> (subgrupos <b>A1</b> y <b>A2</b>): título universitario de Grado.</li>
  <li><b>B</b>: Técnico Superior.</li>
  <li><b>C</b>: <b>C1</b>, Bachiller o Técnico; <b>C2</b>, Graduado en ESO. <i>(El Cuerpo General Auxiliar es C2.)</i></li>
</ul>

<h3>Acceso y selección</h3>
<ul>
  <li>Principios (art. 55): <b>igualdad, mérito y capacidad</b>; publicidad de las convocatorias, transparencia, imparcialidad de los órganos de selección…</li>
  <li><b>Requisitos (art. 56)</b>: nacionalidad española (o de la UE, art. 57), capacidad funcional, tener <b>16 años</b> y no exceder la edad de jubilación forzosa, no haber sido separado ni estar inhabilitado, titulación.</li>
  <li><b>Sistemas selectivos (art. 61)</b>: <b>oposición</b> y <b>concurso-oposición</b>. El <b>concurso</b> (solo méritos) es <b>excepcional</b> y requiere ley.</li>
  <li><b>Adquisición de la condición (art. 62)</b>: superar el proceso selectivo, <b>nombramiento</b> publicado en el diario oficial, <b>acatamiento de la Constitución</b> y <b>toma de posesión</b>.</li>
  <li><b>Pérdida (art. 63)</b>: renuncia, pérdida de la nacionalidad, jubilación total, separación del servicio firme e inhabilitación absoluta o especial firme. <b>Jubilación forzosa</b> a los <b>65 años</b> (art. 67.3).</li>
</ul>

<h3>Planificación: Registro y Oferta de Empleo Público</h3>
<ul>
  <li><b>Planificación de recursos humanos</b> (art. 69): las Administraciones pueden aprobar planes de ordenación.</li>
  <li><b>Oferta de Empleo Público (art. 70)</b>: plazas vacantes con dotación presupuestaria; se aprueba <b>anualmente</b> y se publica en el diario oficial. Se ejecuta en un plazo improrrogable de <b>3 años</b>.</li>
  <li><b>Registro Central de Personal</b>: inscribe al personal de la AGE y sus actos (ingreso, situaciones, puestos, trienios…). Coordinado con los registros de otras Administraciones (art. 71).</li>
</ul>

<h3>Provisión de puestos (arts. 78 a 84)</h3>
<ul>
  <li><b>Concurso</b>: procedimiento <b>normal</b>; valoración de méritos y capacidades por órganos colegiados técnicos.</li>
  <li><b>Libre designación</b>: apreciación discrecional de la idoneidad, con <b>convocatoria pública</b>, para puestos de especial responsabilidad y confianza. Cese discrecional.</li>
  <li>Otras formas: redistribución de efectivos, comisión de servicios, movilidad por violencia de género…</li>
</ul>

<h3>Situaciones administrativas (art. 85)</h3>
<ul>
  <li><b>Servicio activo</b> · <b>servicios especiales</b> (p. ej., miembro del Gobierno, Diputado o Senador) · <b>servicio en otras Administraciones Públicas</b> · <b>excedencia</b> · <b>suspensión de funciones</b>.</li>
  <li><b>Excedencia voluntaria por interés particular</b> (art. 89.2): haber prestado servicios efectivos durante <b>5 años</b> inmediatamente anteriores. Sin retribución ni cómputo de antigüedad.</li>
  <li><b>Excedencia por cuidado de familiares</b> (art. 89.4): hasta <b>3 años</b> por cada hijo o por un familiar hasta el 2º grado. Reserva del puesto durante los <b>2 primeros años</b>; computa a efectos de trienios.</li>
  <li><b>Excedencia por violencia de género</b> (art. 89.5): sin plazo mínimo de servicios; reserva del puesto durante los primeros <b>6 meses</b>.</li>
  <li><b>Suspensión de funciones</b> (art. 90): la firme no puede superar <b>6 años</b>.</li>
</ul>
<p class="nota">Interinos: vacante <b>3 años</b> · programas <b>3 años + 12 meses</b> · acumulación de tareas <b>9 meses en 18</b>.</p>
`,

  claves: [
    { f: 'Clases de empleados públicos', b: 'Funcionarios de carrera, funcionarios interinos, personal laboral y personal eventual', r: 'Art. 8.2 TREBEP' },
    { f: 'Ley del Estatuto Básico del Empleado Público', b: 'Real Decreto Legislativo 5/2015, de 30 de octubre (TREBEP)', r: 'TREBEP' },
    { f: 'Duración máxima del interino en plaza vacante', b: '3 años', r: 'Art. 10.4 TREBEP' },
    { f: 'Interino por exceso o acumulación de tareas', b: 'Máximo 9 meses dentro de un periodo de 18', r: 'Art. 10.1.d TREBEP' },
    { f: 'Personal eventual', b: 'Funciones de confianza o asesoramiento especial; nombramiento y cese libres', r: 'Art. 12 TREBEP' },
    { f: 'Titulación del subgrupo C2', b: 'Graduado en Educación Secundaria Obligatoria', r: 'Art. 76 TREBEP' },
    { f: 'Edad mínima para acceder al empleo público', b: '16 años', r: 'Art. 56.1.c TREBEP' },
    { f: 'Sistemas selectivos de funcionarios de carrera', b: 'Oposición y concurso-oposición; concurso solo excepcionalmente y por ley', r: 'Art. 61.6-7 TREBEP' },
    { f: 'Requisitos para adquirir la condición de funcionario de carrera', b: 'Superar el proceso, nombramiento publicado, acatamiento de la Constitución y toma de posesión', r: 'Art. 62.1 TREBEP' },
    { f: 'Plazo para ejecutar la Oferta de Empleo Público', b: '3 años, improrrogable', r: 'Art. 70.1 TREBEP' },
    { f: 'Procedimientos de provisión de puestos', b: 'Concurso (normal) y libre designación con convocatoria pública', r: 'Art. 78.2 TREBEP' },
    { f: 'Situaciones administrativas', b: 'Servicio activo, servicios especiales, servicio en otras AAPP, excedencia y suspensión de funciones', r: 'Art. 85.1 TREBEP' },
    { f: 'Requisito de la excedencia voluntaria por interés particular', b: '5 años de servicios efectivos inmediatamente anteriores', r: 'Art. 89.2 TREBEP' },
    { f: 'Excedencia por cuidado de hijos', b: 'Hasta 3 años por hijo; reserva del puesto los 2 primeros años', r: 'Art. 89.4 TREBEP' },
    { f: 'Duración máxima de la suspensión firme de funciones', b: '6 años', r: 'Art. 90.2 TREBEP' },
  ],

  preguntas: [
    { q: 'Según el artículo 8 del TREBEP, ¿cuál de las siguientes NO es una clase de empleado público?', o: ['Funcionario interino', 'Personal eventual', 'Personal laboral', 'Personal en prácticas de empresa'], c: 3, e: 'Art. 8.2: los empleados públicos se clasifican en funcionarios de carrera, funcionarios interinos, personal laboral (fijo, por tiempo indefinido o temporal) y personal eventual.', r: 'Art. 8.2 TREBEP' },
    { q: 'Los funcionarios de carrera están vinculados a la Administración por una relación:', o: ['Laboral, regulada por el Estatuto de los Trabajadores', 'Estatutaria, regulada por el Derecho Administrativo', 'Mercantil', 'Civil de arrendamiento de servicios'], c: 1, e: 'Art. 9.1: son funcionarios de carrera quienes, en virtud de nombramiento legal, están vinculados a una Administración Pública por una relación estatutaria regulada por el Derecho Administrativo para el desempeño de servicios profesionales retribuidos de carácter permanente.', r: 'Art. 9.1 TREBEP' },
    { q: 'El nombramiento de un funcionario interino para cubrir una plaza vacante no podrá superar:', o: ['1 año', '2 años', '3 años', '5 años'], c: 2, e: 'Art. 10.4: en el supuesto de plazas vacantes, el personal interino no podrá permanecer más de tres años, salvo excepciones vinculadas a procesos selectivos.', r: 'Art. 10.4 TREBEP' },
    { q: 'El nombramiento de interinos por exceso o acumulación de tareas tiene una duración máxima de:', o: ['6 meses en un periodo de 12', '9 meses dentro de un periodo de 18 meses', '12 meses', '3 años'], c: 1, e: 'Art. 10.1.d: por exceso o acumulación de tareas, por plazo máximo de nueve meses, dentro de un periodo de dieciocho meses.', r: 'Art. 10.1.d TREBEP' },
    { q: 'El personal eventual:', o: ['Realiza funciones de confianza o asesoramiento especial y su nombramiento y cese son libres', 'Accede por oposición', 'Tiene un contrato laboral indefinido', 'Ocupa puestos de trabajo de carácter permanente'], c: 0, e: 'Art. 12: es personal eventual el que solo realiza funciones expresamente calificadas como de confianza o asesoramiento especial. El nombramiento y cese serán libres y cesará cuando cese la autoridad a la que preste su función.', r: 'Art. 12 TREBEP' },
    { q: 'Para el acceso al subgrupo C2 se exige el título de:', o: ['Bachiller o Técnico', 'Graduado en Educación Secundaria Obligatoria', 'Técnico Superior', 'Grado universitario'], c: 1, e: 'Art. 76: subgrupo C1, título de bachiller o técnico; subgrupo C2, título de graduado en educación secundaria obligatoria.', r: 'Art. 76 TREBEP' },
    { q: 'El título de Técnico Superior da acceso al grupo:', o: ['A2', 'B', 'C1', 'C2'], c: 1, e: 'Art. 76: para el acceso a los cuerpos o escalas del Grupo B se exigirá estar en posesión del título de Técnico Superior.', r: 'Art. 76 TREBEP' },
    { q: 'Para participar en los procesos selectivos es necesario tener cumplidos:', o: ['16 años', '18 años', '21 años', 'No hay edad mínima'], c: 0, e: 'Art. 56.1.c: tener cumplidos dieciséis años y no exceder, en su caso, de la edad máxima de jubilación forzosa.', r: 'Art. 56.1.c TREBEP' },
    { q: 'Los sistemas selectivos de funcionarios de carrera son:', o: ['La oposición y el concurso-oposición; el concurso solo con carácter excepcional y por ley', 'El concurso y la libre designación', 'Solo la oposición', 'La entrevista y el concurso'], c: 0, e: 'Art. 61.6 y 61.7: los sistemas selectivos de funcionarios de carrera serán los de oposición y concurso-oposición. Solo en virtud de ley podrá aplicarse, con carácter excepcional, el sistema de concurso.', r: 'Art. 61 TREBEP' },
    { q: '¿Cuál de los siguientes NO es requisito para adquirir la condición de funcionario de carrera?', o: ['Superación del proceso selectivo', 'Nombramiento por el órgano competente, publicado en el diario oficial', 'Acatamiento de la Constitución', 'Afiliación a un sindicato'], c: 3, e: 'Art. 62.1: superación del proceso selectivo, nombramiento publicado, acto de acatamiento de la Constitución y, en su caso, del Estatuto de Autonomía, y toma de posesión dentro del plazo.', r: 'Art. 62.1 TREBEP' },
    { q: 'La jubilación forzosa de los funcionarios se declara de oficio al cumplir:', o: ['60 años', '65 años', '67 años', '70 años'], c: 1, e: 'Art. 67.3: la jubilación forzosa se declarará de oficio al cumplir el funcionario los sesenta y cinco años de edad (con la posibilidad de prolongar la permanencia en los términos de las leyes de desarrollo).', r: 'Art. 67.3 TREBEP' },
    { q: 'La ejecución de la Oferta de Empleo Público deberá desarrollarse dentro del plazo improrrogable de:', o: ['1 año', '2 años', '3 años', '4 años'], c: 2, e: 'Art. 70.1: en todo caso, la ejecución de la oferta de empleo público o instrumento similar deberá desarrollarse dentro del plazo improrrogable de tres años.', r: 'Art. 70.1 TREBEP' },
    { q: 'El procedimiento normal de provisión de puestos de trabajo de los funcionarios es:', o: ['La libre designación', 'El concurso', 'La comisión de servicios', 'La redistribución de efectivos'], c: 1, e: 'Art. 79.1: el concurso, como procedimiento normal de provisión, consistirá en la valoración de los méritos y capacidades y, en su caso, aptitudes de los candidatos por órganos colegiados de carácter técnico.', r: 'Art. 79 TREBEP' },
    { q: 'La libre designación consiste en:', o: ['Un sorteo entre los candidatos', 'La apreciación discrecional por el órgano competente de la idoneidad de los candidatos, con convocatoria pública', 'Un concurso de méritos sin convocatoria', 'La adjudicación por antigüedad'], c: 1, e: 'Art. 80.1: la libre designación con convocatoria pública consiste en la apreciación discrecional por el órgano competente de la idoneidad de los candidatos en relación con los requisitos exigidos para el desempeño del puesto.', r: 'Art. 80.1 TREBEP' },
    { q: '¿Cuál de las siguientes NO es una situación administrativa de los funcionarios de carrera según el artículo 85?', o: ['Servicios especiales', 'Excedencia', 'Suspensión de funciones', 'Jubilación parcial'], c: 3, e: 'Art. 85.1: servicio activo, servicios especiales, servicio en otras Administraciones Públicas, excedencia y suspensión de funciones.', r: 'Art. 85.1 TREBEP' },
    { q: 'Para solicitar la excedencia voluntaria por interés particular, el funcionario debe haber prestado servicios efectivos durante los años inmediatamente anteriores:', o: ['1 año', '3 años', '5 años', '10 años'], c: 2, e: 'Art. 89.2: los funcionarios podrán obtener la excedencia voluntaria por interés particular cuando hayan prestado servicios efectivos en cualquiera de las Administraciones Públicas durante un periodo mínimo de cinco años inmediatamente anteriores.', r: 'Art. 89.2 TREBEP' },
    { q: 'La excedencia por cuidado de cada hijo tiene una duración máxima de:', o: ['1 año', '2 años', '3 años', '5 años'], c: 2, e: 'Art. 89.4: derecho a un período de excedencia de duración no superior a tres años para atender al cuidado de cada hijo. Durante los dos primeros años, derecho a la reserva del puesto.', r: 'Art. 89.4 TREBEP' },
    { q: 'En la excedencia por cuidado de familiares, el funcionario tiene derecho a la reserva del puesto de trabajo durante:', o: ['El primer año', 'Los dos primeros años', 'Los tres años', 'Seis meses'], c: 1, e: 'Art. 89.4: el puesto desempeñado se reservará, al menos, durante dos años. Transcurrido este periodo, la reserva lo será a un puesto en la misma localidad y de igual retribución.', r: 'Art. 89.4 TREBEP' },
    { q: 'La suspensión firme de funciones no podrá exceder de:', o: ['2 años', '3 años', '6 años', '10 años'], c: 2, e: 'Art. 90.2: la suspensión firme se impondrá en virtud de sentencia dictada en causa criminal o en virtud de sanción disciplinaria. La suspensión firme por sanción disciplinaria no podrá exceder de seis años.', r: 'Art. 90.2 TREBEP' },
    { q: 'Las funciones que impliquen la participación directa o indirecta en el ejercicio de las potestades públicas corresponden exclusivamente a:', o: ['El personal laboral fijo', 'Los funcionarios públicos', 'El personal eventual', 'El personal directivo'], c: 1, e: 'Art. 9.2: en todo caso, el ejercicio de las funciones que impliquen la participación directa o indirecta en el ejercicio de las potestades públicas o en la salvaguardia de los intereses generales corresponde exclusivamente a los funcionarios públicos.', r: 'Art. 9.2 TREBEP' },
  ],
};
