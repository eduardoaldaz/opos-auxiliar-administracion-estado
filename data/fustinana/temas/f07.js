// Tema 7. Ley Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales y garantía de los derechos
// digitales (LOPDGDD): título I (disposiciones generales), título II (principios) y título III (derechos).
// Preguntas propias más las del temario AGE sobre la misma materia (reutiliza).

export default {
  esquema: `
<h3>Título I: disposiciones generales (arts. 1-3)</h3>
<ul>
  <li><b>Objeto</b>: adaptar el derecho español al <b>Reglamento (UE) 2016/679</b> (RGPD) y completarlo, y garantizar los <b>derechos digitales</b>. La protección de datos es un derecho fundamental amparado por el <b>art. 18.4 CE</b>.</li>
  <li><b>Ámbito</b>: tratamientos automatizados de datos personales, total o parcialmente, y los no automatizados que se recojan en ficheros.</li>
  <li><b>No se aplica</b> a los tratamientos excluidos por el RGPD, a los de <b>personas fallecidas</b> (salvo lo del art. 3) ni a las <b>materias clasificadas</b>.</li>
  <li><b>Personas fallecidas</b> (art. 3): los familiares, las personas vinculadas de hecho y los herederos pueden pedir acceso, rectificación o supresión, salvo que el fallecido lo prohibiera expresamente o lo prohíba una ley. Aun así, los herederos siempre pueden acceder a los datos <b>patrimoniales</b>.</li>
</ul>

<h3>Título II: principios (arts. 4-10)</h3>
<ul>
  <li><b>Exactitud</b> (art. 4): no se imputa al responsable la inexactitud de datos que obtuvo del propio afectado o de terceros, si toma medidas razonables para corregirlos.</li>
  <li><b>Confidencialidad</b> (art. 5): obliga a todos los que intervienen en el tratamiento y <b>se mantiene después</b> de terminar la relación.</li>
  <li><b>Consentimiento</b> (art. 6): manifestación de voluntad <b>libre, específica, informada e inequívoca</b>. Si se usa para varias finalidades, debe constar para todas. No se puede condicionar un contrato a que se consienta un tratamiento ajeno a él.</li>
  <li><b>Menores</b> (art. 7): pueden consentir desde los <b>14 años</b>; por debajo, consiente quien tenga la patria potestad o la tutela.</li>
  <li><b>Obligación legal, interés público o poderes públicos</b> (art. 8): el tratamiento debe estar previsto en una norma europea o una <b>norma con rango de ley</b>.</li>
  <li><b>Categorías especiales</b> (art. 9): el <b>consentimiento por sí solo no basta</b> para tratar datos cuya finalidad principal sea identificar la ideología, la afiliación sindical, la religión, la orientación sexual, las creencias o el origen racial o étnico.</li>
  <li><b>Datos penales</b> (art. 10): para fines distintos de los penales, solo si lo ampara una norma europea, una ley u otra base legal.</li>
</ul>

<h3>Título III: derechos de las personas (arts. 11-18)</h3>
<ul>
  <li><b>Información por capas</b> (art. 11): se puede dar una <b>información básica</b> (identidad del responsable, finalidad y posibilidad de ejercer los derechos) junto con una dirección o medio para consultar el resto. Si los datos no se obtuvieron del afectado, también las categorías de datos y su fuente.</li>
  <li><b>Ejercicio de los derechos</b> (art. 12):
    <ul>
      <li>Directamente o por representante legal o voluntario, por medios fácilmente accesibles.</li>
      <li>El responsable debe <b>probar</b> que ha respondido.</li>
      <li>Por los menores de 14 años, los ejercen los titulares de la patria potestad.</li>
      <li>Son <b>gratuitos</b> según el RGPD; el plazo para responder es de 1 mes.</li>
    </ul>
  </li>
  <li><b>Acceso</b> (art. 13): si hay muchos datos, se puede pedir al afectado que concrete. Se puede considerar <b>repetitivo</b> pedirlo <b>más de una vez en 6 meses</b> sin causa legítima. Si el afectado elige un medio de coste desproporcionado, asume el exceso.</li>
  <li><b>Rectificación</b> (art. 14): hay que indicar qué datos y qué corrección, con la justificación que haga falta.</li>
  <li><b>Supresión</b> (art. 15), el llamado "derecho al olvido". Si deriva de la oposición a la mercadotecnia directa, se pueden conservar los datos identificativos para no volver a tratarlos.</li>
  <li><b>Limitación</b> (art. 16): debe constar claramente en los sistemas del responsable.</li>
  <li><b>Portabilidad</b> (art. 17), <b>oposición</b> y decisiones automatizadas (art. 18): según los arts. 20-22 del RGPD.</li>
</ul>
`,
  claves: [
    { f: 'Artículo de la Constitución que ampara la protección de datos', b: 'El 18.4 CE', r: 'Art. 1 LOPDGDD' },
    { f: 'Datos de personas fallecidas', b: 'Los familiares y herederos pueden pedir acceso, rectificación o supresión, salvo prohibición expresa del fallecido o de una ley; los herederos siempre pueden acceder a los datos patrimoniales', r: 'Art. 3 LOPDGDD' },
    { f: 'Duración del deber de confidencialidad', b: 'Se mantiene aunque haya terminado la relación con el responsable o el encargado', r: 'Art. 5.3 LOPDGDD' },
    { f: 'Datos sensibles que no se pueden tratar solo con el consentimiento', b: 'Los que sirven principalmente para identificar la ideología, afiliación sindical, religión, orientación sexual, creencias u origen racial o étnico', r: 'Art. 9.1 LOPDGDD' },
    { f: 'Información básica (por capas)', b: 'Identidad del responsable, finalidad del tratamiento y posibilidad de ejercer los derechos de los arts. 15-22 del RGPD', r: 'Art. 11.2 LOPDGDD' },
    { f: 'Cuándo puede considerarse repetitivo el derecho de acceso', b: 'Si se ejerce más de una vez en 6 meses sin causa legítima', r: 'Art. 13.3 LOPDGDD' },
    { f: 'Quién ejerce los derechos de un menor de 14 años', b: 'Los titulares de la patria potestad', r: 'Art. 12.6 LOPDGDD' },
  ],
  preguntas: [
    { q: 'Según la LOPDGDD, el derecho fundamental a la protección de datos personales está amparado por el artículo:', o: ['18.1 de la Constitución', '18.4 de la Constitución', '20 de la Constitución', '105 de la Constitución'], c: 1, e: 'Art. 1.a LOPDGDD.', r: 'Art. 1 LOPDGDD' },
    { q: 'La LOPDGDD NO se aplica a:', o: ['Los tratamientos automatizados de datos personales', 'Los tratamientos no automatizados de datos contenidos en un fichero', 'Los tratamientos sometidos a la normativa sobre materias clasificadas', 'Los tratamientos de las Administraciones Públicas'], c: 2, e: 'Art. 2.2.c LOPDGDD. Tampoco se aplica, con matices, a los datos de personas fallecidas.', r: 'Art. 2 LOPDGDD' },
    { q: 'Respecto de los datos de una persona fallecida, sus herederos:', o: ['No pueden acceder nunca a ellos, porque se extinguen con la muerte', 'Pueden acceder a sus datos patrimoniales aunque el fallecido lo prohibiera', 'Necesitan una autorización judicial previa para cualquier acceso', 'Solo pueden pedir su supresión, pero nunca acceder a ellos'], c: 1, e: 'Art. 3.1 LOPDGDD.', r: 'Art. 3 LOPDGDD' },
    { q: 'El deber de confidencialidad de quienes intervienen en el tratamiento de datos:', o: ['Termina al acabar la relación laboral', 'Se mantiene aun cuando haya finalizado la relación con el responsable o encargado', 'Dura cinco años', 'Solo afecta al responsable'], c: 1, e: 'Art. 5.3 LOPDGDD.', r: 'Art. 5 LOPDGDD' },
    { q: 'Si el tratamiento se basa en el consentimiento para una pluralidad de finalidades:', o: ['Basta un consentimiento genérico', 'Debe constar de manera específica e inequívoca que se otorga para todas ellas', 'Solo vale para la primera finalidad', 'Debe renovarse cada año'], c: 1, e: 'Art. 6.2 LOPDGDD.', r: 'Art. 6 LOPDGDD' },
    { q: 'El tratamiento de datos de un menor de 14 años basado en el consentimiento solo es lícito si:', o: ['El menor firma por escrito su consentimiento', 'Consta el consentimiento de quien tenga su patria potestad o tutela', 'Lo autoriza previamente la Agencia de Protección de Datos', 'Lo autoriza el centro escolar en el que esté matriculado'], c: 1, e: 'Art. 7.2 LOPDGDD.', r: 'Art. 7 LOPDGDD' },
    { q: 'El tratamiento de datos fundado en el cumplimiento de una obligación legal requiere que así lo prevea:', o: ['Una orden ministerial o una resolución administrativa', 'Una norma de Derecho de la Unión Europea o una norma con rango de ley', 'Una instrucción interna del responsable del tratamiento', 'Un contrato firmado entre el responsable y el afectado'], c: 1, e: 'Art. 8.1 LOPDGDD.', r: 'Art. 8 LOPDGDD' },
    { q: 'Para levantar la prohibición de tratar datos cuya finalidad principal sea identificar la ideología o la religión de una persona:', o: ['Basta su consentimiento', 'El solo consentimiento del afectado no bastará', 'Basta la autorización del responsable', 'No existe ninguna prohibición'], c: 1, e: 'Art. 9.1 LOPDGDD: para evitar situaciones discriminatorias.', r: 'Art. 9 LOPDGDD' },
    { q: 'Según la LOPDGDD, la información básica que puede facilitarse al afectado cuando sus datos se obtienen de él debe contener, al menos:', o: ['Solo la identidad del responsable y su dirección postal', 'La identidad del responsable, la finalidad y la posibilidad de ejercer los derechos', 'El código fuente del sistema y las medidas técnicas de seguridad', 'La lista de empleados con acceso y el plazo exacto de conservación'], c: 1, e: 'Art. 11.2 LOPDGDD.', r: 'Art. 11 LOPDGDD' },
    { q: 'Los derechos de los artículos 15 a 22 del RGPD pueden ejercerse:', o: ['Solo personalmente', 'Directamente o por medio de representante legal o voluntario', 'Solo a través de abogado', 'Solo ante la AEPD'], c: 1, e: 'Art. 12.1 LOPDGDD.', r: 'Art. 12 LOPDGDD' },
    { q: 'La prueba del cumplimiento del deber de responder a una solicitud de ejercicio de derechos recae sobre:', o: ['El afectado', 'El responsable del tratamiento', 'La AEPD', 'El encargado del tratamiento en todo caso'], c: 1, e: 'Art. 12.4 LOPDGDD.', r: 'Art. 12 LOPDGDD' },
    { q: 'Se podrá considerar repetitivo el ejercicio del derecho de acceso cuando se ejerza, sin causa legítima:', o: ['Más de una vez al mes', 'Más de una vez durante el plazo de seis meses', 'Más de dos veces al año', 'Más de una vez al año'], c: 1, e: 'Art. 13.3 LOPDGDD.', r: 'Art. 13 LOPDGDD' },
    { q: 'Al ejercer el derecho de rectificación, el afectado debe indicar:', o: ['Solo su nombre y apellidos, sin más datos', 'Qué datos son y qué corrección pide, con justificantes si hace falta', 'El motivo personal por el que quiere rectificar sus datos', 'Nada, porque la rectificación se hace siempre de oficio'], c: 1, e: 'Art. 14 LOPDGDD.', r: 'Art. 14 LOPDGDD' },
    { q: 'Que el tratamiento de los datos de una persona esté limitado:', o: ['Debe constar claramente en los sistemas de información del responsable', 'Supone la supresión inmediata de todos sus datos personales', 'Debe publicarse en el boletín oficial para conocimiento general', 'Solo debe comunicarse a la Agencia Española de Protección de Datos'], c: 0, e: 'Art. 16.2 LOPDGDD.', r: 'Art. 16 LOPDGDD' },
  ],
  reutiliza: ['t12-p0', 't12-p2', 't12-p3', 't12-p4', 't12-p5', 't12-p6', 't12-p7', 't12-p8', 't12-p9', 't12-p15', 't12-p17'],
  reutilizaClaves: ['t12-k0', 't12-k1', 't12-k2', 't12-k3', 't12-k4', 't12-k5'],
};
