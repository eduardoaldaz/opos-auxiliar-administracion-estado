// Tema 6. Ley Foral 5/2018, de 17 de mayo, de Transparencia, acceso a la información pública y buen gobierno (LFTR):
// título I; título II, capítulos I y III; título III, capítulos I y II. Vigente a 19/11/2026
// (incluye los cambios de la Ley Foral 3/2026, que suprimió el art. 6).

export default {
  esquema: `
<h3>Título I: disposiciones generales</h3>
<ul>
  <li><b>Objeto</b> (art. 1): impulsar la transparencia de la actividad pública, garantizar el derecho de acceso a la información, regular los grupos de interés y fijar normas de buen gobierno.</li>
  <li><b>A quién se aplica</b> (art. 2): Administración de la Comunidad Foral y su sector público, <b>entidades locales de Navarra</b> y sus entes dependientes, la UPNA, los consorcios y las sociedades con más del 50 % de capital público.</li>
  <li><b>Otros obligados en materia de transparencia</b> (art. 3): partidos, sindicatos y organizaciones empresariales; entidades privadas que reciban más de <b>20.000 €</b> de ayudas al año, o al menos el 20 % de sus ingresos (con un mínimo de 5.000 €); centros concertados; quienes presten servicios públicos o ejerzan potestades administrativas; grupos de interés inscritos.</li>
  <li><b>Principios</b> (art. 5), entre otros: transparencia, <b>publicidad</b> (toda la información se presume pública salvo excepción legal), accesibilidad, gratuidad, reutilización…</li>
</ul>

<h3>Título II, capítulo I: transparencia en la actividad pública</h3>
<ul>
  <li><b>Unidades responsables de información pública</b> (art. 8): tramitan las obligaciones de la ley, coordinadas con el archivo.</li>
  <li><b>Registro de solicitudes de acceso</b> (art. 9), en la Administración Foral.</li>
  <li><b>Obligaciones</b> (art. 11): publicar en la sede electrónica o la web la información, actualizada <b>al menos cada trimestre</b>, y un inventario trimestral de la información publicada.</li>
  <li><b>Derechos de la ciudadanía</b> (art. 13): acceder a la información sin declarar un interés, recibir asesoramiento y asistencia, obtenerla en plazo y en el formato elegido.</li>
  <li><b>Límites</b> (art. 14): los mismos que para el derecho de acceso (arts. 31 y 32). Cualquier excepción ha de imponerla una <b>norma con rango de ley</b> e interpretarse de forma <b>restrictiva</b>.</li>
</ul>

<h3>Título II, capítulo III: publicidad activa (arts. 18-29 bis)</h3>
<p>Hay que publicar, como mínimo, información:</p>
<ul>
  <li>Institucional, organizativa y de planificación.</li>
  <li>Sobre <b>altos cargos</b>: nombramiento, currículum, retribuciones, agenda y obsequios recibidos.</li>
  <li>De relevancia jurídica: normas, también en versión consolidada, e instrucciones y circulares.</li>
  <li>Económica, presupuestaria y financiera.</li>
  <li>Sobre <b>contratos</b>, concesiones de servicios, <b>convenios</b> y encargos, y <b>subvenciones</b>.</li>
  <li>Patrimonial y estadística.</li>
  <li>Urbanística, ambiental y de vivienda.</li>
</ul>

<h3>Título III: derecho de acceso a la información pública</h3>
<ul>
  <li><b>Quién</b> (art. 30): <b>cualquier persona</b>, física o jurídica, pública o privada. No hace falta <b>motivar</b> la solicitud, ni citar la ley, ni acreditar interés.</li>
  <li><b>Límites</b> (art. 31): la información se puede denegar si su divulgación perjudica, entre otros, a la seguridad pública; la investigación de ilícitos; la igualdad de las partes en los procesos judiciales; las funciones de inspección; los intereses económicos y comerciales; el secreto profesional y la propiedad intelectual; o el medio ambiente.</li>
  <li><b>Datos personales</b> (art. 32): si se trata de categorías especiales, datos penales o infracciones sin amonestación pública, solo con <b>consentimiento expreso y por escrito</b> del afectado (o si una ley lo ampara). En los demás casos se <b>pondera</b> el interés público frente a los derechos del afectado.</li>
  <li><b>Acceso parcial</b> (art. 33): se da la parte de la información que no está afectada por un límite.</li>
</ul>

<h3>Procedimiento (arts. 34-44)</h3>
<ul>
  <li><b>Solicitud</b>: por cualquier medio que deje constancia de la identidad del solicitante (sin necesidad de acreditarla), de la información pedida, de una dirección de contacto y del formato preferido.</li>
  <li><b>Solicitud imprecisa</b>: se pide que se concrete en <b>10 días hábiles</b>, suspendiendo el plazo para resolver; si no, se tiene por <b>desistido</b>.</li>
  <li>En las <b>entidades locales</b>, el órgano competente para resolver lo determina cada entidad (art. 36.4).</li>
  <li><b>Inadmisión</b> (art. 37), mediante resolución motivada: información inexistente; no está en poder de la entidad y se desconoce quién la tiene; consultas jurídicas o encargos de informes; peticiones <b>abusivas</b>; documentos inconclusos o preparatorios.</li>
  <li><b>Derivación</b> (art. 38): si el órgano no tiene la información, la remite a quien la tenga en <b>10 días naturales</b> y se lo comunica al solicitante.</li>
  <li><b>Terceros afectados</b> (art. 39): audiencia de entre 10 y 15 días. <b>Audiencia al solicitante</b> (art. 40) si se aplica algún límite.</li>
  <li><b>Plazo para resolver</b> (art. 41): <b>1 mes</b> desde la entrada en el registro, ampliable <b>1 mes más</b> por volumen o complejidad (avisando en 10 días).</li>
  <li><b>Silencio positivo</b>: la solicitud se entiende <b>estimada</b>, salvo que una ley imponga la denegación. Aun así, hay que dictar resolución expresa.</li>
  <li>Si se entrega toda la información pedida y no afecta a terceros, la propia entrega vale como resolución (art. 42).</li>
  <li><b>Formato</b> (art. 43): el solicitado, salvo que ya esté publicada o haya una causa justificada.</li>
  <li><b>Gratuidad</b> (art. 44): es gratis consultar la información <b>in situ</b> y recibirla por <b>correo electrónico</b>. Las copias y los cambios de formato pueden cobrarse, sin superar su coste.</li>
</ul>
`,
  claves: [
    { f: 'Quién puede ejercer el derecho de acceso a la información pública', b: 'Cualquier persona, física o jurídica, sin motivar la solicitud ni acreditar interés', r: 'Art. 30 LFTR' },
    { f: 'Principio de publicidad de la Ley Foral 5/2018', b: 'Toda información en poder de los sujetos obligados se presume pública, salvo excepción legal', r: 'Art. 5.b LFTR' },
    { f: 'Entidades privadas obligadas por las normas de transparencia', b: 'Las que reciben más de 20.000 € al año en ayudas, o al menos el 20 % de sus ingresos (mínimo 5.000 €)', r: 'Art. 3.c LFTR' },
    { f: 'Con qué frecuencia hay que actualizar la información de publicidad activa', b: 'Al menos cada trimestre', r: 'Art. 11.1.a LFTR' },
    { f: 'Requisitos de los límites a la transparencia', b: 'Han de venir impuestos por una norma con rango de ley y se interpretan de forma restrictiva', r: 'Art. 14.2 LFTR' },
    { f: 'Plazo para resolver una solicitud de acceso', b: '1 mes desde la entrada en el registro, ampliable 1 mes más (avisando en 10 días)', r: 'Art. 41.1 LFTR' },
    { f: 'Sentido del silencio en el acceso a la información', b: 'Positivo (estimada), salvo denegación impuesta por una ley; hay que dictar resolución expresa igualmente', r: 'Art. 41.2-3 LFTR' },
    { f: 'Solicitud de acceso imprecisa', b: 'Se pide que se concrete en 10 días hábiles (suspende el plazo); si no, se tiene por desistido', r: 'Art. 35 LFTR' },
    { f: 'Plazo para derivar una solicitud al órgano que tiene la información', b: '10 días naturales, comunicándolo al solicitante', r: 'Art. 38 LFTR' },
    { f: 'Acceso a categorías especiales de datos personales', b: 'Solo con el consentimiento expreso y por escrito del afectado, o si lo ampara una ley', r: 'Art. 32.1 LFTR' },
    { f: 'Qué es gratuito en el acceso a la información', b: 'La consulta in situ y la entrega por correo electrónico; las copias y los cambios de formato pueden cobrarse hasta su coste', r: 'Art. 44 LFTR' },
    { f: 'Quién resuelve las solicitudes de acceso en una entidad local', b: 'El órgano que determine la propia entidad local', r: 'Art. 36.4 LFTR' },
  ],
  preguntas: [
    { q: 'La Ley Foral 5/2018, de Transparencia, se aplica a:', o: ['Solo a la Administración de la Comunidad Foral de Navarra', 'Entre otros, a las entidades locales de Navarra y sus entidades instrumentales dependientes', 'Solo al Parlamento de Navarra', 'Solo a las empresas privadas'], c: 1, e: 'Art. 2.1.c LFTR.', r: 'Art. 2 LFTR' },
    { q: 'Una entidad privada está sujeta a las normas de transparencia de la Ley Foral 5/2018 si en un año recibe ayudas o subvenciones por una cuantía superior a:', o: ['5.000 euros', '10.000 euros', '20.000 euros', '100.000 euros'], c: 2, e: 'Art. 3.c LFTR: o cuando las ayudas sean al menos el 20 % de sus ingresos anuales, con un mínimo de 5.000 euros.', r: 'Art. 3 LFTR' },
    { q: 'Según el principio de publicidad de la Ley Foral 5/2018:', o: ['Solo es pública la información que se haya publicado en el Boletín Oficial de Navarra', 'Toda información en poder de los sujetos obligados se presume pública, salvo excepción legal', 'La información es reservada salvo que el órgano que la custodia autorice su difusión', 'Solo es pública la información económica, presupuestaria y de contratación'], c: 1, e: 'Art. 5.b LFTR.', r: 'Art. 5 LFTR' },
    { q: 'La información sujeta a transparencia debe mantenerse actualizada con una periodicidad, al menos:', o: ['Mensual', 'Trimestral', 'Semestral', 'Anual'], c: 1, e: 'Art. 11.1.a LFTR.', r: 'Art. 11 LFTR' },
    { q: 'Según la Ley Foral 5/2018, cualquier excepción o limitación al principio de transparencia:', o: ['Puede establecerla una orden foral', 'Ha de venir impuesta por una norma con rango de ley e interpretarse de forma restrictiva', 'La decide libremente cada Administración', 'Requiere informe del Consejo de Navarra'], c: 1, e: 'Art. 14.2 LFTR.', r: 'Art. 14 LFTR' },
    { q: 'Para ejercer el derecho a obtener información pública previa solicitud, el ciudadano:', o: ['Debe declarar un interés legítimo', 'No está obligado a declarar un interés determinado', 'Debe estar empadronado', 'Debe ser mayor de edad y residente en Navarra'], c: 1, e: 'Arts. 13.1.b y 30.2 LFTR.', r: 'Art. 13 LFTR' },
    { q: 'NO es una materia de publicidad activa enumerada en el artículo 18 de la Ley Foral 5/2018:', o: ['Información sobre contratación pública', 'Información sobre la actividad subvencional', 'Información sobre altos cargos', 'Los datos de salud de los empleados públicos'], c: 3, e: 'Art. 18 LFTR.', r: 'Art. 18 LFTR' },
    { q: 'Respecto de los altos cargos, debe publicarse, entre otra información:', o: ['Su domicilio particular y su número de teléfono personal', 'Sus retribuciones, su agenda institucional y los obsequios recibidos', 'Su historial médico y las bajas laborales que haya tenido', 'Su declaración de la renta completa y la de su cónyuge'], c: 1, e: 'Art. 20 LFTR.', r: 'Art. 20 LFTR' },
    { q: 'Tiene derecho de acceso a la información pública:', o: ['Solo quien tenga la condición de interesado', 'Cualquier persona, física o jurídica, pública o privada', 'Solo los ciudadanos de Navarra', 'Solo las personas jurídicas'], c: 1, e: 'Art. 30.1 LFTR.', r: 'Art. 30 LFTR' },
    { q: 'Para ejercer el derecho de acceso a la información pública:', o: ['Es necesario motivar la solicitud', 'Hay que invocar expresamente la Ley Foral 5/2018', 'No es necesario motivar la solicitud, ni invocar la ley, ni acreditar interés alguno', 'Hay que pagar una tasa previa'], c: 2, e: 'Art. 30.2 LFTR.', r: 'Art. 30.2 LFTR' },
    { q: 'NO es un límite al derecho de acceso previsto en el artículo 31 de la Ley Foral 5/2018:', o: ['La seguridad pública', 'Las funciones de vigilancia, inspección y control', 'La protección del medio ambiente', 'Que la información resulte incómoda para el gobierno'], c: 3, e: 'Art. 31.1 LFTR.', r: 'Art. 31 LFTR' },
    { q: 'Si la información solicitada contiene categorías especiales de datos personales, el acceso solo puede autorizarse:', o: ['Con informe favorable del Secretario o del órgano de transparencia', 'Con el consentimiento expreso y escrito del afectado o si lo ampara una ley', 'Si el solicitante acredita ser periodista o investigador universitario', 'En ningún caso, porque esa información está excluida de la ley'], c: 1, e: 'Art. 32.1 y 2 LFTR.', r: 'Art. 32 LFTR' },
    { q: 'Si parte de la información solicitada está afectada por un límite al derecho de acceso:', o: ['Se deniega toda la información', 'Se concede el acceso parcial a la información no afectada', 'Se archiva la solicitud', 'Se remite al juzgado'], c: 1, e: 'Art. 33.1 LFTR.', r: 'Art. 33 LFTR' },
    { q: 'En la solicitud de acceso a la información, respecto de la identidad del solicitante:', o: ['Debe acreditarse con certificado digital', 'Debe constar, sin que resulte necesaria su acreditación', 'No se exige', 'Debe acreditarse ante notario'], c: 1, e: 'Art. 34.2.a LFTR.', r: 'Art. 34 LFTR' },
    { q: 'Si la solicitud de información es imprecisa, se pedirá al solicitante que la concrete en el plazo de:', o: ['Cinco días hábiles', 'Diez días hábiles', 'Quince días naturales', 'Un mes'], c: 1, e: 'Art. 35.1 LFTR: con suspensión del plazo para resolver; si no la concreta, se le puede tener por desistido.', r: 'Art. 35 LFTR' },
    { q: 'En las entidades locales, el órgano competente para resolver las solicitudes de acceso a la información:', o: ['Es siempre el Pleno', 'Lo determina cada entidad local en el marco de su autonomía', 'Es siempre el Secretario', 'Es el Gobierno de Navarra'], c: 1, e: 'Art. 36.4 LFTR.', r: 'Art. 36 LFTR' },
    { q: 'Será inadmitida a trámite una solicitud de acceso que:', o: ['No esté motivada', 'Consista en una petición de elaboración de informes o dictámenes', 'Se presente por correo electrónico', 'La formule una persona jurídica'], c: 1, e: 'Art. 37.c LFTR. También se inadmiten las abusivas, las referidas a información inexistente o a documentos inconclusos, entre otras.', r: 'Art. 37 LFTR' },
    { q: 'Si la solicitud se dirige a un órgano que no dispone de la información, este debe derivarla a quien la tenga en el plazo de:', o: ['Cinco días hábiles', 'Diez días naturales', 'Quince días hábiles', 'Un mes'], c: 1, e: 'Art. 38.1 LFTR. Debe comunicarlo al solicitante.', r: 'Art. 38 LFTR' },
    { q: 'Cuando la solicitud pueda perjudicar derechos de terceros, se les dará audiencia por un plazo:', o: ['De cinco días', 'No inferior a diez días ni superior a quince', 'De un mes', 'De veinte días'], c: 1, e: 'Art. 39.1 LFTR.', r: 'Art. 39 LFTR' },
    { q: 'Con carácter general, la solicitud de acceso a la información pública debe resolverse en el plazo máximo de:', o: ['Diez días', 'Quince días', 'Un mes', 'Tres meses'], c: 2, e: 'Art. 41.1.a LFTR: un mes desde la entrada en el registro, ampliable otro mes por volumen o complejidad.', r: 'Art. 41 LFTR' },
    { q: 'Si no se resuelve en plazo una solicitud de acceso a la información, se entiende:', o: ['Desestimada, y el solicitante puede reclamar ante el Consejo de Transparencia', 'Estimada, salvo la información cuya denegación imponga una norma con rango de ley', 'Caducada, y el solicitante debe presentar una nueva solicitud', 'Inadmitida, por haberse superado el plazo máximo de tramitación'], c: 1, e: 'Art. 41.2 LFTR. La Administración debe dictar después resolución expresa (art. 41.3).', r: 'Art. 41 LFTR' },
    { q: 'Si se amplía el plazo para resolver por la complejidad de la información, debe informarse al solicitante de las razones dentro del plazo máximo de:', o: ['Cinco días', 'Diez días', 'Quince días', 'Un mes'], c: 1, e: 'Art. 41.1.b LFTR.', r: 'Art. 41 LFTR' },
    { q: 'Si se entrega toda la información solicitada y no afecta a terceros:', o: ['Hay que dictar además una resolución formal', 'La propia entrega puede entenderse como resolución de concesión', 'Hay que publicarla en el BON', 'Debe autorizarla el Pleno'], c: 1, e: 'Art. 42.1 LFTR.', r: 'Art. 42 LFTR' },
    { q: 'Según la Ley Foral 5/2018, es gratuito:', o: ['La expedición de copias en papel', 'El examen de la información en el sitio donde se encuentre y su entrega por correo electrónico', 'La transposición a formatos distintos del original', 'Cualquier modalidad de acceso, sin excepción'], c: 1, e: 'Art. 44.1 LFTR. Las copias y los cambios de formato pueden cobrarse sin superar su coste (art. 44.3).', r: 'Art. 44 LFTR' },
  ],
};
