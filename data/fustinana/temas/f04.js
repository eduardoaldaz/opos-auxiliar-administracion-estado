// Tema 4. Ley 7/1985, de 2 de abril, Reguladora de las Bases del Régimen Local (LRBRL): título II (el municipio),
// título V (disposiciones comunes), capítulo I del título VII (personal) y título XI (infracciones de ordenanzas).
// Vigente a 19/11/2026. El padrón (arts. 15-17) se estudia en el tema 12.

export default {
  esquema: `
<h3>Título II: el municipio</h3>
<ul>
  <li>Es la <b>entidad local básica</b> de la organización territorial del Estado, con personalidad jurídica y plena capacidad (art. 11). <b>Elementos</b>: territorio, población y organización.</li>
  <li><b>Término municipal</b> (art. 12): el territorio donde el Ayuntamiento ejerce sus competencias. Cada municipio pertenece a <b>una sola provincia</b>.</li>
  <li><b>Crear, suprimir o alterar municipios</b> (art. 13): lo regula la ley autonómica; nunca puede cambiar los límites provinciales. Un municipio nuevo necesita núcleos diferenciados de al menos <b>4.000 habitantes</b> y ser financieramente sostenible.</li>
  <li><b>Gobierno municipal</b> (art. 19): el <b>Ayuntamiento</b>, formado por el Alcalde y los Concejales (salvo en Concejo Abierto). Los concejales se eligen por sufragio universal, igual, libre, directo y secreto; el Alcalde, por los concejales o por los vecinos.</li>
  <li><b>Órganos</b> (art. 20): en todos los ayuntamientos hay <b>Alcalde, Tenientes de Alcalde y Pleno</b>. La <b>Junta de Gobierno Local</b> es obligatoria en los de más de 5.000 habitantes, o en los menores si lo decide el reglamento orgánico o el Pleno.</li>
  <li><b>Alcalde</b> (art. 21): dirige el gobierno y la administración, representa al Ayuntamiento, convoca y preside el Pleno (con <b>voto de calidad</b>), dicta <b>bandos</b>, dirige la Policía Local, es jefe superior del personal…</li>
  <li><b>Pleno</b> (art. 22): todos los concejales, presidido por el Alcalde. Le corresponde el control de los órganos de gobierno, ordenanzas y reglamento orgánico, presupuestos, planeamiento general, formas de gestión de los servicios, etc.</li>
  <li><b>Junta de Gobierno Local</b> (art. 23): el Alcalde y concejales en número no superior a <b>un tercio</b> del número legal, nombrados libremente por él. <b>Tenientes de Alcalde</b>: sustituyen al Alcalde por orden de nombramiento.</li>
  <li><b>Competencias</b> (arts. 25-27): propias (art. 25), servicios mínimos obligatorios según población (art. 26) y delegadas (art. 27).</li>
  <li><b>Concejo Abierto</b> (art. 29): Alcalde y <b>asamblea vecinal</b> formada por todos los electores. En municipios de menos de 100 residentes, el Alcalde puede convocar a los vecinos para decisiones de especial trascendencia.</li>
</ul>

<h3>Título V: disposiciones comunes</h3>
<h4>Funcionamiento del Pleno (art. 46)</h4>
<ul>
  <li>Sesión <b>ordinaria</b>: cada mes en municipios de más de 20.000 habitantes; cada dos meses entre 5.001 y 20.000; cada <b>tres meses hasta 5.000</b> (como Fustiñana).</li>
  <li><b>Extraordinaria</b>: cuando la decide el Presidente o la pide <b>una cuarta parte</b> del número legal de miembros (como máximo, tres al año por concejal). Debe celebrarse en <b>15 días hábiles</b>; si no se convoca, queda convocada automáticamente para el décimo día hábil siguiente, a las 12:00.</li>
  <li><b>Convocatoria</b>: con al menos <b>2 días hábiles</b> de antelación, salvo las urgentes, que el Pleno debe ratificar.</li>
  <li><b>Quórum</b>: <b>un tercio</b> del número legal, nunca menos de 3, durante toda la sesión. Siempre deben estar el Presidente y el Secretario (o sus sustitutos).</li>
</ul>

<h4>Acuerdos (art. 47)</h4>
<ul>
  <li>Regla general: <b>mayoría simple</b> de los presentes (más votos a favor que en contra).</li>
  <li>Requieren <b>mayoría absoluta</b> del número legal, entre otros: alterar el término municipal; cambiar el nombre o la capitalidad; bandera o escudo; reglamento orgánico; mancomunidades; ceder bienes comunales; concesiones de más de 5 años que superen el 20 % de los recursos ordinarios; operaciones de crédito por encima del 10 %…</li>
</ul>

<h4>Ordenanzas (art. 49)</h4>
<ol>
  <li>Aprobación <b>inicial</b> por el Pleno.</li>
  <li><b>Información pública</b> y audiencia durante al menos <b>30 días</b>.</li>
  <li>Se resuelven las reclamaciones y el Pleno da la aprobación <b>definitiva</b>. Si no hay reclamaciones, el acuerdo inicial pasa a ser definitivo automáticamente.</li>
</ol>

<h4>Régimen de actos y control</h4>
<ul>
  <li>Los actos locales son <b>inmediatamente ejecutivos</b> (art. 51).</li>
  <li><b>Ponen fin a la vía administrativa</b> (art. 52) las resoluciones del <b>Pleno, el Alcalde y la Junta de Gobierno</b>. Contra ellas cabe recurso de reposición potestativo o contencioso-administrativo.</li>
  <li><b>Responsabilidad directa</b> de la entidad local por los daños de sus servicios (art. 54).</li>
  <li>Si el Estado o la comunidad autónoma consideran que un acuerdo local es ilegal, pueden <b>requerir su anulación</b> (en 15 días hábiles desde que lo reciben, dando un mes para anularlo) o <b>impugnarlo directamente</b> ante el contencioso (art. 65).</li>
  <li>Si un acto <b>atenta gravemente contra el interés general de España</b>, el <b>Delegado del Gobierno</b> puede suspenderlo, previo requerimiento, y debe impugnarlo en 10 días (art. 67).</li>
  <li><b>Sesiones del Pleno</b>: <b>públicas</b>, aunque pueden ser secretos el debate y la votación que afecten al honor y la intimidad (art. 18.1 CE), si así se acuerda por mayoría absoluta. Las de la <b>Junta de Gobierno no son públicas</b> (art. 70).</li>
  <li>Las <b>ordenanzas</b> se publican en el boletín oficial (en Navarra, el BON) y no entran en vigor hasta su publicación completa.</li>
  <li><b>Iniciativa popular</b> (art. 70 bis), con firmas de: el 20 % de los vecinos hasta 5.000 habitantes; el 15 % entre 5.001 y 20.000; el 10 % a partir de 20.001.</li>
</ul>

<h3>Título VII, capítulo I: personal</h3>
<ul>
  <li><b>Tipos</b> (art. 89): funcionarios de carrera, personal laboral y <b>personal eventual</b> (confianza o asesoramiento especial).</li>
  <li><b>Plantilla</b> (art. 90): se aprueba <b>cada año con el Presupuesto</b> e incluye todos los puestos. Además, hay una relación de puestos de trabajo y un registro de personal.</li>
  <li><b>Oferta de empleo</b> pública (art. 91). La selección se hace por <b>concurso, oposición o concurso-oposición libre</b>, con igualdad, mérito, capacidad y publicidad.</li>
</ul>

<h3>Título XI: infracciones de las ordenanzas</h3>
<ul>
  <li>A falta de normativa sectorial, las entidades locales pueden tipificar infracciones y sanciones en sus ordenanzas sobre convivencia y uso de servicios y espacios públicos (art. 139).</li>
  <li><b>Muy graves</b> (art. 140): perturbar gravemente la convivencia, impedir el uso de un servicio o espacio público, o deteriorarlo de forma grave. Las <b>graves y leves</b> se gradúan según la intensidad de la perturbación o del daño.</li>
  <li><b>Multas máximas</b> (art. 141), salvo que la ley diga otra cosa: muy graves <b>3.000 €</b>, graves <b>1.500 €</b> y leves <b>750 €</b>.</li>
</ul>
`,
  claves: [
    { f: 'Término municipal', b: 'El territorio en que el Ayuntamiento ejerce sus competencias; cada municipio pertenece a una sola provincia', r: 'Art. 12 LRBRL' },
    { f: 'Funciones del Alcalde (algunas)', b: 'Dirigir el gobierno y la administración, representar al Ayuntamiento, convocar y presidir el Pleno con voto de calidad, dictar bandos', r: 'Art. 21 LRBRL' },
    { f: 'Composición de la Junta de Gobierno Local', b: 'El Alcalde y concejales en número no superior a un tercio del número legal, nombrados y separados libremente por él', r: 'Art. 23 LRBRL' },
    { f: 'Periodicidad de los plenos ordinarios', b: 'Mensual (más de 20.000 hab.), bimestral (5.001-20.000), trimestral (hasta 5.000)', r: 'Art. 46.2.a LRBRL' },
    { f: 'Pleno extraordinario a petición de concejales', b: 'Lo pide una cuarta parte del número legal (máximo 3 al año por concejal); debe celebrarse en 15 días hábiles', r: 'Art. 46.2.a LRBRL' },
    { f: 'Antelación de la convocatoria y quórum del Pleno', b: '2 días hábiles; quórum de un tercio del número legal (nunca menos de 3), con el Presidente y el Secretario', r: 'Art. 46.2.b-c LRBRL' },
    { f: 'Mayoría simple', b: 'Más votos afirmativos que negativos entre los miembros presentes (regla general)', r: 'Art. 47.1 LRBRL' },
    { f: 'Procedimiento de aprobación de las ordenanzas', b: 'Aprobación inicial por el Pleno; información pública de 30 días como mínimo; aprobación definitiva (automática si no hay reclamaciones)', r: 'Art. 49 LRBRL' },
    { f: 'Órganos cuyas resoluciones ponen fin a la vía administrativa', b: 'Pleno, Alcalde y Junta de Gobierno', r: 'Art. 52.2 LRBRL' },
    { f: 'Publicidad de las sesiones', b: 'Las del Pleno son públicas (salvo asuntos del art. 18.1 CE, por mayoría absoluta); las de la Junta de Gobierno no lo son', r: 'Art. 70.1 LRBRL' },
    { f: 'Firmas necesarias para la iniciativa popular local', b: '20 % hasta 5.000 hab.; 15 % de 5.001 a 20.000; 10 % desde 20.001', r: 'Art. 70 bis LRBRL' },
    { f: 'Tipos de personal de las entidades locales', b: 'Funcionarios de carrera, personal laboral y personal eventual', r: 'Art. 89 LRBRL' },
    { f: 'Multas máximas por infracción de ordenanzas', b: 'Muy graves 3.000 €, graves 1.500 €, leves 750 €', r: 'Art. 141 LRBRL' },
  ],
  preguntas: [
    { q: 'El término municipal es:', o: ['El conjunto de vecinos del municipio', 'El territorio en que el ayuntamiento ejerce sus competencias', 'El casco urbano', 'La capitalidad del municipio'], c: 1, e: 'Art. 12.1 LRBRL.', r: 'Art. 12 LRBRL' },
    { q: 'La alteración de términos municipales:', o: ['Puede suponer la modificación de los límites provinciales', 'En ningún caso puede suponer la modificación de los límites provinciales', 'Corresponde al Estado', 'No requiere audiencia de los municipios'], c: 1, e: 'Art. 13.1 LRBRL.', r: 'Art. 13 LRBRL' },
    { q: 'La creación de nuevos municipios solo puede realizarse sobre la base de núcleos de población territorialmente diferenciados de al menos:', o: ['1.000 habitantes', '2.500 habitantes', '4.000 habitantes', '5.000 habitantes'], c: 2, e: 'Art. 13.2 LRBRL. Además, deben ser financieramente sostenibles.', r: 'Art. 13.2 LRBRL' },
    { q: 'Según la Ley 7/1985, los Concejales son elegidos mediante sufragio:', o: ['Universal, igual, libre, directo y secreto', 'Indirecto por los vecinos', 'Corporativo', 'Censitario'], c: 0, e: 'Art. 19.2 LRBRL. El Alcalde es elegido por los concejales o por los vecinos.', r: 'Art. 19 LRBRL' },
    { q: 'Decidir los empates con voto de calidad en el Pleno corresponde a:', o: ['El Secretario', 'El Alcalde', 'El concejal de mayor edad', 'El Teniente de Alcalde'], c: 1, e: 'Art. 21.1.c LRBRL.', r: 'Art. 21 LRBRL' },
    { q: 'Dictar bandos es una atribución de:', o: ['El Pleno', 'La Junta de Gobierno Local', 'El Alcalde', 'El Secretario'], c: 2, e: 'Art. 21.1.e LRBRL.', r: 'Art. 21 LRBRL' },
    { q: 'La aprobación del reglamento orgánico y de las ordenanzas corresponde a:', o: ['El Alcalde', 'El Pleno', 'La Junta de Gobierno Local', 'El Gobierno de Navarra'], c: 1, e: 'Art. 22.2.d LRBRL.', r: 'Art. 22 LRBRL' },
    { q: 'La Junta de Gobierno Local se integra por el Alcalde y un número de Concejales no superior a:', o: ['La mitad del número legal', 'El tercio del número legal', 'El cuarto del número legal', 'Cinco'], c: 1, e: 'Art. 23.1 LRBRL. Los nombra y separa libremente el Alcalde, dando cuenta al Pleno.', r: 'Art. 23 LRBRL' },
    { q: 'Los Tenientes de Alcalde sustituyen al Alcalde en caso de vacante, ausencia o enfermedad:', o: ['Por orden de edad', 'Por el orden de su nombramiento', 'Por sorteo', 'Por decisión del Pleno en cada caso'], c: 1, e: 'Art. 23.3 LRBRL.', r: 'Art. 23 LRBRL' },
    { q: 'En el régimen de Concejo Abierto, el gobierno y la administración municipales corresponden a:', o: ['El Pleno y la Junta de Gobierno Local, como en el régimen común', 'Un Alcalde y una asamblea vecinal formada por todos los electores', 'Una comisión gestora nombrada por la comunidad autónoma', 'El Concejo, presidido por el Secretario del Ayuntamiento'], c: 1, e: 'Art. 29.3 LRBRL.', r: 'Art. 29 LRBRL' },
    { q: 'En un municipio de hasta 5.000 habitantes, el Pleno celebra sesión ordinaria como mínimo:', o: ['Cada mes', 'Cada dos meses', 'Cada tres meses', 'Cada seis meses'], c: 2, e: 'Art. 46.2.a LRBRL.', r: 'Art. 46 LRBRL' },
    { q: 'El Pleno celebra sesión extraordinaria cuando lo solicite, al menos:', o: ['Un tercio del número legal de miembros', 'La cuarta parte del número legal de miembros', 'La mitad de los concejales presentes', 'Tres concejales'], c: 1, e: 'Art. 46.2.a LRBRL. Ningún concejal puede solicitar más de tres al año.', r: 'Art. 46 LRBRL' },
    { q: 'La celebración del Pleno extraordinario solicitado por los concejales no puede demorarse más de:', o: ['Diez días hábiles', 'Quince días hábiles desde la solicitud', 'Un mes', 'Dos meses'], c: 1, e: 'Art. 46.2.a LRBRL.', r: 'Art. 46 LRBRL' },
    { q: 'Las sesiones plenarias, salvo las extraordinarias urgentes, han de convocarse con una antelación mínima de:', o: ['Veinticuatro horas', 'Dos días hábiles', 'Cinco días hábiles', 'Diez días naturales'], c: 1, e: 'Art. 46.2.b LRBRL.', r: 'Art. 46 LRBRL' },
    { q: 'El Pleno se constituye válidamente con la asistencia de:', o: ['La mayoría absoluta de sus miembros', 'Un tercio del número legal de miembros, que nunca podrá ser inferior a tres', 'La mitad más uno', 'Cualquier número si asiste el Alcalde'], c: 1, e: 'Art. 46.2.c LRBRL. Se requiere en todo caso la asistencia del Presidente y del Secretario.', r: 'Art. 46 LRBRL' },
    { q: 'Como regla general, los acuerdos de las corporaciones locales se adoptan por:', o: ['Mayoría absoluta', 'Mayoría simple de los miembros presentes', 'Mayoría de dos tercios', 'Unanimidad'], c: 1, e: 'Art. 47.1 LRBRL: hay mayoría simple cuando los votos afirmativos son más que los negativos.', r: 'Art. 47 LRBRL' },
    { q: 'Requiere mayoría absoluta del número legal de miembros de la corporación:', o: ['La aprobación de una moción ordinaria', 'La adopción o modificación de la bandera, enseña o escudo', 'La aprobación del acta de la sesión anterior', 'Una felicitación institucional'], c: 1, e: 'Art. 47.2.e LRBRL.', r: 'Art. 47 LRBRL' },
    { q: 'En la aprobación de las ordenanzas locales, el plazo mínimo de información pública y audiencia es de:', o: ['Quince días', 'Veinte días', 'Treinta días', 'Dos meses'], c: 2, e: 'Art. 49.b LRBRL.', r: 'Art. 49 LRBRL' },
    { q: 'Si durante la información pública de una ordenanza no se presenta ninguna reclamación:', o: ['Debe repetirse el trámite de información pública por otros treinta días', 'El acuerdo hasta entonces provisional se entiende definitivamente adoptado', 'La aprobación definitiva corresponde al Alcalde mediante resolución', 'El expediente caduca y debe iniciarse de nuevo la tramitación'], c: 1, e: 'Art. 49 LRBRL.', r: 'Art. 49 LRBRL' },
    { q: 'Los actos de las entidades locales son:', o: ['Ejecutivos tras su publicación en el boletín oficial de la provincia', 'Inmediatamente ejecutivos, salvo disposición legal en contra o suspensión', 'Ejecutivos a los dos meses, si no han sido recurridos en ese plazo', 'No ejecutivos hasta que sean firmes en vía administrativa y judicial'], c: 1, e: 'Art. 51 LRBRL.', r: 'Art. 51 LRBRL' },
    { q: 'Ponen fin a la vía administrativa las resoluciones de:', o: ['Solo el Pleno', 'El Pleno, los Alcaldes y las Juntas de Gobierno', 'Cualquier concejal', 'Solo el Alcalde'], c: 1, e: 'Art. 52.2.a LRBRL.', r: 'Art. 52 LRBRL' },
    { q: 'Cuando el Estado o la comunidad autónoma consideren que un acuerdo local infringe el ordenamiento jurídico, el requerimiento de anulación debe formularse en el plazo de:', o: ['Diez días hábiles desde la adopción del acuerdo', 'Quince días hábiles desde que reciben la comunicación del acuerdo', 'Un mes desde la publicación del acuerdo', 'Dos meses desde la notificación del acuerdo'], c: 1, e: 'Art. 65.2 LRBRL. El requerimiento da a la entidad local un plazo máximo de un mes para anular el acto.', r: 'Art. 65 LRBRL' },
    { q: 'Si una entidad local adopta acuerdos que atentan gravemente al interés general de España, puede suspenderlos, previo requerimiento:', o: ['El Presidente del Gobierno de Navarra', 'El Delegado del Gobierno', 'El Tribunal Constitucional', 'El Defensor del Pueblo'], c: 1, e: 'Art. 67 LRBRL. Después debe impugnarlos en diez días ante la jurisdicción contencioso-administrativa.', r: 'Art. 67 LRBRL' },
    { q: 'Las sesiones de la Junta de Gobierno Local:', o: ['Son siempre públicas', 'No son públicas', 'Son públicas si lo pide un vecino', 'Se retransmiten obligatoriamente'], c: 1, e: 'Art. 70.1 LRBRL. Las del Pleno sí son públicas.', r: 'Art. 70 LRBRL' },
    { q: 'En un municipio de hasta 5.000 habitantes, una iniciativa popular debe ir suscrita al menos por el siguiente porcentaje de vecinos:', o: ['El 10 %', 'El 15 %', 'El 20 %', 'El 25 %'], c: 2, e: 'Art. 70 bis.2 LRBRL.', r: 'Art. 70 bis LRBRL' },
    { q: 'El personal al servicio de las entidades locales está integrado por:', o: ['Solo funcionarios de carrera', 'Funcionarios de carrera, personal laboral y personal eventual', 'Funcionarios y voluntarios', 'Funcionarios interinos y personal directivo'], c: 1, e: 'Art. 89 LRBRL.', r: 'Art. 89 LRBRL' },
    { q: 'La plantilla de personal de la corporación local se aprueba:', o: ['Cada cuatro años por el Alcalde', 'Anualmente, a través del Presupuesto', 'Por el Gobierno de Navarra', 'Solo cuando hay vacantes'], c: 1, e: 'Art. 90.1 LRBRL.', r: 'Art. 90 LRBRL' },
    { q: 'La selección del personal de las entidades locales, funcionario o laboral, se realiza por:', o: ['Libre designación entre quienes cumplan los requisitos', 'Concurso, oposición o concurso-oposición libre, según la oferta de empleo', 'Entrevista personal ante una comisión del Pleno', 'Bolsa de trabajo gestionada por el servicio público de empleo'], c: 1, e: 'Art. 91.2 LRBRL.', r: 'Art. 91 LRBRL' },
    { q: 'Salvo previsión legal distinta, las multas por infracciones graves de las ordenanzas locales no pueden superar:', o: ['750 euros', '1.500 euros', '3.000 euros', '6.000 euros'], c: 1, e: 'Art. 141 LRBRL: muy graves hasta 3.000 €, graves hasta 1.500 € y leves hasta 750 €.', r: 'Art. 141 LRBRL' },
    { q: 'Según el artículo 140 de la Ley 7/1985, es infracción muy grave de las ordenanzas:', o: ['Cualquier incumplimiento de la ordenanza', 'El impedimento del uso de un servicio público por otras personas con derecho a utilizarlo', 'No recoger los excrementos de un perro en un caso aislado', 'Aparcar en doble fila'], c: 1, e: 'Art. 140.1.b LRBRL.', r: 'Art. 140 LRBRL' },
  ],
  reutiliza: ['t9-p10', 't9-p11', 't9-p12', 't9-p14', 't9-p15', 't9-p16'],
  reutilizaClaves: ['t9-k7', 't9-k8', 't9-k9', 't9-k11'],
};
