// Tema 12. La protección de datos personales.
// Fuentes: Reglamento (UE) 2016/679 (RGPD) y Ley Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales
// y garantía de los derechos digitales (LOPDGDD).

export default {
  esquema: `
<h3>Régimen jurídico</h3>
<ul>
  <li><b>Art. 18.4 CE</b>: la ley limitará el uso de la informática para garantizar el honor y la intimidad. El Tribunal Constitucional reconoce la protección de datos como derecho fundamental autónomo.</li>
  <li><b>Reglamento General de Protección de Datos (RGPD)</b>: Reglamento (UE) 2016/679, aplicable desde el <b>25 de mayo de 2018</b>.</li>
  <li><b>LOPDGDD</b>: <b>Ley Orgánica 3/2018, de 5 de diciembre</b>. Adapta el RGPD y regula los <b>derechos digitales</b>.</li>
</ul>

<h3>Conceptos (art. 4 RGPD)</h3>
<ul>
  <li><b>Dato personal</b>: toda información sobre una persona física <b>identificada o identificable</b>.</li>
  <li><b>Responsable</b>: decide los fines y medios del tratamiento. <b>Encargado</b>: trata datos por cuenta del responsable.</li>
  <li><b>Consentimiento</b>: manifestación de voluntad <b>libre, específica, informada e inequívoca</b>, mediante una declaración o una clara acción afirmativa.</li>
  <li>No se aplica a los datos de <b>personas fallecidas</b> (art. 3 LOPDGDD), salvo ciertas facultades de familiares y herederos.</li>
</ul>

<h3>Principios (art. 5 RGPD)</h3>
<ul>
  <li><b>Licitud, lealtad y transparencia</b> · <b>limitación de la finalidad</b> · <b>minimización de datos</b> · <b>exactitud</b> · <b>limitación del plazo de conservación</b> · <b>integridad y confidencialidad</b> · <b>responsabilidad proactiva</b>.</li>
</ul>

<h3>Bases de licitud (art. 6 RGPD)</h3>
<ul>
  <li>Consentimiento · ejecución de un contrato · obligación legal · intereses vitales · misión de interés público o ejercicio de poderes públicos · interés legítimo (que no se aplica a las autoridades públicas en el ejercicio de sus funciones).</li>
  <li><b>Menores</b>: pueden consentir por sí mismos desde los <b>14 años</b> (art. 7 LOPDGDD).</li>
  <li><b>Categorías especiales (art. 9 RGPD)</b>: origen étnico, opiniones políticas, religión, afiliación sindical, datos genéticos y biométricos, salud, vida u orientación sexual. Tratamiento prohibido salvo excepciones.</li>
</ul>

<h3>Derechos (arts. 15 a 22 RGPD)</h3>
<ul>
  <li><b>Acceso</b>, <b>rectificación</b>, <b>supresión</b> («derecho al olvido»), <b>limitación del tratamiento</b>, <b>portabilidad</b>, <b>oposición</b> y a no ser objeto de <b>decisiones individuales automatizadas</b>.</li>
  <li>Respuesta en <b>1 mes</b>, prorrogable <b>2 meses</b> más según la complejidad (art. 12.3 RGPD). El ejercicio es <b>gratuito</b>.</li>
</ul>

<h3>Obligaciones</h3>
<ul>
  <li><b>Registro de actividades de tratamiento</b> y <b>análisis de riesgos</b>; <b>evaluación de impacto</b> si hay alto riesgo.</li>
  <li><b>Brechas de seguridad</b>: notificar a la autoridad de control en un máximo de <b>72 horas</b> (art. 33 RGPD).</li>
  <li><b>Delegado de Protección de Datos (DPD)</b>: obligatorio para <b>autoridades y organismos públicos</b> (art. 37 RGPD y art. 34 LOPDGDD).</li>
</ul>

<h3>Agencia Española de Protección de Datos (AEPD)</h3>
<ul>
  <li><b>Autoridad administrativa independiente</b> (art. 44 LOPDGDD).</li>
  <li>Dirigida por una <b>Presidencia</b> y un <b>Adjunto</b>; mandato de <b>5 años</b>, renovable (art. 48).</li>
  <li><b>Multas</b> de hasta <b>20 millones de euros</b> o el <b>4 % del volumen de negocio anual</b> global (art. 83.5 RGPD).</li>
  <li><b>Prescripción de infracciones</b>: muy graves, <b>3 años</b>; graves, <b>2 años</b>; leves, <b>1 año</b> (arts. 72 a 74 LOPDGDD).</li>
</ul>

<h3>Derechos digitales (Título X LOPDGDD)</h3>
<ul>
  <li>Neutralidad de Internet, acceso universal, seguridad digital, educación digital, <b>desconexión digital</b> en el ámbito laboral (art. 88), intimidad frente a dispositivos de videovigilancia y geolocalización, testamento digital…</li>
</ul>
<p class="nota">Cifras clave: <b>14</b> años para consentir · <b>1 mes</b> (+2) para responder · <b>72 horas</b> para notificar una brecha · <b>20 M€ o 4 %</b> de multa máxima.</p>
`,

  claves: [
    { f: 'Ley orgánica de protección de datos vigente', b: 'LO 3/2018, de 5 de diciembre (LOPDGDD)', r: 'LOPDGDD' },
    { f: 'Reglamento europeo de protección de datos', b: 'Reglamento (UE) 2016/679 (RGPD), aplicable desde el 25 de mayo de 2018', r: 'RGPD' },
    { f: 'Edad a partir de la cual un menor puede consentir el tratamiento de sus datos', b: '14 años', r: 'Art. 7 LOPDGDD' },
    { f: 'Características del consentimiento', b: 'Libre, específico, informado e inequívoco', r: 'Art. 4.11 RGPD' },
    { f: 'Principios del tratamiento', b: 'Licitud, lealtad y transparencia; limitación de la finalidad; minimización; exactitud; limitación del plazo de conservación; integridad y confidencialidad; responsabilidad proactiva', r: 'Art. 5 RGPD' },
    { f: 'Plazo para responder al ejercicio de un derecho', b: '1 mes, prorrogable 2 meses más', r: 'Art. 12.3 RGPD' },
    { f: 'Plazo para notificar una brecha de seguridad', b: '72 horas', r: 'Art. 33 RGPD' },
    { f: '¿Es obligatorio el DPD en las Administraciones Públicas?', b: 'Sí, para autoridades y organismos públicos', r: 'Art. 37 RGPD' },
    { f: 'Mandato de la Presidencia de la AEPD', b: '5 años, renovable', r: 'Art. 48.5 LOPDGDD' },
    { f: 'Multa máxima del RGPD', b: '20 millones de euros o el 4 % del volumen de negocio total anual global', r: 'Art. 83.5 RGPD' },
    { f: 'Prescripción de las infracciones muy graves de protección de datos', b: '3 años (graves 2 años, leves 1 año)', r: 'Arts. 72-74 LOPDGDD' },
    { f: 'Derecho del trabajador a no responder fuera del horario', b: 'Derecho a la desconexión digital', r: 'Art. 88 LOPDGDD' },
  ],

  preguntas: [
    { q: 'La Ley Orgánica de Protección de Datos Personales y garantía de los derechos digitales es la:', o: ['LO 15/1999', 'LO 3/2018', 'LO 3/2007', 'LO 1/1982'], c: 1, e: 'LO 3/2018, de 5 de diciembre. Derogó la LO 15/1999. La LO 3/2007 es la de igualdad, y la LO 1/1982 protege el honor, la intimidad y la propia imagen.', r: 'LOPDGDD' },
    { q: 'El Reglamento General de Protección de Datos (RGPD) es aplicable desde el:', o: ['25 de mayo de 2016', '25 de mayo de 2018', '5 de diciembre de 2018', '1 de enero de 2019'], c: 1, e: 'El Reglamento (UE) 2016/679 entró en vigor en 2016, pero es aplicable desde el 25 de mayo de 2018.', r: 'Art. 99 RGPD' },
    { q: 'Según el RGPD, es dato personal:', o: ['Solo el nombre y los apellidos', 'Toda información sobre una persona física identificada o identificable', 'Cualquier información de una empresa', 'Solo los datos de salud'], c: 1, e: 'Art. 4.1 RGPD: toda información sobre una persona física identificada o identificable («el interesado»).', r: 'Art. 4.1 RGPD' },
    { q: 'Según la LOPDGDD, el tratamiento de los datos de un menor fundado en su consentimiento solo es posible cuando sea mayor de:', o: ['12 años', '14 años', '16 años', '18 años'], c: 1, e: 'Art. 7.1 LOPDGDD: el tratamiento de los datos personales de un menor de edad únicamente podrá fundarse en su consentimiento cuando sea mayor de catorce años.', r: 'Art. 7.1 LOPDGDD' },
    { q: 'El consentimiento del interesado, según el RGPD, debe ser:', o: ['Libre, específico, informado e inequívoco', 'Expreso y por escrito siempre', 'Tácito o presunto', 'Firmado ante notario'], c: 0, e: 'Art. 4.11 RGPD: toda manifestación de voluntad libre, específica, informada e inequívoca por la que el interesado acepta, ya sea mediante una declaración o una clara acción afirmativa, el tratamiento de datos que le conciernen.', r: 'Art. 4.11 RGPD' },
    { q: 'El principio según el cual los datos serán adecuados, pertinentes y limitados a lo necesario para los fines del tratamiento es el de:', o: ['Exactitud', 'Minimización de datos', 'Limitación de la finalidad', 'Integridad y confidencialidad'], c: 1, e: 'Art. 5.1.c RGPD: minimización de datos.', r: 'Art. 5.1.c RGPD' },
    { q: 'El principio de responsabilidad proactiva implica que:', o: ['El interesado debe probar el incumplimiento', 'El responsable del tratamiento debe cumplir los principios y ser capaz de demostrarlo', 'La AEPD inspecciona de oficio todos los tratamientos', 'El encargado responde siempre en lugar del responsable'], c: 1, e: 'Art. 5.2 RGPD: el responsable del tratamiento será responsable del cumplimiento de los principios y capaz de demostrarlo.', r: 'Art. 5.2 RGPD' },
    { q: '¿Cuál de los siguientes NO es un derecho reconocido en los artículos 15 a 22 del RGPD?', o: ['Derecho de acceso', 'Derecho a la portabilidad', 'Derecho de oposición', 'Derecho a la indemnización automática'], c: 3, e: 'Los derechos son: acceso, rectificación, supresión, limitación del tratamiento, portabilidad, oposición y no ser objeto de decisiones individuales automatizadas. La indemnización se rige por el art. 82 RGPD y no es automática.', r: 'Arts. 15-22 RGPD' },
    { q: 'El llamado «derecho al olvido» se corresponde con el derecho de:', o: ['Rectificación', 'Supresión', 'Limitación', 'Oposición'], c: 1, e: 'Art. 17 RGPD: derecho de supresión («el derecho al olvido»).', r: 'Art. 17 RGPD' },
    { q: 'El responsable del tratamiento debe responder al ejercicio de un derecho en el plazo de:', o: ['10 días', '1 mes, prorrogable otros 2 meses', '3 meses', '15 días hábiles'], c: 1, e: 'Art. 12.3 RGPD: sin dilación indebida y, en cualquier caso, en el plazo de un mes a partir de la recepción de la solicitud. Dicho plazo podrá prorrogarse otros dos meses en caso necesario, teniendo en cuenta la complejidad y el número de solicitudes.', r: 'Art. 12.3 RGPD' },
    { q: 'Una violación de la seguridad de los datos personales debe notificarse a la autoridad de control en un plazo máximo de:', o: ['24 horas', '48 horas', '72 horas', '1 semana'], c: 2, e: 'Art. 33.1 RGPD: el responsable la notificará sin dilación indebida y, de ser posible, a más tardar 72 horas después de que haya tenido constancia de ella.', r: 'Art. 33.1 RGPD' },
    { q: 'La designación de un Delegado de Protección de Datos es obligatoria cuando:', o: ['El tratamiento lo lleve a cabo una autoridad u organismo público', 'La empresa tenga más de 10 trabajadores', 'Lo solicite un interesado', 'Nunca es obligatoria'], c: 0, e: 'Art. 37.1.a RGPD: cuando el tratamiento lo lleve a cabo una autoridad u organismo público, excepto los tribunales que actúen en ejercicio de su función judicial.', r: 'Art. 37.1 RGPD' },
    { q: 'La Agencia Española de Protección de Datos es:', o: ['Un órgano del Ministerio de Justicia', 'Una autoridad administrativa independiente', 'Un organismo autónomo dependiente del Ministerio del Interior', 'Una sección del Consejo General del Poder Judicial'], c: 1, e: 'Art. 44.1 LOPDGDD: la AEPD es una autoridad administrativa independiente de ámbito estatal, con personalidad jurídica y plena capacidad pública y privada.', r: 'Art. 44.1 LOPDGDD' },
    { q: 'El mandato de la Presidencia de la AEPD tiene una duración de:', o: ['4 años, no renovable', '5 años, renovable por otro período de igual duración', '6 años', '9 años'], c: 1, e: 'Art. 48.5 LOPDGDD: el mandato de la Presidencia y del Adjunto tiene una duración de cinco años y puede ser renovado para otro período de igual duración.', r: 'Art. 48.5 LOPDGDD' },
    { q: 'Las infracciones muy graves en materia de protección de datos prescriben a los:', o: ['6 meses', '1 año', '2 años', '3 años'], c: 3, e: 'Art. 72 LOPDGDD: las infracciones muy graves prescriben a los tres años; las graves (art. 73), a los dos años; y las leves (art. 74), al año.', r: 'Art. 72 LOPDGDD' },
    { q: 'Son categorías especiales de datos según el artículo 9 del RGPD:', o: ['El nombre y el domicilio', 'Los datos relativos a la salud y la afiliación sindical', 'El número de cuenta bancaria', 'El correo electrónico profesional'], c: 1, e: 'Art. 9.1 RGPD: datos que revelen el origen étnico o racial, opiniones políticas, convicciones religiosas o filosóficas, afiliación sindical, datos genéticos, biométricos, de salud o relativos a la vida u orientación sexual.', r: 'Art. 9.1 RGPD' },
    { q: 'El derecho de los trabajadores a no ser contactados fuera de su tiempo de trabajo se denomina:', o: ['Derecho al olvido', 'Derecho a la desconexión digital', 'Derecho a la portabilidad', 'Derecho de oposición'], c: 1, e: 'Art. 88 LOPDGDD: los trabajadores y empleados públicos tendrán derecho a la desconexión digital a fin de garantizar, fuera del tiempo de trabajo, el respeto de su tiempo de descanso, permisos y vacaciones.', r: 'Art. 88 LOPDGDD' },
    { q: 'La persona u organismo que determina los fines y medios del tratamiento es:', o: ['El encargado del tratamiento', 'El responsable del tratamiento', 'El delegado de protección de datos', 'El interesado'], c: 1, e: 'Art. 4.7 RGPD: responsable del tratamiento es quien, solo o junto con otros, determine los fines y medios del tratamiento. El encargado trata datos por cuenta del responsable (art. 4.8).', r: 'Art. 4.7 RGPD' },
  ],
};
