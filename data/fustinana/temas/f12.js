// Tema 12. El Padrón municipal: arts. 15-17 de la Ley 7/1985 (LRBRL) y título II del Reglamento de Población
// y Demarcación Territorial (RD 1690/1986, RPDT), en su redacción vigente a 19/11/2026.

export default {
  esquema: `
<h3>Concepto y obligación de empadronarse</h3>
<ul>
  <li><b>Padrón</b>: registro administrativo donde constan los vecinos de un municipio. Sus datos <b>prueban la residencia y el domicilio habitual</b>, y sus certificaciones son <b>documento público y fehaciente</b> a todos los efectos administrativos (art. 16 LRBRL y art. 53 RPDT).</li>
  <li><b>Toda persona</b> que viva en España debe inscribirse en el municipio donde resida habitualmente. Si vive en varios, en el que habite <b>más tiempo al año</b> (art. 15 LRBRL).</li>
  <li>Los inscritos son los <b>vecinos</b>. Se adquiere la vecindad <b>en el momento de la inscripción</b>. Solo se puede ser vecino de <b>un</b> municipio. El conjunto de vecinos es la <b>población</b> del municipio.</li>
  <li><b>Menores no emancipados</b>: la vecindad de los padres que tengan su guarda y custodia, salvo autorización escrita para residir en otro sitio (art. 54 RPDT).</li>
  <li><b>Personas sin domicilio</b>: se pueden empadronar después de comunicarlo a los <b>servicios sociales</b>.</li>
  <li><b>Extranjeros no comunitarios sin residencia de larga duración</b>: deben renovar la inscripción cada <b>2 años</b>; si no lo hacen, caduca <b>sin necesidad de audiencia</b>. La inscripción no prueba la residencia legal en España.</li>
</ul>

<h3>Derechos y deberes del vecino (art. 56 RPDT)</h3>
<p>Ser elector y elegible; participar en la gestión municipal; usar los servicios públicos y los aprovechamientos comunales; contribuir con las prestaciones legales; ser informado, previa petición razonada; pedir consultas populares; solicitar y exigir los servicios obligatorios.</p>

<h3>Datos obligatorios (art. 16.2 LRBRL y art. 57 RPDT)</h3>
<ul>
  <li><b>Nombre y apellidos</b>, <b>sexo</b>, <b>domicilio habitual</b> (con referencia catastral o código equivalente), <b>nacionalidad</b>, <b>lugar y fecha de nacimiento</b>, <b>DNI</b> (o el documento de los extranjeros), <b>certificado o título escolar</b> más alto y los datos necesarios para el <b>censo electoral</b>.</li>
  <li>Otros datos, como el teléfono, son <b>voluntarios</b>, y el formulario debe indicarlo claramente.</li>
  <li><b>Cesión</b>: los datos se ceden a otras Administraciones sin consentimiento solo si los necesitan para sus competencias y la residencia o el domicilio son relevantes. También para estadísticas sujetas al secreto estadístico.</li>
</ul>

<h3>Gestión</h3>
<ul>
  <li>Forma, actualiza, revisa y custodia el padrón el <b>Ayuntamiento</b> (art. 17 LRBRL), por <b>medios electrónicos</b> e interconectado con el <b>INE</b>. Si un municipio no puede hacerlo, asume la gestión informatizada la Diputación o el ente equivalente.</li>
  <li><b>Hoja padronal</b>: la firman todos los vecinos inscritos en ella, o su representante. El Ayuntamiento puede comprobar los datos pidiendo el DNI, el libro de familia, el título que legitime ocupar la vivienda, etc. (art. 59).</li>
  <li><b>Certificaciones</b>: las expide el <b>Secretario</b> (o quien lo sustituya). <b>Volantes</b>: documentos <b>meramente informativos</b>, sin las formalidades de la certificación (art. 61).</li>
  <li>Cada vecino debe poder conocer sus datos padronales al menos <b>una vez cada 5 años</b> (art. 69).</li>
</ul>

<h3>Altas, bajas y cambios</h3>
<ul>
  <li>Los vecinos deben comunicar las variaciones de sus datos obligatorios; las de los menores, sus padres o tutores (art. 68).</li>
  <li><b>Cambio de municipio</b> (art. 70): se pide el <b>alta en el municipio de destino</b>, que la comunica al INE, y este al de origen, que da de <b>baja sin más trámite</b>.</li>
  <li><b>Duplicidades</b> (art. 71): se da de baja la inscripción errónea o, en su defecto, la más antigua.</li>
  <li><b>Baja de oficio</b> por inscripción indebida (art. 72), con audiencia. Si el interesado no está conforme, hace falta informe favorable del <b>Consejo de Empadronamiento</b>.</li>
  <li><b>Alta de oficio</b> (art. 73), con expediente y audiencia. Si el interesado no la acepta, también hace falta informe favorable del Consejo.</li>
  <li><b>Cambio de domicilio de oficio</b> dentro del municipio (art. 73 bis), con audiencia y <b>sin</b> informe del Consejo.</li>
</ul>

<h3>Revisión y coordinación</h3>
<ul>
  <li>Revisión anual del padrón con referencia al <b>1 de enero</b>; la cifra de población se remite al <b>INE</b> (art. 81).</li>
  <li>Las <b>discrepancias</b> entre administraciones las resuelve la <b>Presidencia del INE</b>, a propuesta del Consejo de Empadronamiento.</li>
  <li><b>Consejo de Empadronamiento</b>: órgano colegiado de colaboración entre el Estado y los entes locales, con Secciones Provinciales (art. 84).</li>
  <li>Si un Ayuntamiento no mantiene el padrón actualizado, el INE, previo informe del Consejo, puede recurrir a la <b>ejecución sustitutoria</b> (art. 62).</li>
  <li><b>Sanciones</b> (art. 107): negarse a rellenar la hoja, no firmarla, omisiones o falsedades. Las impone el <b>Alcalde</b>.</li>
</ul>
`,
  claves: [
    { f: 'Valor de los datos del padrón y de sus certificaciones', b: 'Prueban la residencia y el domicilio habitual; las certificaciones son documento público y fehaciente', r: 'Art. 16.1 LRBRL' },
    { f: 'Persona que vive en varios municipios: ¿dónde se empadrona?', b: 'Solo en el que habite durante más tiempo al año', r: 'Art. 15 LRBRL' },
    { f: 'Cuándo se adquiere la condición de vecino', b: 'En el mismo momento de la inscripción en el padrón', r: 'Art. 15 LRBRL' },
    { f: 'Renovación de la inscripción de los extranjeros no comunitarios sin residencia de larga duración', b: 'Cada 2 años; si no se renueva, caduca sin necesidad de audiencia', r: 'Art. 16.1 LRBRL y art. 54 bis RPDT' },
    { f: 'Datos obligatorios del padrón', b: 'Nombre y apellidos, sexo, domicilio, nacionalidad, lugar y fecha de nacimiento, DNI o documento de extranjero, titulación escolar y datos para el censo electoral', r: 'Art. 16.2 LRBRL' },
    { f: 'Quién forma, mantiene, revisa y custodia el padrón', b: 'El Ayuntamiento', r: 'Art. 17.1 LRBRL' },
    { f: 'Quién expide las certificaciones del padrón y qué es un volante', b: 'El Secretario; el volante es un documento meramente informativo, sin las formalidades de la certificación', r: 'Art. 61 RPDT' },
    { f: 'Cambio de residencia a otro municipio', b: 'Se pide el alta en el de destino; el INE lo comunica al de origen, que da de baja sin más trámite', r: 'Art. 70 RPDT' },
    { f: 'Alta o baja de oficio sin conformidad del interesado', b: 'Requiere informe favorable del Consejo de Empadronamiento (no así el cambio de domicilio de oficio)', r: 'Arts. 72, 73 y 73 bis RPDT' },
    { f: 'Fecha de referencia de la revisión anual del padrón', b: 'El 1 de enero de cada año', r: 'Art. 81 RPDT' },
    { f: 'Quién resuelve las discrepancias sobre empadronamiento entre administraciones', b: 'La Presidencia del INE, a propuesta del Consejo de Empadronamiento', r: 'Art. 17.3 LRBRL y art. 74 RPDT' },
    { f: 'Cada cuánto debe poder conocer el vecino sus datos padronales', b: 'Al menos una vez cada 5 años', r: 'Art. 69.3 RPDT' },
  ],
  preguntas: [
    { q: 'Según la Ley 7/1985, quien viva en varios municipios deberá inscribirse:', o: ['En todos ellos', 'Únicamente en el que habite durante más tiempo al año', 'En el que elija libremente', 'En el de nacimiento'], c: 1, e: 'Art. 15 LRBRL y art. 54.1 RPDT.', r: 'Art. 15 LRBRL' },
    { q: 'La condición de vecino se adquiere:', o: ['Al año de residir en el municipio', 'En el mismo momento de la inscripción en el padrón', 'Al obtener el certificado de empadronamiento', 'Al pagar la Contribución Territorial'], c: 1, e: 'Art. 15 LRBRL.', r: 'Art. 15 LRBRL' },
    { q: 'El conjunto de personas inscritas en el padrón municipal constituye:', o: ['El censo electoral', 'La población del municipio', 'El término municipal', 'La organización municipal'], c: 1, e: 'Art. 15 LRBRL y art. 55.3 RPDT.', r: 'Art. 15 LRBRL' },
    { q: 'Las certificaciones de los datos del padrón municipal tienen carácter de:', o: ['Documento privado', 'Documento público y fehaciente para todos los efectos administrativos', 'Simple información sin valor probatorio', 'Prueba de la nacionalidad'], c: 1, e: 'Art. 16.1 LRBRL y art. 53.1 RPDT.', r: 'Art. 16 LRBRL' },
    { q: 'La inscripción padronal de los extranjeros no comunitarios sin autorización de residencia de larga duración debe renovarse cada:', o: ['Año', 'Dos años', 'Cinco años', 'No necesita renovación'], c: 1, e: 'Art. 16.1 LRBRL y art. 54 bis RPDT.', r: 'Art. 16 LRBRL' },
    { q: 'Si no se renueva en plazo la inscripción que debe renovarse periódicamente, su caducidad:', o: ['Requiere audiencia previa obligatoria', 'Puede declararse sin necesidad de audiencia previa del interesado', 'Requiere informe del Consejo de Empadronamiento', 'No puede declararse'], c: 1, e: 'Art. 16.1 LRBRL y art. 54 bis.3 RPDT.', r: 'Art. 54 bis RPDT' },
    { q: 'NO es un dato obligatorio de la inscripción en el padrón municipal:', o: ['El sexo', 'La nacionalidad', 'El número de teléfono', 'El lugar y la fecha de nacimiento'], c: 2, e: 'Art. 16.2 LRBRL y art. 57 RPDT. El teléfono es un dato voluntario.', r: 'Art. 16.2 LRBRL' },
    { q: 'La formación, mantenimiento, revisión y custodia del padrón municipal corresponde:', o: ['Al Instituto Nacional de Estadística', 'Al Ayuntamiento', 'Al Gobierno de Navarra', 'A la Oficina del Censo Electoral'], c: 1, e: 'Art. 17.1 LRBRL y art. 60 RPDT.', r: 'Art. 17 LRBRL' },
    { q: 'Las discrepancias en materia de empadronamiento entre ayuntamientos las resuelve:', o: ['El Delegado del Gobierno en la comunidad autónoma', 'La Presidencia del INE, a propuesta del Consejo de Empadronamiento', 'El juzgado de lo contencioso-administrativo de la provincia', 'El Pleno del Ayuntamiento en el que viva el vecino'], c: 1, e: 'Art. 17.3 LRBRL y art. 74.2 RPDT.', r: 'Art. 17.3 LRBRL' },
    { q: 'Las personas menores de edad no emancipadas tienen:', o: ['Libertad para empadronarse en el domicilio que elijan', 'La vecindad de los padres que tengan su guarda y custodia, salvo autorización escrita', 'La vecindad del municipio en el que hayan nacido', 'La vecindad del municipio en el que esté su centro escolar'], c: 1, e: 'Art. 54.2 RPDT.', r: 'Art. 54 RPDT' },
    { q: 'La inscripción en el padrón de personas que residen en el municipio pero carecen de domicilio en él:', o: ['No es posible, porque el padrón exige un domicilio', 'Solo puede hacerse tras comunicarlo a los servicios sociales', 'Requiere una autorización judicial previa', 'Requiere un acuerdo expreso del Pleno municipal'], c: 1, e: 'Art. 54.3 RPDT.', r: 'Art. 54 RPDT' },
    { q: 'Se puede ser vecino de:', o: ['Tantos municipios como se desee', 'Un solo municipio', 'Dos municipios como máximo', 'Un municipio por comunidad autónoma'], c: 1, e: 'Art. 55.2 RPDT.', r: 'Art. 55 RPDT' },
    { q: 'La inscripción de los extranjeros en el padrón municipal:', o: ['Prueba su residencia legal en España a todos los efectos', 'No prueba su residencia legal ni les da derechos que la ley no les reconozca', 'Les permite solicitar la nacionalidad española por residencia', 'Sustituye al permiso de residencia mientras se tramita'], c: 1, e: 'Art. 56.2 RPDT.', r: 'Art. 56 RPDT' },
    { q: 'NO es un derecho del vecino según el artículo 56 del Reglamento de Población:', o: ['Ser elector y elegible conforme a la legislación electoral', 'Utilizar los servicios públicos municipales', 'Pedir consulta popular en los términos de la ley', 'Quedar exento de los tributos municipales'], c: 3, e: 'Art. 56.1 RPDT: entre sus deberes está contribuir con las prestaciones económicas legalmente previstas.', r: 'Art. 56 RPDT' },
    { q: 'Para comprobar los datos de la hoja padronal, el Ayuntamiento puede exigir:', o: ['Solo la declaración firmada del interesado, sin documentos', 'El DNI, el libro de familia o el título de ocupación de la vivienda, entre otros', 'Un certificado de antecedentes penales y de buena conducta', 'La declaración de la renta del último ejercicio'], c: 1, e: 'Art. 59.2 RPDT.', r: 'Art. 59 RPDT' },
    { q: 'Las certificaciones del padrón municipal las expide:', o: ['El Alcalde', 'La persona que ocupe la Secretaría del Ayuntamiento o quien la sustituya', 'El INE', 'Cualquier auxiliar administrativo'], c: 1, e: 'Art. 61 RPDT.', r: 'Art. 61 RPDT' },
    { q: 'Los volantes de empadronamiento son:', o: ['Documentos públicos con plena fe a todos los efectos', 'Documentos meramente informativos, sin las formalidades de la certificación', 'Lo mismo que el certificado, pero firmados por el Alcalde', 'Documentos que expide únicamente el INE a petición del vecino'], c: 1, e: 'Art. 61 RPDT.', r: 'Art. 61 RPDT' },
    { q: 'El Ayuntamiento debe notificar a los vecinos sus datos padronales de manera que todo vecino pueda conocerlos al menos:', o: ['Una vez al año', 'Una vez cada dos años', 'Una vez cada cinco años', 'Una vez cada diez años'], c: 2, e: 'Art. 69.3 RPDT.', r: 'Art. 69 RPDT' },
    { q: 'Cuando una persona cambia de municipio de residencia:', o: ['Debe pedir primero la baja en el municipio de origen y luego el alta en el nuevo', 'Pide el alta en el de destino, y el de origen la da de baja sin más trámite', 'El INE la da de alta de oficio en el nuevo municipio al detectar el cambio', 'Debe comunicarlo al Registro Civil, que avisa a los dos ayuntamientos'], c: 1, e: 'Art. 70 RPDT.', r: 'Art. 70 RPDT' },
    { q: 'Cuando se presume una inscripción duplicada, el Ayuntamiento, previa audiencia, dará de baja:', o: ['Todas las inscripciones del vecino, que deberá volver a empadronarse', 'Las que el vecino señale como erróneas o, en su defecto, las más antiguas', 'Las más recientes, conservando siempre la inscripción original', 'La que elija el INE tras comprobar los datos de ambos municipios'], c: 1, e: 'Art. 71.1 RPDT.', r: 'Art. 71 RPDT' },
    { q: 'Si el interesado no manifiesta su conformidad con la baja de oficio por inscripción indebida, esta solo puede llevarse a cabo:', o: ['Por resolución judicial', 'Con el informe favorable del Consejo de Empadronamiento', 'Con acuerdo del Pleno', 'No puede llevarse a cabo'], c: 1, e: 'Art. 72 RPDT. Lo mismo ocurre con el alta de oficio no aceptada (art. 73).', r: 'Art. 72 RPDT' },
    { q: 'El cambio de domicilio de oficio dentro del mismo municipio, si el interesado no lo acepta:', o: ['No puede realizarse sin la conformidad del interesado', 'Puede hacerse sin informe del Consejo de Empadronamiento, con audiencia', 'Requiere un informe favorable del Instituto Nacional de Estadística', 'Requiere una autorización judicial de entrada en el domicilio'], c: 1, e: 'Art. 73 bis RPDT.', r: 'Art. 73 bis RPDT' },
    { q: 'Los Ayuntamientos aprueban la revisión de sus padrones con referencia al:', o: ['1 de enero de cada año', '31 de diciembre de cada año', '1 de julio de cada año', '1 de enero de cada cinco años'], c: 0, e: 'Art. 81 RPDT. La cifra de población resultante se remite al INE.', r: 'Art. 81 RPDT' },
    { q: 'El Consejo de Empadronamiento es:', o: ['Un órgano del Ayuntamiento que aprueba las altas y bajas del padrón', 'Un órgano de colaboración entre el Estado y los entes locales sobre el padrón', 'Un servicio del Gobierno de Navarra que gestiona los padrones forales', 'Un órgano judicial especializado en conflictos de empadronamiento'], c: 1, e: 'Art. 84 RPDT.', r: 'Art. 84 RPDT' },
    { q: 'Las infracciones en materia de empadronamiento (negarse a cumplimentar la hoja, falsedades…) las sanciona:', o: ['El INE', 'La persona que ejerza la Alcaldía', 'El Delegado del Gobierno', 'El Secretario'], c: 1, e: 'Art. 107 RPDT.', r: 'Art. 107 RPDT' },
  ],
};
