// Tema 13. Ley Foral 17/2020, de 16 de diciembre, reguladora de las actividades con incidencia ambiental (LFAIA):
// capítulo V del título I (licencia de actividad clasificada) y título III (disciplina). Vigente a 19/11/2026.

export default {
  esquema: `
<h3>Licencia de actividad clasificada (arts. 38-52)</h3>
<ul>
  <li><b>Qué requiere licencia</b>: implantar, hacer funcionar o modificar instalaciones, públicas o privadas, del <b>Anejo 3</b> de la ley (talleres, granjas, bares, industrias…). Es <b>previa</b> a construir, montar o trasladar la instalación.</li>
  <li><b>La concede</b> la entidad local que sea competente para las licencias según la legislación local (art. 38.4). En municipios compuestos, se traslada a los <b>concejos</b> en 5 días.</li>
  <li><b>Finalidad</b>: prevenir y controlar las actividades y coordinar a todas las unidades que intervienen, para reducir cargas a los particulares.</li>
</ul>

<h4>Tramitación (art. 41)</h4>
<ol>
  <li>Solicitud ante la entidad local donde esté la actividad.</li>
  <li><b>Información pública</b> y <b>notificación a los colindantes</b>.</li>
  <li>Informe de Salud o Protección Civil del Gobierno de Navarra si la actividad afecta a la salud o la seguridad: es <b>vinculante</b>.</li>
  <li>Otros informes y remisión a quien deba dar autorizaciones sustantivas (por ejemplo, ganadería).</li>
  <li>Propuesta de resolución y <b>audiencia al promotor</b>.</li>
  <li><b>Resolución motivada</b>.</li>
</ol>

<h4>Resolución y puesta en marcha</h4>
<ul>
  <li><b>Plazo</b>: 4 meses desde la solicitud completa. <b>Silencio negativo</b>: si no se resuelve, se entiende desestimada (art. 42).</li>
  <li>Se notifica a los interesados y a quienes alegaron, y se <b>publica en el BON</b>.</li>
  <li><b>Contenido</b> (art. 43): valores límite de emisión (aire, agua, suelo, ruido), gestión de residuos, medidas correctoras y, si procede, fianza o seguro.</li>
  <li><b>Inicio</b> (art. 44): la actividad debe empezar en <b>2 años</b> como máximo, presentando una <b>declaración responsable</b> de que se cumplen las condiciones. Si no se presenta en plazo, la licencia <b>caduca</b> (art. 45).</li>
  <li><b>Obligaciones del titular</b> (art. 40): cumplir las condiciones, comunicar a la entidad local cualquier modificación y la <b>transmisión</b>, avisar de inmediato de los accidentes ambientales y colaborar con la inspección.</li>
  <li><b>Eficacia</b> (art. 51): se otorga salvo el derecho de propiedad y sin perjuicio de terceros. Es <b>transmisible</b> (comunicándolo). No se da licencia de obras para una actividad clasificada sin haber concedido antes la de actividad (salvo actividades de baja incidencia, si la ordenanza lo permite).</li>
  <li><b>Cierre en suelo no urbanizable</b>: restituir los terrenos en un máximo de <b>5 años</b> (art. 52).</li>
</ul>

<h3>Disciplina ambiental (título III)</h3>
<ul>
  <li><b>Actividad sin licencia</b> (art. 68): si es legalizable, se requiere al titular que la regularice (plazo de hasta 3 meses); si no, <b>clausura</b> previa audiencia. En las actividades clasificadas actúa la <b>entidad local</b>.</li>
  <li><b>Medidas cautelares</b> (art. 69): por ejemplo, cortar el suministro de agua o de luz; las empresas suministradoras deben hacerlo en <b>5 días</b>.</li>
  <li><b>Medidas correctoras</b> (art. 71): plazo máximo de 6 meses para corregir las deficiencias. En actividades clasificadas las ordena la entidad local.</li>
  <li><b>Suspensión</b> (art. 72), previa audiencia: por funcionar sin licencia, por falsear datos o por incumplir las condiciones. <b>Suspensión inmediata</b> (art. 73) si hay riesgo grave para el medio ambiente o la salud.</li>
</ul>

<h4>Infracciones de la licencia de actividad clasificada (arts. 85-86)</h4>
<table class="tabla">
  <tr><th>Tipo</th><th>Ejemplos</th><th>Multa</th></tr>
  <tr><td><b>Muy grave</b></td><td>Implantar, explotar, trasladar o modificar sustancialmente la actividad sin licencia</td><td>75.001 a 150.000 € (además, clausura o inhabilitación)</td></tr>
  <tr><td><b>Grave</b></td><td>Ponerla en marcha sin licencia; incumplir condiciones causando daño; desobedecer una suspensión o clausura; falsear datos; obstruir la inspección</td><td>30.001 a 75.000 €</td></tr>
  <tr><td><b>Leve</b></td><td>Transmitir la licencia sin comunicarlo; incumplimientos leves; ponerla en marcha sin presentar la declaración responsable</td><td>hasta 30.000 €</td></tr>
</table>
<ul>
  <li>Si la multa es menor que el beneficio obtenido, se aumenta como mínimo hasta el <b>triple</b> del beneficio.</li>
  <li><b>Prescripción</b> (art. 87), de infracciones y de sanciones: muy graves <b>5 años</b>, graves <b>3</b> y leves <b>1</b>.</li>
  <li><b>Procedimiento sancionador</b>: resolver en un plazo máximo de <b>1 año</b>, ampliable hasta la mitad (art. 94).</li>
  <li>Si sanciona la entidad local, lo hace el órgano que determine la legislación local (art. 97).</li>
</ul>
`,
  claves: [
    { f: 'Actividades sometidas a licencia de actividad clasificada', b: 'Las del Anejo 3 de la Ley Foral 17/2020; la licencia es previa a construir, montar o trasladar la instalación', r: 'Art. 38 LFAIA' },
    { f: 'Trámites de la licencia de actividad clasificada', b: 'Solicitud; información pública y notificación a colindantes; informes (Salud o Protección Civil, vinculante); audiencia al promotor; resolución motivada', r: 'Art. 41 LFAIA' },
    { f: 'Plazo para resolver la licencia de actividad clasificada y silencio', b: '4 meses desde la solicitud completa; silencio negativo (desestimada)', r: 'Art. 42 LFAIA' },
    { f: 'Dónde se publica la resolución de la licencia de actividad clasificada', b: 'En el Boletín Oficial de Navarra', r: 'Art. 42.2 LFAIA' },
    { f: 'Plazo para iniciar la actividad y cómo se inicia', b: '2 años como máximo, presentando una declaración responsable; si no, la licencia caduca', r: 'Arts. 44 y 45 LFAIA' },
    { f: '¿Es transmisible la licencia de actividad clasificada?', b: 'Sí, notificando la transmisión a la entidad local; no comunicarlo es infracción leve', r: 'Arts. 51.3 y 85.3 LFAIA' },
    { f: 'Plazo de las empresas suministradoras para cortar el agua o la luz por orden de suspensión', b: '5 días', r: 'Art. 69.2 LFAIA' },
    { f: 'Ejercer una actividad clasificada sin licencia', b: 'Muy grave si se implanta o explota sin licencia (75.001-150.000 €); grave si se pone en marcha sin tenerla', r: 'Arts. 85 y 86 LFAIA' },
    { f: 'Prescripción de las infracciones ambientales', b: 'Muy graves 5 años, graves 3, leves 1 (igual para las sanciones)', r: 'Art. 87 LFAIA' },
    { f: 'Plazo para resolver el procedimiento sancionador ambiental', b: '1 año desde la incoación, ampliable hasta la mitad', r: 'Art. 94 LFAIA' },
  ],
  preguntas: [
    { q: 'Según la Ley Foral 17/2020, están sometidas a licencia de actividad clasificada las instalaciones incluidas en:', o: ['El Anejo 1', 'El Anejo 2', 'El Anejo 3', 'El Anejo 4'], c: 2, e: 'Art. 38.1 LFAIA.', r: 'Art. 38 LFAIA' },
    { q: 'La licencia de actividad clasificada debe obtenerse:', o: ['Después de iniciar la actividad', 'Antes de la construcción, montaje o traslado de las instalaciones', 'Dentro del primer año de funcionamiento', 'Solo si hay denuncias de vecinos'], c: 1, e: 'Art. 38.1 LFAIA: precederá, en todo caso, a la construcción, montaje o traslado.', r: 'Art. 38 LFAIA' },
    { q: 'Es competente para conceder la licencia de actividad clasificada:', o: ['El Departamento de Medio Ambiente del Gobierno de Navarra', 'La entidad local que tenga atribuida la competencia para otorgar licencias según la legislación local', 'La Mancomunidad', 'El Ministerio para la Transición Ecológica'], c: 1, e: 'Art. 38.4 LFAIA.', r: 'Art. 38.4 LFAIA' },
    { q: 'En la tramitación de la licencia de actividad clasificada, junto con la información pública, se notificará a:', o: ['Todos los vecinos del municipio', 'Las personas colindantes', 'El Defensor del Pueblo', 'La Cámara de Comptos'], c: 1, e: 'Art. 41.1.b LFAIA.', r: 'Art. 41 LFAIA' },
    { q: 'El informe del departamento competente en materia de salud o de protección civil, en las actividades que afecten a la salud o seguridad de las personas, es:', o: ['Facultativo y no vinculante', 'Vinculante para las entidades locales', 'Solo informativo', 'Innecesario si hay proyecto técnico'], c: 1, e: 'Art. 41.1.c LFAIA.', r: 'Art. 41 LFAIA' },
    { q: 'El plazo máximo para resolver la licencia de actividad clasificada es de:', o: ['Dos meses', 'Tres meses', 'Cuatro meses', 'Seis meses'], c: 2, e: 'Art. 42.1 LFAIA: cuatro meses desde la presentación de la solicitud completa.', r: 'Art. 42 LFAIA' },
    { q: 'Si transcurre el plazo máximo sin resolver ni notificar la licencia de actividad clasificada, la solicitud se entiende:', o: ['Estimada', 'Desestimada', 'Caducada', 'Archivada sin efectos'], c: 1, e: 'Art. 42.3 LFAIA.', r: 'Art. 42.3 LFAIA' },
    { q: 'La resolución de la licencia de actividad clasificada debe publicarse en:', o: ['El Boletín Oficial del Estado', 'El Boletín Oficial de Navarra', 'Solo en el tablón municipal', 'No se publica'], c: 1, e: 'Art. 42.2 LFAIA.', r: 'Art. 42.2 LFAIA' },
    { q: 'En los municipios compuestos, las concesiones de licencias de actividad se trasladan a los concejos en el plazo de:', o: ['Cinco días', 'Diez días', 'Quince días', 'Un mes'], c: 0, e: 'Art. 42.4 LFAIA.', r: 'Art. 42.4 LFAIA' },
    { q: 'NO forma parte del contenido de la licencia de actividad clasificada:', o: ['Los valores límite de emisión', 'Las medidas correctoras', 'La fianza o seguro, en su caso', 'El precio de venta de los productos'], c: 3, e: 'Art. 43 LFAIA: valores límite de emisión, gestión de residuos, medidas correctoras, fianza o seguro y demás condiciones ambientales.', r: 'Art. 43 LFAIA' },
    { q: 'Otorgada la licencia de actividad clasificada, el titular dispone, salvo otro plazo, de un máximo para iniciar la actividad de:', o: ['Seis meses', 'Un año', 'Dos años', 'Cuatro años'], c: 2, e: 'Art. 44.1 LFAIA.', r: 'Art. 44 LFAIA' },
    { q: 'La actividad con licencia de actividad clasificada puede ponerse en marcha tras:', o: ['Una visita de inspección favorable obligatoria', 'La presentación por el titular de una declaración responsable', 'Un nuevo acuerdo del Pleno', 'La publicación en el BOE'], c: 1, e: 'Art. 44.2 LFAIA. Si no se presenta en plazo, la licencia caduca (art. 45).', r: 'Art. 44 LFAIA' },
    { q: 'NO es una obligación del titular de una actividad clasificada:', o: ['Comunicar a la entidad local cualquier modificación de la actividad', 'Comunicar la transmisión de la titularidad', 'Informar inmediatamente de los incidentes que afecten al medio ambiente', 'Pedir permiso a los colindantes para cada cambio'], c: 3, e: 'Art. 40 LFAIA.', r: 'Art. 40 LFAIA' },
    { q: 'Las licencias de actividad clasificada:', o: ['Son intransmisibles', 'Son transmisibles, notificando la transmisión a la entidad local', 'Solo se transmiten por herencia', 'Se transmiten con autorización del Gobierno de Navarra'], c: 1, e: 'Art. 51.3 LFAIA.', r: 'Art. 51 LFAIA' },
    { q: 'Con carácter general, ¿puede concederse licencia de obras para una actividad clasificada antes de otorgar la licencia de actividad?', o: ['Sí, siempre, porque son licencias independientes', 'No, salvo actividades de baja incidencia ambiental si la ordenanza lo permite', 'Sí, si el Alcalde lo autoriza por razones de urgencia', 'Solo en suelo no urbanizable con autorización foral'], c: 1, e: 'Art. 51.2 LFAIA.', r: 'Art. 51.2 LFAIA' },
    { q: 'El cese definitivo de una actividad con licencia en suelo no urbanizable obliga a reponer los terrenos a su estado original en un máximo de:', o: ['Un año', 'Dos años', 'Cinco años', 'Diez años'], c: 2, e: 'Art. 52 LFAIA.', r: 'Art. 52 LFAIA' },
    { q: 'Si una actividad funciona sin licencia de actividad clasificada siendo exigible, adopta las medidas de legalización o clausura:', o: ['Solo el Departamento de Medio Ambiente del Gobierno de Navarra', 'La entidad local donde esté la actividad o, en su caso, el departamento que informó', 'El juzgado de lo contencioso-administrativo a instancia de los vecinos', 'La Guardia Civil a través de su servicio de protección ambiental'], c: 1, e: 'Art. 68.2 LFAIA.', r: 'Art. 68 LFAIA' },
    { q: 'Ordenada la suspensión de una actividad, las empresas suministradoras de agua o energía eléctrica deben cortar el suministro en un plazo máximo de:', o: ['Veinticuatro horas', 'Cinco días', 'Diez días', 'Un mes'], c: 1, e: 'Art. 69.2 LFAIA.', r: 'Art. 69 LFAIA' },
    { q: 'En el caso de actividades clasificadas, ordena la corrección de las deficiencias advertidas en su funcionamiento:', o: ['El Departamento de Medio Ambiente', 'La entidad local', 'El Gobierno de Navarra', 'La Mancomunidad'], c: 1, e: 'Art. 71.2 LFAIA.', r: 'Art. 71 LFAIA' },
    { q: 'Cuando exista riesgo de daños graves o irreversibles al medio ambiente o peligro inmediato para la salud, la actividad:', o: ['Se paraliza con carácter inmediato hasta que desaparezca el riesgo', 'Sigue funcionando hasta que se resuelva el expediente', 'Se sanciona sin más', 'Se traslada a otro municipio'], c: 0, e: 'Art. 73 LFAIA.', r: 'Art. 73 LFAIA' },
    { q: 'La implantación o explotación de una actividad sin la preceptiva licencia de actividad clasificada es una infracción:', o: ['Leve', 'Grave', 'Muy grave', 'No es infracción si después se legaliza'], c: 2, e: 'Art. 85.1 LFAIA.', r: 'Art. 85 LFAIA' },
    { q: 'Transmitir la titularidad de la licencia de actividad clasificada sin comunicarlo a la entidad local es una infracción:', o: ['Leve', 'Grave', 'Muy grave', 'No es infracción'], c: 0, e: 'Art. 85.3.a LFAIA.', r: 'Art. 85 LFAIA' },
    { q: 'Impedir u obstruir la actividad de inspección, no permitiendo el acceso a la instalación, es una infracción:', o: ['Leve', 'Grave', 'Muy grave', 'Penal'], c: 1, e: 'Art. 85.2.e LFAIA.', r: 'Art. 85 LFAIA' },
    { q: 'Las infracciones graves relativas a la licencia de actividad clasificada se sancionan con multa de:', o: ['Hasta 30.000 euros', '30.001 a 75.000 euros', '75.001 a 150.000 euros', '150.001 a 600.000 euros'], c: 1, e: 'Art. 86.1.b LFAIA.', r: 'Art. 86 LFAIA' },
    { q: 'Según la Ley Foral 17/2020, las infracciones muy graves prescriben a los:', o: ['Tres años', 'Cinco años', 'Diez años', 'Cuatro años'], c: 1, e: 'Art. 87 LFAIA: muy graves cinco años, graves tres y leves uno.', r: 'Art. 87 LFAIA' },
    { q: 'El plazo máximo para resolver y notificar el procedimiento sancionador de la Ley Foral 17/2020 es de:', o: ['Seis meses', 'Nueve meses', 'Un año', 'Dos años'], c: 2, e: 'Art. 94.1 LFAIA. Puede ampliarse, motivadamente, hasta la mitad del plazo inicial.', r: 'Art. 94 LFAIA' },
  ],
};
