// Tema 18 (Bloque II, tema 2). Los servicios de información administrativa. Información general y particular
// al ciudadano. Iniciativas. Reclamaciones. Quejas. Peticiones.
// Fuentes (texto consolidado del BOE a 9/12/2026): RD 208/1996, RD 951/2005 (marco general para la mejora de la
// calidad en la AGE: cartas de servicios y quejas y sugerencias) y LO 4/2001 (derecho de petición).

export default {
  esquema: `
<h3>La información administrativa (RD 208/1996)</h3>
<ul>
  <li>Cauce para que los ciudadanos conozcan sus <b>derechos y obligaciones</b> y usen los bienes y servicios públicos. Puede ser <b>general</b> o <b>particular</b> (art. 1).</li>
  <li><b>General</b> (art. 2): identificación, fines, competencias, estructura y localización de los órganos; requisitos de trámites y servicios. Se facilita <b>obligatoriamente</b> y <b>sin exigir legitimación</b>.</li>
  <li><b>Particular</b> (art. 3): estado o contenido de los procedimientos en tramitación e identidad de las autoridades y del personal responsable. Solo a los <b>interesados</b> o sus representantes. Los datos personales, solo a la persona a la que se refieren.</li>
</ul>

<h3>Organización</h3>
<ul>
  <li>En cada Ministerio, una <b>unidad departamental de información administrativa</b>, dirigida por el titular de la Subdirección General competente (art. 5).</li>
  <li><b>Centro de Información Administrativa</b> (art. 6): mantiene las bases de datos de la AGE y un sistema de información <b>eminentemente telefónico</b>.</li>
  <li><b>Oficinas de información y atención al ciudadano</b>: centrales (en la sede de cada ministerio) y de organismos (art. 8); en las Delegaciones y Subdelegaciones del Gobierno (art. 9).</li>
  <li>Por <b>convenio</b> entre Administraciones pueden crearse <b>oficinas integradas</b> de información (art. 10).</li>
</ul>

<h3>Cartas de servicios (RD 951/2005)</h3>
<ul>
  <li>Programas del marco de calidad (art. 3): análisis de la demanda y satisfacción, <b>cartas de servicios</b>, <b>quejas y sugerencias</b>, evaluación de la calidad, reconocimiento y Observatorio de la Calidad.</li>
  <li>La carta informa de los servicios, los <b>derechos</b> de los usuarios y los <b>compromisos de calidad</b> (art. 8).</li>
  <li>Se aprueba por <b>resolución del Subsecretario</b>, se publica en el <b>BOE</b> (art. 11) y se actualiza <b>al menos cada 3 años</b> (art. 10.4).</li>
</ul>

<h3>Quejas y sugerencias (RD 951/2005)</h3>
<ul>
  <li>Se presentan <b>en persona, por correo postal o por medios electrónicos</b> (estas, con firma electrónica) (art. 15).</li>
  <li>La unidad responde en <b>20 días hábiles</b>; el plazo se suspende si pide aclaraciones, que se dan en <b>10 días hábiles</b> (art. 16).</li>
  <li>Sin respuesta, el ciudadano puede acudir a la <b>Inspección General de Servicios</b> del ministerio (art. 16.3).</li>
  <li>Una queja <b>no es un recurso administrativo</b> ni interrumpe los plazos (art. 19).</li>
</ul>

<h3>Derecho de petición (art. 29 CE y LO 4/2001)</h3>
<ul>
  <li>Lo tiene <b>toda persona física o jurídica, sea cual sea su nacionalidad</b>, de forma individual o colectiva (art. 1).</li>
  <li>Siempre <b>por escrito</b>, por cualquier medio que acredite la autenticidad, incluso electrónico (art. 4).</li>
  <li><b>Acuse de recibo</b> en <b>10 días</b> (art. 6.2). <b>Subsanación</b> en <b>15 días</b> (art. 7.2).</li>
  <li><b>Inadmisión</b>: motivada y notificada en <b>45 días hábiles</b>; si no se notifica, la petición se entiende <b>admitida</b> (art. 9).</li>
  <li><b>Contestación</b>: en un máximo de <b>3 meses</b> desde su presentación (art. 11).</li>
  <li>No cabe para lo que ya tiene un procedimiento específico (art. 3).</li>
</ul>
`,
  claves: [
    { f: 'Requisito para recibir información general', b: 'Ninguno: se facilita obligatoriamente, sin acreditar legitimación', r: 'Art. 2.2 RD 208/1996' },
    { f: 'Quién puede recibir información particular', b: 'Los interesados en el procedimiento o sus representantes', r: 'Art. 3.1 RD 208/1996' },
    { f: 'Cómo se crean las oficinas integradas de información', b: 'Por convenio entre Administraciones públicas', r: 'Art. 10 RD 208/1996' },
    { f: 'Norma de las cartas de servicios y de las quejas y sugerencias en la AGE', b: 'Real Decreto 951/2005, de 29 de julio', r: 'RD 951/2005' },
    { f: 'Aprobación y publicación de una carta de servicios', b: 'Resolución del Subsecretario, publicada en el BOE', r: 'Art. 11 RD 951/2005' },
    { f: 'Actualización mínima de las cartas de servicios', b: 'Al menos cada 3 años', r: 'Art. 10.4 RD 951/2005' },
    { f: 'Plazo para contestar una queja o sugerencia', b: '20 días hábiles', r: 'Art. 16.1 RD 951/2005' },
    { f: 'A quién acudir si una queja no se contesta', b: 'A la Inspección General de Servicios del ministerio', r: 'Art. 16.3 RD 951/2005' },
    { f: 'Efectos de una queja', b: 'No es recurso administrativo ni interrumpe los plazos', r: 'Art. 19 RD 951/2005' },
    { f: 'Titulares del derecho de petición', b: 'Toda persona natural o jurídica, sea cual sea su nacionalidad', r: 'Art. 1 LO 4/2001' },
    { f: 'Plazo para acusar recibo de una petición', b: '10 días desde su recepción', r: 'Art. 6.2 LO 4/2001' },
    { f: 'Plazo para declarar inadmisible una petición', b: '45 días hábiles; si no, se entiende admitida', r: 'Art. 9 LO 4/2001' },
    { f: 'Plazo para contestar una petición admitida', b: '3 meses desde su presentación', r: 'Art. 11.1 LO 4/2001' },
  ],
  preguntas: [
    { q: 'Según el RD 208/1996, la información administrativa puede ser:', o: ['Pública o reservada', 'General o particular', 'Oral o escrita', 'Previa o posterior'], c: 1, e: 'Art. 1 RD 208/1996: la información encomendada a las unidades y oficinas podrá ser general o particular.', r: 'Art. 1 RD 208/1996' },
    { q: 'La información general se facilitará a los ciudadanos:', o: ['Solo si acreditan ser interesados', 'Obligatoriamente, sin exigir la acreditación de legitimación alguna', 'Previa solicitud por escrito', 'Previo pago de una tasa'], c: 1, e: 'Art. 2.2 RD 208/1996: la información general se facilitará obligatoriamente, sin exigir para ello la acreditación de legitimación alguna.', r: 'Art. 2.2 RD 208/1996' },
    { q: 'La información sobre el estado de tramitación de un procedimiento concreto es información:', o: ['General', 'Particular', 'Pública', 'Institucional'], c: 1, e: 'Art. 3.1 RD 208/1996: la información particular es la concerniente al estado o contenido de los procedimientos en tramitación.', r: 'Art. 3.1 RD 208/1996' },
    { q: 'La información particular solo podrá facilitarse a:', o: ['Cualquier ciudadano que la solicite', 'Los interesados en el procedimiento o sus representantes legales', 'Los medios de comunicación', 'Los empleados públicos de otros ministerios'], c: 1, e: 'Art. 3.1 RD 208/1996: solo podrá ser facilitada a las personas que tengan la condición de interesados en cada procedimiento o a sus representantes.', r: 'Art. 3.1 RD 208/1996' },
    { q: 'Según el RD 208/1996, el sistema de información administrativa del Centro de Información Administrativa es eminentemente:', o: ['Presencial', 'Postal', 'Telefónico', 'Por fax'], c: 2, e: 'Art. 6.2.b RD 208/1996: sostener un sistema de información administrativa al ciudadano, eminentemente telefónico.', r: 'Art. 6.2.b RD 208/1996' },
    { q: 'La creación de oficinas integradas de información con participación de varias Administraciones se acuerda mediante:', o: ['Ley', 'Real Decreto', 'Convenio de colaboración', 'Orden ministerial'], c: 2, e: 'Art. 10 RD 208/1996: mediante convenio de colaboración suscrito por distintas Administraciones públicas.', r: 'Art. 10 RD 208/1996' },
    { q: 'Las cartas de servicios de la AGE se regulan en:', o: ['El RD 208/1996', 'El RD 951/2005', 'La Ley 19/2013', 'La Ley 40/2015'], c: 1, e: 'El Real Decreto 951/2005 establece el marco general para la mejora de la calidad en la AGE, que incluye el programa de cartas de servicios (art. 3.1.b).', r: 'Art. 3 RD 951/2005' },
    { q: 'Las cartas de servicios se aprueban mediante:', o: ['Real Decreto del Consejo de Ministros', 'Orden del Ministro', 'Resolución del Subsecretario del departamento, que se publica en el BOE', 'Acuerdo de la Inspección General de Servicios'], c: 2, e: 'Art. 11 RD 951/2005: serán aprobadas mediante resolución del Subsecretario del departamento, que se publicará en el «Boletín Oficial del Estado».', r: 'Art. 11 RD 951/2005' },
    { q: 'Las cartas de servicios deben actualizarse, en cualquier caso, al menos cada:', o: ['Año', '2 años', '3 años', '5 años'], c: 2, e: 'Art. 10.4 RD 951/2005: se actualizarán periódicamente y, en cualquier caso, al menos cada tres años.', r: 'Art. 10.4 RD 951/2005' },
    { q: 'Recibida una queja o sugerencia, la unidad responsable informará al interesado de las actuaciones realizadas en el plazo de:', o: ['10 días hábiles', '15 días hábiles', '20 días hábiles', '1 mes'], c: 2, e: 'Art. 16.1 RD 951/2005: en el plazo de 20 días hábiles.', r: 'Art. 16.1 RD 951/2005' },
    { q: 'Si no recibe respuesta a su queja en plazo, el ciudadano puede dirigirse a:', o: ['El Defensor del Pueblo exclusivamente', 'La Inspección General de Servicios del departamento', 'El juzgado de lo contencioso-administrativo', 'El Consejo de Transparencia'], c: 1, e: 'Art. 16.3 RD 951/2005: podrá dirigirse a la Inspección General de Servicios del departamento para conocer los motivos de la falta de contestación.', r: 'Art. 16.3 RD 951/2005' },
    { q: 'Las quejas presentadas conforme al RD 951/2005:', o: ['Tienen la consideración de recurso de alzada', 'Interrumpen los plazos de los recursos', 'No tienen la calificación de recurso administrativo ni interrumpen los plazos', 'Suspenden el procedimiento al que se refieren'], c: 2, e: 'Art. 19 RD 951/2005: no tendrán en ningún caso la calificación de recurso administrativo ni su presentación interrumpirá los plazos establecidos en la normativa vigente.', r: 'Art. 19 RD 951/2005' },
    { q: 'Las quejas y sugerencias presentadas por correo electrónico o por Internet deben:', o: ['Ir acompañadas de copia del DNI', 'Estar suscritas con la firma electrónica del interesado', 'Presentarse después en papel', 'Enviarse al Subsecretario'], c: 1, e: 'Art. 15.2 RD 951/2005: las presentadas por correo electrónico o a través de Internet deberán estar suscritas con la firma electrónica del interesado.', r: 'Art. 15.2 RD 951/2005' },
    { q: 'Según la LO 4/2001, pueden ejercer el derecho de petición:', o: ['Solo los españoles mayores de edad', 'Toda persona natural o jurídica, prescindiendo de su nacionalidad', 'Solo las personas físicas', 'Solo los ciudadanos de la UE'], c: 1, e: 'Art. 1.1 LO 4/2001: toda persona natural o jurídica, prescindiendo de su nacionalidad, puede ejercer el derecho de petición, individual o colectivamente.', r: 'Art. 1.1 LO 4/2001' },
    { q: 'La autoridad que recibe una petición debe acusar recibo y comunicarlo al interesado dentro de:', o: ['Los 5 días siguientes', 'Los 10 días siguientes a su recepción', 'Los 15 días siguientes', 'El mes siguiente'], c: 1, e: 'Art. 6.2 LO 4/2001: acusará recibo y lo comunicará al interesado dentro de los diez días siguientes a su recepción.', r: 'Art. 6.2 LO 4/2001' },
    { q: 'Si el escrito de petición no reúne los requisitos, se requerirá al peticionario para que lo subsane en el plazo de:', o: ['10 días', '15 días', '20 días', '1 mes'], c: 1, e: 'Art. 7.2 LO 4/2001: en el plazo de quince días, con el apercibimiento de que, si no lo hiciera, se le tendrá por desistido.', r: 'Art. 7.2 LO 4/2001' },
    { q: 'Si en 45 días hábiles no se notifica la inadmisión de una petición:', o: ['Se entiende inadmitida', 'Se entiende admitida a trámite', 'Caduca', 'Se remite al Defensor del Pueblo'], c: 1, e: 'Art. 9 LO 4/2001: la inadmisión debe notificarse en los 45 días hábiles siguientes a la presentación; en otro caso, se entenderá que la petición ha sido admitida a trámite.', r: 'Art. 9 LO 4/2001' },
    { q: 'Una vez admitida una petición, la contestación debe notificarse en el plazo máximo de:', o: ['1 mes', '2 meses', '3 meses', '6 meses'], c: 2, e: 'Art. 11.1 LO 4/2001: en el plazo máximo de tres meses a contar desde la fecha de su presentación.', r: 'Art. 11.1 LO 4/2001' },
    { q: 'Las peticiones deben formularse:', o: ['Verbalmente o por escrito', 'Por escrito, pudiendo usarse cualquier medio, incluso electrónico, que acredite su autenticidad', 'Solo en papel y con firma manuscrita', 'Solo a través del Punto de Acceso General'], c: 1, e: 'Art. 4.1 LO 4/2001: se formularán por escrito, pudiendo utilizarse cualquier medio, incluso de carácter electrónico, que permita acreditar su autenticidad.', r: 'Art. 4.1 LO 4/2001' },
  ],
};
