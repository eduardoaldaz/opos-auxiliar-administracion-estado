// Tema 17 (Bloque II, tema 1). Atención al público: acogida e información al ciudadano.
// Atención de personas con discapacidad.
// Fuentes (texto consolidado del BOE a 9/12/2026): RD 208/1996 (servicios de información administrativa y
// atención al ciudadano), Ley 39/2015 (art. 13), RDLeg 1/2013 (Ley General de derechos de las personas con
// discapacidad), RD 366/2007 (accesibilidad en las oficinas de la AGE) y RD 1112/2018 (accesibilidad web).
// Las preguntas de técnicas de comunicación se basan en buenas prácticas, no en una norma.

export default {
  esquema: `
<h3>Funciones de la atención al ciudadano (art. 4 RD 208/1996)</h3>
<ul>
  <li><b>a) Recepción y acogida</b>: orientar y ayudar en el momento inicial de la visita, en particular para <b>localizar dependencias y funcionarios</b>.</li>
  <li><b>b) Orientación e información</b>: aclaraciones prácticas sobre procedimientos, trámites, requisitos y documentación. <b>Nunca</b> puede suponer una <b>interpretación normativa</b> ni una consideración jurídica o económica: solo determinar conceptos, informar de opciones legales o ayudar a rellenar impresos.</li>
  <li><b>c) Gestión</b>: recibir la documentación inicial de un expediente cuando así se haya dispuesto, y resolver lo urgente y sencillo que pida respuesta inmediata.</li>
  <li><b>d) Recepción de iniciativas o sugerencias</b> de ciudadanos y empleados públicos para mejorar los servicios.</li>
  <li><b>e) Recepción de quejas y reclamaciones</b> por tardanzas, desatenciones u otras actuaciones irregulares.</li>
  <li><b>f) Asistencia en el derecho de petición</b> (arts. 29 y 77 CE): orientar sobre cómo ejercerlo y elevar las peticiones sin destinatario o con destinatario erróneo.</li>
</ul>

<h3>Derechos de las personas ante la Administración (art. 13 Ley 39/2015)</h3>
<ul>
  <li>Comunicarse a través de un <b>Punto de Acceso General electrónico</b>; ser <b>asistidas en el uso de medios electrónicos</b>; usar las lenguas oficiales de su comunidad.</li>
  <li>Acceder a la información pública, archivos y registros; ser tratadas <b>con respeto y deferencia</b>; exigir responsabilidades; obtener medios de identificación y firma electrónica; protección de datos.</li>
</ul>

<h3>Claves de una buena atención</h3>
<ul>
  <li><b>Acogida</b>: saludar, identificarse, mirar a la persona y mostrar disponibilidad.</li>
  <li><b>Escucha activa</b>: dejar hablar sin interrumpir, preguntar para aclarar y <b>resumir</b> lo entendido para comprobarlo.</li>
  <li><b>Comunicación no verbal</b>: postura, gestos, mirada y tono transmiten tanto como las palabras.</li>
  <li><b>Lenguaje claro</b>: frases sencillas, sin tecnicismos innecesarios. Ante una persona alterada: calma, empatía y no tomarlo como algo personal.</li>
  <li><b>Por teléfono</b>: identificar el organismo y a uno mismo al descolgar; si hay que transferir la llamada, explicar a quién y por qué.</li>
</ul>

<h3>Atención a personas con discapacidad</h3>
<ul>
  <li><b>Persona con discapacidad</b> (art. 4 RDLeg 1/2013): deficiencias físicas, mentales, intelectuales o sensoriales previsiblemente permanentes que, al interactuar con barreras, pueden impedir su participación plena. Se considera así, en todo caso, a quien tiene un grado reconocido <b>igual o superior al 33 %</b>.</li>
  <li><b>Accesibilidad universal</b> (art. 2.k): entornos, productos y servicios comprensibles, utilizables y practicables por todas las personas, de la forma más autónoma y natural posible.</li>
  <li><b>Diseño universal o para todas las personas</b> (art. 2.l): concebir desde el origen para que todos puedan usarlo <b>sin adaptación</b>.</li>
  <li><b>Ajustes razonables</b> (art. 2.m): adaptaciones para un caso concreto que <b>no impongan una carga desproporcionada</b>.</li>
  <li><b>RD 366/2007</b>: accesibilidad de las <b>Oficinas de Atención al Ciudadano</b> de la AGE (accesos, recepción, señalización, mostradores) y de los <b>modelos normalizados</b> (impresos). A petición, los impresos se ofrecen en <b>formatos alternativos</b> (letra ampliada, braille) o con personal de apoyo (art. 12).</li>
  <li><b>RD 1112/2018</b>: webs y apps del sector público <b>perceptibles, operables, comprensibles y robustas</b>; deben publicar una <b>declaración de accesibilidad</b>, que se actualiza al menos <b>una vez al año</b>. Las quejas y solicitudes de información accesible se responden en <b>20 días hábiles</b>.</li>
</ul>
`,
  claves: [
    { f: 'Norma de los servicios de información administrativa y atención al ciudadano', b: 'Real Decreto 208/1996, de 9 de febrero', r: 'RD 208/1996' },
    { f: 'Funciones de la atención al ciudadano (art. 4 RD 208/1996)', b: 'Recepción y acogida; orientación e información; gestión; recepción de iniciativas o sugerencias; recepción de quejas y reclamaciones; asistencia en el derecho de petición', r: 'Art. 4 RD 208/1996' },
    { f: 'Límite de la función de orientación e información', b: 'No puede entrañar interpretación normativa ni consideración jurídica o económica', r: 'Art. 4.b RD 208/1996' },
    { f: 'Finalidad de la función de recepción y acogida', b: 'Orientar y ayudar en el momento inicial de la visita, sobre todo para localizar dependencias y funcionarios', r: 'Art. 4.a RD 208/1996' },
    { f: 'Derecho del art. 13.b Ley 39/2015', b: 'Ser asistido en el uso de medios electrónicos', r: 'Art. 13.b Ley 39/2015' },
    { f: 'Trato al que tienen derecho los ciudadanos', b: 'Respeto y deferencia por parte de autoridades y empleados públicos', r: 'Art. 13.e Ley 39/2015' },
    { f: 'Grado que da, en todo caso, la consideración de persona con discapacidad', b: 'Igual o superior al 33 %', r: 'Art. 4.2 RDLeg 1/2013' },
    { f: 'Ajustes razonables', b: 'Adaptaciones para un caso concreto que no impongan una carga desproporcionada o indebida', r: 'Art. 2.m RDLeg 1/2013' },
    { f: 'Diseño universal', b: 'Concebir desde el origen entornos y servicios utilizables por todos sin necesidad de adaptación', r: 'Art. 2.l RDLeg 1/2013' },
    { f: 'Norma de accesibilidad de las oficinas de atención de la AGE', b: 'Real Decreto 366/2007, de 16 de marzo', r: 'RD 366/2007' },
    { f: 'Principios de accesibilidad web del sector público', b: 'Perceptible, operable, comprensible y robusto', r: 'Art. 5 RD 1112/2018' },
    { f: 'Plazo para responder quejas y solicitudes de información accesible (webs públicas)', b: '20 días hábiles', r: 'Art. 12.3 RD 1112/2018' },
    { f: 'Actualización mínima de la declaración de accesibilidad', b: 'Una vez al año (o tras cada revisión)', r: 'Art. 15.1 RD 1112/2018' },
  ],
  preguntas: [
    { q: 'Según el RD 208/1996, la función de atención al ciudadano que busca facilitar orientación y ayuda en el momento inicial de la visita, en particular para localizar dependencias y funcionarios, es la de:', o: ['Recepción y acogida', 'Orientación e información', 'Gestión', 'Recepción de quejas'], c: 0, e: 'Art. 4.a RD 208/1996: función de recepción y acogida, para facilitar la orientación y ayuda que precisen en el momento inicial de su visita, en particular la localización de dependencias y funcionarios.', r: 'Art. 4.a RD 208/1996' },
    { q: 'La función de orientación e información al ciudadano:', o: ['Puede incluir la interpretación de las normas aplicables', 'En ningún caso puede entrañar una interpretación normativa ni una consideración jurídica o económica', 'Solo se presta por escrito', 'Exige acreditar la condición de interesado'], c: 1, e: 'Art. 4.b RD 208/1996: en ningún caso podrá entrañar una interpretación normativa ni consideración jurídica o económica, sino una simple determinación de conceptos, información de opciones legales o colaboración en la cumplimentación de impresos.', r: 'Art. 4.b RD 208/1996' },
    { q: '¿Cuál de las siguientes NO es una de las funciones de atención al ciudadano del artículo 4 del RD 208/1996?', o: ['La recepción de quejas y reclamaciones', 'La asistencia en el ejercicio del derecho de petición', 'La resolución de los recursos administrativos', 'La recepción de iniciativas o sugerencias'], c: 2, e: 'El art. 4 enumera: recepción y acogida, orientación e información, gestión, recepción de iniciativas o sugerencias, recepción de quejas y reclamaciones y asistencia en el derecho de petición. Resolver recursos no es una de ellas.', r: 'Art. 4 RD 208/1996' },
    { q: 'La función de gestión de las oficinas de atención al ciudadano comprende:', o: ['Resolver cualquier procedimiento de la unidad', 'La recepción de la documentación inicial de un expediente, cuando así se haya dispuesto, y la resolución de cuestiones urgentes y sencillas', 'La inspección de los servicios', 'La aprobación de las cartas de servicios'], c: 1, e: 'Art. 4.c: recepción de la documentación inicial de un expediente cuando así se haya dispuesto reglamentariamente, y actuaciones de trámite y resolución de cuestiones cuya urgencia y simplicidad demanden respuesta inmediata.', r: 'Art. 4.c RD 208/1996' },
    { q: 'Cuando un ciudadano entrega en una oficina de información una petición sin destinatario, la unidad de información debe:', o: ['Devolvérsela', 'Archivarla', 'Elevarla al órgano competente', 'Tramitarla como queja'], c: 2, e: 'Art. 4.f RD 208/1996: las unidades de información deberán elevar a los órganos competentes las peticiones que reciban en las que no figure el destinatario o conste erróneamente.', r: 'Art. 4.f RD 208/1996' },
    { q: 'Según el artículo 13 de la Ley 39/2015, las personas tienen derecho a comunicarse con las Administraciones a través de:', o: ['Un Punto de Acceso General electrónico de la Administración', 'Exclusivamente el registro presencial', 'Las redes sociales oficiales', 'El Defensor del Pueblo'], c: 0, e: 'Art. 13.a Ley 39/2015: derecho a comunicarse con las Administraciones Públicas a través de un Punto de Acceso General electrónico.', r: 'Art. 13.a Ley 39/2015' },
    { q: 'El derecho a ser asistido en el uso de medios electrónicos se reconoce en la Ley 39/2015:', o: ['Solo a las personas mayores de 65 años', 'A las personas, en sus relaciones con las Administraciones Públicas', 'Solo a las personas jurídicas', 'Solo a quienes no tengan certificado digital y lo soliciten por escrito'], c: 1, e: 'Art. 13.b Ley 39/2015: derecho a ser asistidos en el uso de medios electrónicos en sus relaciones con las Administraciones Públicas.', r: 'Art. 13.b Ley 39/2015' },
    { q: 'Según el artículo 13.e de la Ley 39/2015, las personas tienen derecho a ser tratadas por las autoridades y empleados públicos con:', o: ['Rapidez', 'Respeto y deferencia', 'Preferencia', 'Gratuidad'], c: 1, e: 'Art. 13.e: a ser tratados con respeto y deferencia por las autoridades y empleados públicos, que habrán de facilitarles el ejercicio de sus derechos y el cumplimiento de sus obligaciones.', r: 'Art. 13.e Ley 39/2015' },
    { q: 'En la atención al público, la técnica de escucha activa incluye:', o: ['Interrumpir para ganar tiempo', 'Resumir lo que ha dicho la persona para comprobar que se ha entendido', 'Pensar la respuesta mientras el ciudadano habla', 'Evitar el contacto visual'], c: 1, e: 'Escuchar activamente es dejar hablar, mostrar atención, preguntar para aclarar y parafrasear o resumir para confirmar que se ha entendido bien.', r: 'Buenas prácticas de atención' },
    { q: 'Ante un ciudadano alterado o enfadado, lo más adecuado es:', o: ['Responder en el mismo tono para marcar límites', 'Mantener la calma, escuchar y mostrar empatía sin tomarlo como algo personal', 'Ignorarle hasta que se calme', 'Llamar inmediatamente a seguridad'], c: 1, e: 'La calma, la escucha y la empatía ayudan a reconducir la situación. Solo si hay riesgo real se recurre a seguridad.', r: 'Buenas prácticas de atención' },
    { q: 'Según el RDLeg 1/2013, tienen en todo caso la consideración de personas con discapacidad quienes tengan reconocido un grado de discapacidad:', o: ['Igual o superior al 25 %', 'Igual o superior al 33 %', 'Superior al 45 %', 'Igual o superior al 65 %'], c: 1, e: 'Art. 4.2 RDLeg 1/2013: igual o superior al 33 por ciento.', r: 'Art. 4.2 RDLeg 1/2013' },
    { q: 'Las modificaciones y adaptaciones necesarias para una persona con discapacidad en un caso concreto, que no impongan una carga desproporcionada, se denominan:', o: ['Diseño universal', 'Accesibilidad universal', 'Ajustes razonables', 'Acción positiva'], c: 2, e: 'Art. 2.m RDLeg 1/2013: ajustes razonables.', r: 'Art. 2.m RDLeg 1/2013' },
    { q: 'La actividad por la que se conciben desde el origen entornos, productos y servicios para que puedan usarlos todas las personas sin necesidad de adaptación es:', o: ['El diseño universal o diseño para todas las personas', 'El ajuste razonable', 'La acción positiva', 'La vida independiente'], c: 0, e: 'Art. 2.l RDLeg 1/2013: diseño universal o diseño para todas las personas.', r: 'Art. 2.l RDLeg 1/2013' },
    { q: 'El Real Decreto 366/2007 regula las condiciones de accesibilidad y no discriminación de las personas con discapacidad en:', o: ['Los centros educativos', 'Sus relaciones con la Administración General del Estado (oficinas de atención, impresos…)', 'El transporte público', 'Las empresas privadas de más de 50 trabajadores'], c: 1, e: 'Art. 1 RD 366/2007: condiciones de accesibilidad de las Oficinas de Atención al Ciudadano, impresos y demás medios que la AGE dedica a las relaciones con los ciudadanos.', r: 'Art. 1 RD 366/2007' },
    { q: 'Según el RD 366/2007, a requerimiento de la persona con discapacidad, los documentos e impresos se ofrecerán:', o: ['Solo en formato electrónico', 'En formatos alternativos, como tipografía ampliada o braille, o con personal de apoyo para rellenarlos', 'Previo pago de una tasa', 'Únicamente en la sede central del ministerio'], c: 1, e: 'Art. 12.2 RD 366/2007: en formatos alternativos con tipografías grandes o ampliadas, en braille, o bien con personal de apoyo para facilitar su cumplimentación.', r: 'Art. 12.2 RD 366/2007' },
    { q: 'Según el RD 1112/2018, los contenidos de los sitios web del sector público deben ser:', o: ['Gratuitos, rápidos, seguros y bilingües', 'Perceptibles, operables, comprensibles y robustos', 'Sencillos, breves, claros y precisos', 'Abiertos, reutilizables, interoperables y neutrales'], c: 1, e: 'Art. 5.1 RD 1112/2018: de modo que sus contenidos sean perceptibles, operables, comprensibles y robustos.', r: 'Art. 5.1 RD 1112/2018' },
    { q: 'Una entidad pública que recibe una queja sobre la accesibilidad de su web debe responder en el plazo de:', o: ['10 días hábiles', '15 días naturales', '20 días hábiles', '3 meses'], c: 2, e: 'Art. 12.3 RD 1112/2018: deberá responder a la persona interesada en el plazo de veinte días hábiles.', r: 'Art. 12.3 RD 1112/2018' },
    { q: 'La declaración de accesibilidad de un sitio web público debe actualizarse como mínimo:', o: ['Cada mes', 'Una vez al año, o cada vez que se haga una revisión de accesibilidad', 'Cada tres años', 'Solo cuando cambie el diseño'], c: 1, e: 'Art. 15.1 RD 1112/2018: será actualizada periódicamente, como mínimo una vez al año, o cada vez que se realice una revisión de accesibilidad.', r: 'Art. 15.1 RD 1112/2018' },
  ],
};
