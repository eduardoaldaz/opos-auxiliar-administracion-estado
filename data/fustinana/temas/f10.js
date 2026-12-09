// Tema 10. Decreto Foral Legislativo 251/1993, Texto Refundido del Estatuto del Personal al servicio de las
// Administraciones Públicas de Navarra (EPN). Títulos I a IV. Versión vigente a 19/11/2026 (BON-n-1993-90004).

export default {
  esquema: `
<h3>Ámbito (título I)</h3>
<ul>
  <li>Se aplica al personal de la <b>Administración de la Comunidad Foral</b>, de las <b>entidades locales de Navarra</b> y de sus organismos públicos (art. 1). Al personal local, con las especialidades de la Ley Foral 6/1990.</li>
  <li><b>Excluidos (art. 2)</b>: Policía Foral, personal del Servicio Navarro de Salud-Osasunbidea, funcionarios sanitarios municipales y profesionales con encargos ocasionales.</li>
  <li><b>Clases de personal (art. 3)</b>: <b>funcionarios</b>, <b>personal eventual</b> y <b>personal contratado</b> (administrativo o laboral).</li>
  <li><b>Funcionario</b>: incorporado con carácter <b>permanente</b> por nombramiento legal, en una relación profesional y retribuida sometida al Derecho Administrativo.</li>
</ul>

<h3>Ingreso</h3>
<ul>
  <li>Convocatoria pública y pruebas por <b>oposición o concurso-oposición</b>, con <b>mérito y capacidad</b> (art. 5). En el concurso-oposición, la fase de concurso solo valora los méritos del baremo.</li>
  <li><b>Adquisición de la condición (art. 9)</b>, por este orden: 1) superar las pruebas; 2) <b>nombramiento</b> publicado en el <b>BON</b>; 3) <b>juramento o promesa</b> de respetar el régimen foral, acatar la Constitución y las leyes; 4) <b>toma de posesión</b>.</li>
  <li><b>Pérdida (art. 10)</b>: renuncia expresa, pérdida de la nacionalidad que permitió el acceso, <b>separación del servicio</b> (expediente o sentencia firme) y las de los arts. 26.3 y 27.7. La renuncia no impide volver a ingresar.</li>
</ul>

<h3>Niveles (art. 12) y carrera</h3>
<table class="tabla">
  <tr><th>Nivel</th><th>Titulación</th><th>Funciones</th><th>Índice del sueldo</th></tr>
  <tr><td>A</td><td>Licenciatura, Ingeniería, Arquitectura</td><td>Directivas o profesionales</td><td>2</td></tr>
  <tr><td>B</td><td>Diplomatura, Ing. técnica, FP de 3.er grado</td><td>Colaboración y apoyo al A</td><td>1,65</td></tr>
  <tr><td><b>C</b></td><td><b>Bachillerato, FP de 2.º grado</b> o equivalente</td><td><b>Ejecución</b></td><td>1,35</td></tr>
  <tr><td>D</td><td>Graduado Escolar, FP de 1.er grado</td><td>Auxiliares</td><td>1,15</td></tr>
  <tr><td>E</td><td>Certificado de Escolaridad</td><td>Asistencia subalterna</td><td>1</td></tr>
</table>
<ul>
  <li>La plaza de oficial administrativo de Fustiñana es de <b>nivel C</b>.</li>
  <li><b>Carrera (art. 14)</b>: promoción a niveles superiores y ascenso de <b>grado</b> y <b>categoría</b> dentro del nivel.</li>
  <li>Se ingresa en el <b>grado 1</b> (art. 13). Se asciende de grado tras <b>6 años y 7 meses</b> en el anterior (art. 16.1). El grado se paga con un <b>9 %</b> acumulativo del sueldo inicial del nivel; en el grado 1 no se cobra (art. 42).</li>
  <li><b>Promoción de nivel (art. 15)</b>: reserva de vacantes en turno restringido. Requisitos: nivel inferior, titulación y <b>5 años</b> de antigüedad (para C, D y E la titulación puede suplirse con <b>8 años</b>). Reparto: la 1.ª vacante al turno libre, la 2.ª a promoción y después las impares a promoción y las pares al libre. Las vacantes de promoción que queden desiertas se suman al libre.</li>
</ul>

<h3>Situaciones administrativas (arts. 22-30)</h3>
<ul>
  <li><b>Servicio activo</b>, <b>servicios especiales</b>, <b>excedencia</b> (voluntaria, especial o forzosa) y <b>suspensión</b> (provisional o firme).</li>
  <li><b>Servicios especiales</b>: diputados, senadores, miembros de gobiernos, cargos electivos locales retribuidos con dedicación exclusiva, cargos políticos, personal eventual…</li>
  <li><b>Excedencia voluntaria</b> al pasar a otra Administración: reserva de la plaza los primeros <b>18 meses</b>.</li>
  <li><b>Excedencia especial</b>: para cuidar de cada hijo o de un familiar hasta el <b>2.º grado</b>; máximo <b>3 años</b> por cada sujeto causante.</li>
  <li><b>Excedencia forzosa</b>: no reincorporarse tras servicios especiales o no renunciar a una actividad incompatible.</li>
  <li>Víctimas de violencia de género: excedencia sin tiempo mínimo de servicios, con reserva de plaza los <b>6 primeros meses</b> (prorrogable de 3 en 3 hasta 18).</li>
  <li><b>Suspensión provisional</b>: preventiva, durante un expediente disciplinario como máximo <b>6 meses</b>; cobra sueldo inicial, grado, antigüedad y ayuda familiar. <b>Suspensión firme</b>: por sentencia o sanción, sin ningún derecho.</li>
</ul>

<h3>Provisión de puestos (arts. 31-35)</h3>
<ul>
  <li>Regla general: <b>concurso de méritos</b> entre funcionarios del nivel. Puestos de especial responsabilidad o confianza: <b>libre designación</b> (pueden ser cesados libremente).</li>
  <li>Las vacantes que quedan tras el concurso pasan a las convocatorias de ingreso.</li>
</ul>

<h3>Retribuciones (arts. 39-55)</h3>
<ul>
  <li>Solo los conceptos del Estatuto; son <b>públicas</b>; <b>14 pagas</b> (12 ordinarias y 2 extraordinarias).</li>
  <li><b>Personales básicas</b>: <b>sueldo inicial</b> del nivel, <b>grado</b> y <b>premio de antigüedad</b> (por quinquenios: 2 % el 1.º, 4 % el 2.º… sobre el sueldo del nivel E). Son un derecho adquirido.</li>
  <li><b>Complementarias del puesto</b>: puesto de trabajo, puesto directivo, dedicación exclusiva, incompatibilidad, prolongación de jornada y especial riesgo. Se dejan de cobrar al cesar en el puesto.</li>
  <li>Otras: indemnizaciones por razón del servicio, ayuda familiar, horas extraordinarias, asistencia a tribunales, turnos y guardias.</li>
</ul>

<h3>Deberes, incompatibilidades y régimen disciplinario</h3>
<ul>
  <li><b>Deberes (art. 56)</b>: respetar el régimen foral y acatar la Constitución, objetividad, incompatibilidades, secreto profesional, respeto, obediencia, sustituir a compañeros ausentes, puntualidad y jornada, firmar sus informes…</li>
  <li><b>Faltas (art. 61)</b>: leves, graves y muy graves. <b>Prescriben</b>: leves al <b>mes</b>, graves al <b>año</b> y muy graves a los <b>3 años</b>.</li>
  <li>Puntualidad: hasta 12 faltas al mes = <b>leve</b>; más de 12 = <b>grave</b>. Asistencia: 1 falta al mes = leve; hasta 5 = grave; <b>más de 5</b> = <b>muy grave</b>. <b>Abandono del servicio</b> (más de un mes) = muy grave.</li>
  <li><b>Sanciones (art. 70)</b>: las leves las impone el <b>superior jerárquico</b> con expediente sumario y audiencia; las graves y muy graves, con expediente disciplinario (puede asistir un letrado). Prescriben: leves al año, graves a los 2 y muy graves a los 3.</li>
  <li><b>Cancelación de anotaciones (art. 69)</b>, a instancia del interesado: <b>6 meses</b> (leves), <b>2 años</b> (graves), <b>6 años</b> (muy graves).</li>
</ul>

<h3>Representación (arts. 80-84)</h3>
<ul>
  <li><b>Delegados de personal</b>: entre 4 y 50 funcionarios (1 delegado de 4 a 9; 3 de 10 a 25; 5 de 26 a 50).</li>
  <li><b>Comisión de Personal</b>: más de 50 funcionarios (7 miembros de 51 a 100…).</li>
</ul>

<h3>Personal eventual (título III) y contratado (título IV)</h3>
<ul>
  <li><b>Eventual</b>: solo cargos políticos de libre designación o asesoramiento, con carácter temporal; nunca puestos de funcionario. Nombramiento y cese <b>libres</b>; cesa cuando cesa quien lo nombró.</li>
  <li><b>Contratado administrativo (art. 88)</b>: solo para sustituciones, <b>vacantes</b> (máximo <b>3 años</b>), programas temporales (máximo 3 años) y <b>acumulación de tareas</b> (máximo <b>9 meses</b>, sin prórroga). Contrato escrito y por tiempo determinado; selección con convocatoria pública.</li>
  <li><b>Contratado laboral</b>: solo para servicios que no sean propios de funcionarios ni de eventuales; se rige por el Estatuto de los Trabajadores y los convenios.</li>
</ul>
`,
  claves: [
    { f: 'Clases de personal de las Administraciones Públicas de Navarra', b: 'Funcionarios, personal eventual y personal contratado (administrativo o laboral)', r: 'Art. 3 EPN' },
    { f: 'Excluidos del Estatuto', b: 'Policía Foral, personal del Servicio Navarro de Salud, funcionarios sanitarios municipales y profesionales con encargos ocasionales', r: 'Art. 2 EPN' },
    { f: 'Requisitos para adquirir la condición de funcionario', b: 'Superar las pruebas, nombramiento publicado en el BON, juramento o promesa y toma de posesión', r: 'Art. 9 EPN' },
    { f: 'Titulación del nivel C', b: 'Bachillerato, FP de segundo grado o equivalente (tareas de ejecución)', r: 'Art. 12 EPN' },
    { f: 'Índices de proporcionalidad del sueldo inicial', b: 'A 2 · B 1,65 · C 1,35 · D 1,15 · E 1', r: 'Art. 41 EPN' },
    { f: 'Ascenso de grado', b: 'Tras 6 años y 7 meses en el grado anterior; cada grado: 9 % acumulativo del sueldo inicial', r: 'Arts. 16 y 42 EPN' },
    { f: 'Antigüedad para la promoción de nivel', b: '5 años (para C, D y E la titulación puede suplirse con 8 años)', r: 'Art. 15 EPN' },
    { f: 'Situaciones administrativas', b: 'Servicio activo, servicios especiales, excedencia y suspensión', r: 'Art. 22 EPN' },
    { f: 'Excedencia especial por cuidado de hijo o familiar', b: 'Máximo 3 años por cada sujeto causante (familiares hasta 2.º grado)', r: 'Art. 27 EPN' },
    { f: 'Suspensión provisional en un expediente disciplinario', b: 'Máximo 6 meses', r: 'Art. 29.1 EPN' },
    { f: 'Retribuciones personales básicas', b: 'Sueldo inicial del nivel, grado y premio de antigüedad', r: 'Art. 40.2 EPN' },
    { f: 'Número de pagas', b: '14: 12 ordinarias y 2 extraordinarias', r: 'Art. 39.3 EPN' },
    { f: 'Prescripción de las faltas', b: 'Leves al mes, graves al año, muy graves a los 3 años', r: 'Art. 61.2 EPN' },
    { f: 'Faltas de asistencia sin justificar en un mes', b: '1 = leve; hasta 5 = grave; más de 5 = muy grave', r: 'Arts. 62-64 EPN' },
    { f: 'Cancelación de anotaciones de sanciones', b: '6 meses (leves), 2 años (graves), 6 años (muy graves)', r: 'Art. 69.2 EPN' },
    { f: 'Delegados de personal', b: 'Entre 4 y 50 funcionarios; más de 50: Comisión de Personal', r: 'Arts. 81 y 82 EPN' },
    { f: 'Contrato administrativo por acumulación de tareas', b: 'Máximo 9 meses, sin prórroga', r: 'Art. 88 EPN' },
  ],
  preguntas: [
    { q: 'Según el Estatuto del Personal al servicio de las Administraciones Públicas de Navarra, el personal a su servicio está integrado por:', o: ['Funcionarios, personal eventual y personal contratado', 'Funcionarios de carrera, interinos y laborales', 'Funcionarios, personal directivo y personal laboral', 'Funcionarios y personal laboral fijo'], c: 0, e: 'Art. 3.1 EPN. El personal contratado puede serlo en régimen administrativo o laboral (art. 3.4).', r: 'Art. 3 EPN' },
    { q: '¿Cuál de los siguientes colectivos está expresamente excluido del ámbito de aplicación del Estatuto?', o: ['El personal de las entidades locales de Navarra', 'Los miembros de la Policía Foral', 'Los funcionarios de nivel E', 'El personal eventual'], c: 1, e: 'Art. 2.1 EPN: quedan excluidos la Policía Foral, el personal del Servicio Navarro de Salud-Osasunbidea, los funcionarios sanitarios municipales y los profesionales con encargos ocasionales.', r: 'Art. 2 EPN' },
    { q: 'Según el Estatuto, la selección para el ingreso como funcionario se realiza mediante convocatoria pública y el sistema de:', o: ['Oposición o concurso-oposición', 'Concurso, oposición o libre designación', 'Solo oposición', 'Concurso de méritos'], c: 0, e: 'Art. 5.1 EPN: oposición o concurso-oposición, basados en los principios de mérito y capacidad.', r: 'Art. 5 EPN' },
    { q: '¿Cuál es el orden correcto de los requisitos para adquirir la condición de funcionario?', o: ['Nombramiento, superación de pruebas, toma de posesión y juramento', 'Superación de pruebas, nombramiento publicado en el BON, juramento o promesa y toma de posesión', 'Superación de pruebas, toma de posesión, nombramiento y juramento', 'Juramento, superación de pruebas, nombramiento y toma de posesión'], c: 1, e: 'Art. 9 EPN: cumplimiento sucesivo de superación de las pruebas, nombramiento publicado en el Boletín Oficial de Navarra, juramento o promesa y toma de posesión.', r: 'Art. 9 EPN' },
    { q: 'El juramento o promesa que exige el Estatuto para adquirir la condición de funcionario incluye:', o: ['Respetar el régimen foral de Navarra, acatar la Constitución y las leyes y cumplir fielmente las obligaciones del cargo', 'Solo acatar la Constitución', 'Respetar el Amejoramiento y obedecer al Gobierno de Navarra', 'Guardar secreto profesional y lealtad al Rey'], c: 0, e: 'Art. 9.c EPN.', r: 'Art. 9.c EPN' },
    { q: '¿Cuál de las siguientes NO es causa de pérdida de la condición de funcionario según el Estatuto?', o: ['La renuncia expresa', 'La separación del servicio por expediente disciplinario', 'La excedencia voluntaria', 'La pérdida de la nacionalidad exigida, salvo que se adquiera la de otro Estado miembro'], c: 2, e: 'Art. 10 EPN. La excedencia es una situación administrativa, no una causa de pérdida de la condición de funcionario.', r: 'Art. 10 EPN' },
    { q: 'Los funcionarios de nivel C de las Administraciones Públicas de Navarra deben tener el título de:', o: ['Graduado Escolar o FP de primer grado', 'Bachillerato, Formación Profesional de segundo grado o equivalente', 'Diplomado Universitario', 'Certificado de Escolaridad'], c: 1, e: 'Art. 12 EPN: el nivel C desempeña tareas de ejecución y exige Bachillerato, FP de segundo grado o equivalente. Es el nivel de la plaza de oficial administrativo.', r: 'Art. 12 EPN' },
    { q: 'Los funcionarios del nivel D desempeñan, según el Estatuto:', o: ['Tareas de ejecución', 'Tareas auxiliares o análogas', 'Tareas de asistencia subalterna', 'Actividades de colaboración con el nivel A'], c: 1, e: 'Art. 12 EPN: nivel C, ejecución; nivel D, tareas auxiliares; nivel E, asistencia subalterna.', r: 'Art. 12 EPN' },
    { q: 'El índice de proporcionalidad del sueldo inicial del nivel C es:', o: ['1,15', '1,35', '1,65', '2'], c: 1, e: 'Art. 41.2 EPN: A 2; B 1,65; C 1,35; D 1,15; E 1. El sueldo de cada nivel es su índice multiplicado por el sueldo inicial del nivel E.', r: 'Art. 41 EPN' },
    { q: 'Según el Estatuto, la carrera administrativa consiste en:', o: ['La promoción a niveles superiores y el ascenso de grado y categoría dentro de cada nivel', 'El cambio de puesto por concurso de méritos', 'El reconocimiento de trienios', 'La libre designación para puestos directivos'], c: 0, e: 'Art. 14 EPN.', r: 'Art. 14 EPN' },
    { q: 'Los funcionarios de nuevo ingreso quedan encuadrados, con carácter general, en:', o: ['El grado 1 de su nivel', 'El grado 3 de su nivel', 'El grado que fije la convocatoria', 'La categoría inicial del nivel E'], c: 0, e: 'Art. 13.2 EPN: en el grado 1, salvo que por su antigüedad reconocida les corresponda uno superior.', r: 'Art. 13.2 EPN' },
    { q: 'Según el artículo 16.1 del Estatuto, los funcionarios ascienden sucesivamente de grado tras permanecer en el grado anterior:', o: ['Cinco años', 'Seis años y siete meses', 'Ocho años', 'Tres años'], c: 1, e: 'Art. 16.1 EPN, en la redacción de la Ley Foral 12/2023.', r: 'Art. 16.1 EPN' },
    { q: 'La retribución correspondiente al grado consiste en:', o: ['Un porcentaje acumulativo del 9 % del sueldo inicial del nivel, sin retribución en el grado 1', 'Un 5 % del sueldo inicial por cada grado', 'Una cantidad fija igual para todos los niveles', 'Un porcentaje no acumulativo del sueldo del nivel E'], c: 0, e: 'Art. 42 EPN. Lo que se calcula sobre el sueldo del nivel E por quinquenios es el premio de antigüedad (art. 43).', r: 'Art. 42 EPN' },
    { q: 'Para participar en la promoción a un nivel superior en turno restringido se exige, además de la titulación, una antigüedad reconocida de:', o: ['Dos años', 'Tres años', 'Cinco años', 'Diez años'], c: 2, e: 'Art. 15.1.b EPN. Para vacantes de los niveles C, D y E, la titulación y la antigüedad pueden suplirse con ocho años de antigüedad (art. 15.2).', r: 'Art. 15 EPN' },
    { q: 'En cada convocatoria, ¿cómo se reparten las vacantes entre el turno libre y el de promoción?', o: ['La mitad para cada turno', 'La primera al turno libre, la segunda a promoción y, desde la tercera, las impares a promoción y las pares al libre', 'Todas al turno libre salvo que el tribunal decida otra cosa', 'Un 25 % para promoción'], c: 1, e: 'Art. 15.3 EPN. Las vacantes de promoción que queden desiertas se acumulan al turno libre (art. 15.4).', r: 'Art. 15.3 EPN' },
    { q: 'Según el Estatuto, los funcionarios pueden hallarse en las siguientes situaciones:', o: ['Servicio activo, servicios especiales, excedencia y suspensión', 'Servicio activo, comisión de servicios, excedencia y jubilación', 'Servicio activo, servicios en otras Administraciones y suspensión', 'Activo, expectativa de destino, excedencia y suspensión'], c: 0, e: 'Art. 22 EPN.', r: 'Art. 22 EPN' },
    { q: 'Un funcionario que accede a la condición de diputado del Congreso pasa a la situación de:', o: ['Excedencia voluntaria', 'Servicios especiales', 'Excedencia forzosa', 'Servicio activo'], c: 1, e: 'Art. 24.1.a EPN.', r: 'Art. 24 EPN' },
    { q: 'La excedencia voluntaria por pasar a prestar servicios en otra Administración Pública conlleva la reserva de la plaza durante:', o: ['Seis meses', 'Un año', 'Los primeros dieciocho meses', 'Tres años'], c: 2, e: 'Art. 26.1.a EPN.', r: 'Art. 26.1.a EPN' },
    { q: 'La excedencia especial para el cuidado de un hijo tiene una duración máxima de:', o: ['Un año', 'Dos años', 'Tres años por cada sujeto causante', 'Hasta que el hijo cumpla doce años'], c: 2, e: 'Art. 27.1 EPN: duración máxima de tres años por cada sujeto causante, para el cuidado de hijos o de familiares hasta el segundo grado que no puedan valerse por sí mismos.', r: 'Art. 27 EPN' },
    { q: 'Será declarado en excedencia forzosa el funcionario que:', o: ['Pida cuidar a un familiar', 'Ejerciendo una actividad declarada incompatible, no renuncie a ella', 'Sea elegido parlamentario foral', 'Pase a trabajar en otra Administración'], c: 1, e: 'Art. 28.1 EPN: también quien, tras cesar en servicios especiales, no se reincorpore en plazo.', r: 'Art. 28 EPN' },
    { q: 'Durante la tramitación de un expediente disciplinario, la suspensión provisional no puede exceder de:', o: ['Tres meses', 'Seis meses', 'Un año', 'Dieciocho meses'], c: 1, e: 'Art. 29.1 EPN. Durante ella solo se cobran el sueldo inicial, el grado, el premio de antigüedad y la ayuda familiar.', r: 'Art. 29.1 EPN' },
    { q: 'La provisión de los puestos de trabajo que no son de libre designación se realiza mediante:', o: ['Libre designación', 'Concurso de méritos', 'Oposición', 'Comisión de servicios'], c: 1, e: 'Art. 33.1 EPN. Las vacantes que resulten tras el concurso se incluyen en las convocatorias de ingreso.', r: 'Art. 33 EPN' },
    { q: 'Las retribuciones anuales de los funcionarios de las Administraciones Públicas de Navarra se abonan en:', o: ['Doce pagas', 'Catorce pagas, doce ordinarias y dos extraordinarias', 'Quince pagas', 'Doce pagas y una extraordinaria'], c: 1, e: 'Art. 39.3 EPN. Además, las retribuciones tienen carácter público y deben figurar en los presupuestos.', r: 'Art. 39 EPN' },
    { q: '¿Cuál de las siguientes es una retribución personal básica según el Estatuto?', o: ['El complemento de puesto de trabajo', 'El premio de antigüedad', 'El complemento de dedicación exclusiva', 'El complemento de especial riesgo'], c: 1, e: 'Art. 40.2 EPN: sueldo inicial, grado y premio de antigüedad. Los demás son complementos del puesto de trabajo, que se dejan de cobrar al cesar en él.', r: 'Art. 40 EPN' },
    { q: 'El premio por antigüedad se abona:', o: ['Por trienios, sobre el sueldo del propio nivel', 'Por quinquenios vencidos, como porcentaje no acumulativo del sueldo inicial del nivel E', 'Por sexenios, como porcentaje acumulativo', 'Anualmente, como cantidad fija'], c: 1, e: 'Art. 43 EPN: 2 % al primer quinquenio, 4 % al segundo, 5,5 % al tercero, etc.', r: 'Art. 43 EPN' },
    { q: 'Según el Estatuto, las faltas disciplinarias muy graves prescriben a:', o: ['Los seis meses', 'El año', 'Los dos años', 'Los tres años'], c: 3, e: 'Art. 61.2 EPN: las leves al mes, las graves al año y las muy graves a los tres años.', r: 'Art. 61.2 EPN' },
    { q: 'Faltar al trabajo sin causa justificada tres días en un mes es una falta:', o: ['Leve', 'Grave', 'Muy grave', 'No es falta si se recupera el tiempo'], c: 1, e: 'Arts. 62-64 EPN: una falta de asistencia al mes es leve; hasta cinco, grave; más de cinco, muy grave.', r: 'Art. 63.b EPN' },
    { q: 'Más de doce faltas de puntualidad injustificadas dentro del mismo mes constituyen una falta:', o: ['Leve', 'Grave', 'Muy grave', 'No constituyen falta'], c: 1, e: 'Art. 63.a EPN. Hasta doce faltas de puntualidad en el mes son falta leve (art. 62.a).', r: 'Art. 63.a EPN' },
    { q: '¿Cuál de las siguientes es una falta muy grave según el Estatuto?', o: ['La incorrección en el trato con los administrados', 'El abandono del servicio durante más de un mes', 'El descuido en la conservación del material', 'Una falta de asistencia injustificada en el mes'], c: 1, e: 'Art. 64.c EPN: el abandono del servicio, entendido como ausencia continuada e injustificada durante más de un mes. La incorrección y el descuido son faltas leves.', r: 'Art. 64 EPN' },
    { q: 'Las sanciones por faltas leves las impone:', o: ['El Pleno de la Corporación', 'El superior jerárquico, previo expediente sumario con audiencia del interesado', 'El Gobierno de Navarra', 'Un instructor nombrado al efecto, sin audiencia'], c: 1, e: 'Art. 70.1 EPN. Las graves y muy graves requieren expediente disciplinario con audiencia, pudiendo el funcionario estar asistido de letrado.', r: 'Art. 70 EPN' },
    { q: 'La anotación en el expediente personal de una sanción por falta grave puede cancelarse, a instancia del interesado, transcurridos desde su cumplimiento:', o: ['Seis meses', 'Un año', 'Dos años', 'Seis años'], c: 2, e: 'Art. 69.2 EPN: seis meses para las leves, dos años para las graves y seis años para las muy graves, si no hay nueva sanción.', r: 'Art. 69.2 EPN' },
    { q: 'En una Administración Pública de Navarra con 20 funcionarios, la representación del personal corresponde a:', o: ['Un delegado de personal', 'Tres delegados de personal', 'Cinco delegados de personal', 'Una Comisión de Personal de siete miembros'], c: 1, e: 'Art. 81.1 EPN: de 4 a 9 funcionarios, un delegado; de 10 a 25, tres; de 26 a 50, cinco. Con más de 50 se elige Comisión de Personal (art. 82).', r: 'Art. 81 EPN' },
    { q: 'El personal eventual:', o: ['Puede ocupar puestos de funcionario mientras estén vacantes', 'Ejerce temporalmente cargos de confianza o asesoramiento y cesa con quien lo nombró', 'Se selecciona por concurso-oposición entre quienes estén en bolsa', 'Tiene derecho a la inamovilidad, como los funcionarios de carrera'], c: 1, e: 'Arts. 3.3, 85 y 87 EPN. Nunca puede ocupar puestos de trabajo propios de los funcionarios.', r: 'Arts. 85 y 87 EPN' },
    { q: 'La contratación de personal en régimen administrativo para cubrir temporalmente una vacante de plantilla puede durar como máximo:', o: ['Nueve meses', 'Un año', 'Tres años', 'Hasta que se jubile el titular'], c: 2, e: 'Art. 88.1.b EPN: provisión temporal de vacantes por un plazo máximo de tres años.', r: 'Art. 88.1.b EPN' },
    { q: 'El contrato administrativo por exceso o acumulación de tareas puede durar:', o: ['Seis meses, prorrogables otros seis', 'Nueve meses como máximo, sin prórroga', 'Un año', 'Tres años'], c: 1, e: 'Art. 88.1.d EPN: periodo máximo de nueve meses; en ningún caso se puede prorrogar.', r: 'Art. 88.1.d EPN' },
    { q: 'Las Administraciones Públicas de Navarra solo pueden contratar personal laboral para:', o: ['Cualquier puesto vacante de la plantilla orgánica', 'Servicios que no sean propios de sus funcionarios ni de su personal eventual', 'Sustituir a los funcionarios que estén de baja por enfermedad', 'Puestos directivos de libre designación'], c: 1, e: 'Art. 94 EPN. Ese personal se rige por el Estatuto de los Trabajadores y los convenios colectivos (art. 96).', r: 'Art. 94 EPN' },
    { q: 'Según el artículo 56 del Estatuto, es un deber de los funcionarios:', o: ['Afiliarse a un sindicato representativo de la función pública', 'Sustituir a sus compañeros ausentes del servicio, incluidos los superiores', 'Residir en la misma localidad en la que esté su puesto de trabajo', 'Participar como miembros de mesa en las elecciones municipales'], c: 1, e: 'Art. 56.g EPN. Sobre la residencia, el art. 58 dice que vivir en otra localidad no exime de la asistencia puntual.', r: 'Art. 56 EPN' },
  ],
};
