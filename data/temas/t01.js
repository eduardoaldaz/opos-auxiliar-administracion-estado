// Tema 1. La Constitución Española de 1978.
// Fuente: texto consolidado de la CE en el BOE (BOE-A-1978-31229).
// preguntas: q = enunciado, o = opciones, c = índice de la correcta, e = explicación, r = referencia.
// claves: f = pregunta de la tarjeta, b = respuesta, r = referencia.

export default {
  esquema: `
<h3>Origen</h3>
<ul>
  <li>Aprobada por las Cortes el <b>31 de octubre de 1978</b>.</li>
  <li>Ratificada en <b>referéndum el 6 de diciembre de 1978</b>.</li>
  <li>Sancionada por el Rey el <b>27 de diciembre de 1978</b>.</li>
  <li>Publicada en el BOE y en vigor el <b>29 de diciembre de 1978</b> (disposición final).</li>
</ul>

<h3>Estructura</h3>
<ul>
  <li>Preámbulo + <b>169 artículos</b>.</li>
  <li><b>Título Preliminar</b> y <b>diez títulos</b> (I a X).</li>
  <li><b>4</b> disposiciones adicionales, <b>9</b> transitorias, <b>1</b> derogatoria y <b>1</b> final.</li>
</ul>

<h3>Título Preliminar (arts. 1 a 9)</h3>
<ul>
  <li><b>Art. 1.1</b>: Estado social y democrático de Derecho. Valores superiores: <b>libertad, justicia, igualdad y pluralismo político</b>.</li>
  <li><b>Art. 1.2</b>: la soberanía nacional reside en el <b>pueblo español</b>.</li>
  <li><b>Art. 1.3</b>: forma política: <b>Monarquía parlamentaria</b>.</li>
  <li><b>Art. 2</b>: unidad de la Nación; autonomía de nacionalidades y regiones; solidaridad.</li>
  <li><b>Art. 3</b>: castellano, lengua oficial: deber de conocerla y derecho a usarla.</li>
  <li><b>Art. 4</b>: bandera roja, amarilla y roja; la amarilla de doble anchura que cada roja.</li>
  <li><b>Art. 5</b>: capital, Madrid. <b>Art. 6</b>: partidos políticos. <b>Art. 7</b>: sindicatos y asociaciones empresariales. <b>Art. 8</b>: Fuerzas Armadas.</li>
  <li><b>Art. 9.3</b>: legalidad, jerarquía normativa, publicidad de las normas, irretroactividad de las disposiciones sancionadoras no favorables o restrictivas de derechos individuales, seguridad jurídica, responsabilidad e interdicción de la arbitrariedad.</li>
</ul>

<h3>Título I: derechos y deberes fundamentales (arts. 10 a 55)</h3>
<ul>
  <li><b>Art. 10</b>: dignidad de la persona. Interpretación conforme a la Declaración Universal de Derechos Humanos (10.2).</li>
  <li><b>Cap. I</b> (11 a 13): españoles y extranjeros. Mayoría de edad a los <b>18 años</b> (art. 12).</li>
  <li><b>Cap. II</b> (14 a 38): derechos y libertades.
    <ul>
      <li><b>Art. 14</b>: igualdad ante la ley.</li>
      <li><b>Sección 1ª</b> (15 a 29): derechos fundamentales y libertades públicas.</li>
      <li><b>Sección 2ª</b> (30 a 38): derechos y deberes de los ciudadanos.</li>
    </ul>
  </li>
  <li><b>Cap. III</b> (39 a 52): principios rectores de la política social y económica.</li>
  <li><b>Cap. IV</b> (53 y 54): garantías. <b>Cap. V</b> (55): suspensión.</li>
</ul>

<h3>Garantías (art. 53)</h3>
<ul>
  <li>Los derechos del Cap. II vinculan a todos los poderes públicos; solo por <b>ley</b> (que respete su contenido esencial) se regula su ejercicio.</li>
  <li><b>Art. 14 + Sección 1ª + objeción de conciencia (art. 30)</b>: procedimiento <b>preferente y sumario</b> ante los tribunales ordinarios y <b>recurso de amparo</b> ante el TC.</li>
  <li>Cap. III: informan la legislación, la práctica judicial y la actuación de los poderes públicos; solo se alegan ante los tribunales según las leyes que los desarrollen.</li>
</ul>

<h3>Estados excepcionales (art. 116)</h3>
<ul>
  <li><b>Alarma</b>: el Gobierno, por decreto en Consejo de Ministros, máximo <b>15 días</b>, dando cuenta al Congreso. La prórroga necesita autorización del Congreso.</li>
  <li><b>Excepción</b>: el Gobierno, por decreto, con <b>autorización previa del Congreso</b>; máximo <b>30 días</b>, prorrogable por otros 30.</li>
  <li><b>Sitio</b>: el Congreso por <b>mayoría absoluta</b>, a propuesta exclusiva del Gobierno.</li>
</ul>
<p class="nota">Truco: <b>A</b>larma, el Gobierno <b>A</b>visa (da cuenta); <b>E</b>xcepción, el Gobierno <b>E</b>spera la autorización; <b>S</b>itio, lo declara el Congreso (mayoría ab<b>S</b>oluta).</p>
`,

  claves: [
    { f: 'Fecha del referéndum de la Constitución', b: '6 de diciembre de 1978', r: 'CE' },
    { f: 'Fecha de entrada en vigor de la Constitución', b: '29 de diciembre de 1978, día de su publicación en el BOE', r: 'Disp. final' },
    { f: 'Número de artículos de la Constitución', b: '169', r: 'CE' },
    { f: 'Número de disposiciones transitorias', b: '9 (además: 4 adicionales, 1 derogatoria, 1 final)', r: 'CE' },
    { f: 'Valores superiores del ordenamiento', b: 'Libertad, justicia, igualdad y pluralismo político', r: 'Art. 1.1' },
    { f: 'Forma política del Estado español', b: 'Monarquía parlamentaria', r: 'Art. 1.3' },
    { f: 'Mayoría de edad', b: '18 años', r: 'Art. 12' },
    { f: 'Artículos de la Sección 1ª del Cap. II del Título I', b: 'Arts. 15 a 29: derechos fundamentales y libertades públicas', r: 'Título I' },
    { f: 'Artículos de los principios rectores de la política social y económica', b: 'Arts. 39 a 52 (Cap. III del Título I)', r: 'Título I' },
    { f: 'Plazo máximo de la detención preventiva', b: '72 horas', r: 'Art. 17.2' },
    { f: 'Qué derechos protege el recurso de amparo', b: 'Art. 14, Sección 1ª del Cap. II (arts. 15 a 29) y objeción de conciencia (art. 30)', r: 'Art. 53.2' },
    { f: 'Estado de alarma: quién lo declara y plazo', b: 'Gobierno, por decreto en Consejo de Ministros; máximo 15 días, dando cuenta al Congreso', r: 'Art. 116.2' },
    { f: 'Estado de excepción: requisito y plazo', b: 'Autorización previa del Congreso; máximo 30 días, prorrogable por otros 30', r: 'Art. 116.3' },
    { f: 'Estado de sitio: quién lo declara', b: 'El Congreso, por mayoría absoluta, a propuesta exclusiva del Gobierno', r: 'Art. 116.4' },
    { f: 'Mayoría para aprobar una ley orgánica', b: 'Mayoría absoluta del Congreso en una votación final sobre el conjunto del proyecto', r: 'Art. 81.2' },
    { f: 'Bandera de España', b: 'Tres franjas horizontales roja, amarilla y roja; la amarilla de doble anchura que cada roja', r: 'Art. 4.1' },
  ],

  preguntas: [
    {
      q: '¿En qué fecha fue ratificada la Constitución Española en referéndum?',
      o: ['6 de diciembre de 1978', '31 de octubre de 1978', '27 de diciembre de 1978', '29 de diciembre de 1978'],
      c: 0,
      e: 'Las Cortes la aprobaron el 31 de octubre, el pueblo la ratificó en referéndum el 6 de diciembre, el Rey la sancionó el 27 y se publicó en el BOE el 29 de diciembre de 1978, día en que entró en vigor.',
      r: 'CE, preámbulo y disp. final',
    },
    {
      q: '¿Cuántos artículos tiene la Constitución Española?',
      o: ['159', '169', '179', '196'],
      c: 1,
      e: 'La CE tiene 169 artículos, repartidos en un Título Preliminar y diez títulos.',
      r: 'CE',
    },
    {
      q: 'Según el artículo 1.1 de la Constitución, son valores superiores del ordenamiento jurídico:',
      o: [
        'La libertad, la justicia, la igualdad y el pluralismo político',
        'La libertad, la igualdad, la seguridad jurídica y el pluralismo político',
        'La justicia, la solidaridad, la igualdad y la legalidad',
        'La dignidad, la libertad, la justicia y la solidaridad',
      ],
      c: 0,
      e: 'El art. 1.1 enumera cuatro valores superiores: libertad, justicia, igualdad y pluralismo político. La seguridad jurídica es un principio del art. 9.3, no un valor superior.',
      r: 'Art. 1.1 CE',
    },
    {
      q: 'La forma política del Estado español es:',
      o: ['La Monarquía constitucional', 'El Estado autonómico', 'La Monarquía parlamentaria', 'La Monarquía hereditaria'],
      c: 2,
      e: 'Art. 1.3: «La forma política del Estado español es la Monarquía parlamentaria».',
      r: 'Art. 1.3 CE',
    },
    {
      q: 'Según la Constitución, la soberanía nacional reside en:',
      o: ['Las Cortes Generales', 'El pueblo español', 'La Nación española', 'El Rey'],
      c: 1,
      e: 'Art. 1.2: «La soberanía nacional reside en el pueblo español, del que emanan los poderes del Estado».',
      r: 'Art. 1.2 CE',
    },
    {
      q: '¿Cuál de los siguientes principios NO figura en el artículo 9.3 de la Constitución?',
      o: ['La jerarquía normativa', 'La publicidad de las normas', 'La interdicción de la arbitrariedad de los poderes públicos', 'La eficacia'],
      c: 3,
      e: 'La eficacia es un principio de actuación de la Administración (art. 103.1). El art. 9.3 garantiza legalidad, jerarquía normativa, publicidad de las normas, irretroactividad de las disposiciones sancionadoras no favorables o restrictivas de derechos individuales, seguridad jurídica, responsabilidad e interdicción de la arbitrariedad.',
      r: 'Art. 9.3 CE',
    },
    {
      q: 'El artículo 9.3 de la Constitución garantiza la irretroactividad de:',
      o: [
        'Todas las leyes',
        'Las disposiciones sancionadoras no favorables o restrictivas de derechos individuales',
        'Las normas tributarias',
        'Las sentencias judiciales firmes',
      ],
      c: 1,
      e: 'Solo se garantiza la irretroactividad de las disposiciones sancionadoras no favorables o restrictivas de derechos individuales.',
      r: 'Art. 9.3 CE',
    },
    {
      q: '¿Qué artículo de la Constitución se refiere a los partidos políticos?',
      o: ['Art. 6', 'Art. 7', 'Art. 22', 'Art. 23'],
      c: 0,
      e: 'Art. 6: los partidos políticos expresan el pluralismo político y son instrumento fundamental para la participación política. El art. 7 trata de los sindicatos y las asociaciones empresariales.',
      r: 'Art. 6 CE',
    },
    {
      q: 'Según el artículo 3 de la Constitución, respecto al castellano todos los españoles tienen:',
      o: [
        'El derecho a conocerlo y el deber de usarlo',
        'El deber de conocerlo y el derecho a usarlo',
        'El deber de conocerlo y de usarlo',
        'Solo el derecho a usarlo',
      ],
      c: 1,
      e: 'Art. 3.1: el castellano es la lengua española oficial del Estado; todos los españoles tienen el deber de conocerla y el derecho a usarla.',
      r: 'Art. 3.1 CE',
    },
    {
      q: 'Según la Constitución, los españoles son mayores de edad a los:',
      o: ['16 años', '21 años', '18 años', '14 años'],
      c: 2,
      e: 'Art. 12: los españoles son mayores de edad a los dieciocho años.',
      r: 'Art. 12 CE',
    },
    {
      q: 'La Sección 1ª del Capítulo II del Título I, «De los derechos fundamentales y de las libertades públicas», comprende los artículos:',
      o: ['14 a 29', '15 a 29', '15 a 38', '10 a 29'],
      c: 1,
      e: 'La Sección 1ª abarca los arts. 15 a 29. El art. 14 (igualdad) está en el Capítulo II pero fuera de las secciones; la Sección 2ª va del 30 al 38.',
      r: 'Título I, Cap. II CE',
    },
    {
      q: 'El plazo máximo de la detención preventiva es de:',
      o: ['24 horas', '48 horas', '72 horas', '96 horas'],
      c: 2,
      e: 'Art. 17.2: la detención preventiva no podrá durar más del tiempo estrictamente necesario y, en todo caso, en el plazo máximo de setenta y dos horas el detenido deberá ser puesto en libertad o a disposición de la autoridad judicial.',
      r: 'Art. 17.2 CE',
    },
    {
      q: 'El secuestro de publicaciones, grabaciones y otros medios de información solo podrá acordarse:',
      o: ['Por resolución judicial', 'Por orden del Ministerio del Interior', 'Por acuerdo del Consejo de Ministros', 'Durante el estado de alarma'],
      c: 0,
      e: 'Art. 20.5: solo podrá acordarse el secuestro de publicaciones, grabaciones y otros medios de información en virtud de resolución judicial.',
      r: 'Art. 20.5 CE',
    },
    {
      q: 'Para las reuniones en lugares de tránsito público y las manifestaciones, la Constitución exige:',
      o: ['Autorización previa de la autoridad', 'Comunicación previa a la autoridad', 'Inscripción en un registro', 'Autorización judicial'],
      c: 1,
      e: 'Art. 21.2: se dará comunicación previa a la autoridad, que solo podrá prohibirlas cuando existan razones fundadas de alteración del orden público, con peligro para personas o bienes.',
      r: 'Art. 21.2 CE',
    },
    {
      q: 'Las asociaciones deberán inscribirse en un registro:',
      o: ['Para adquirir personalidad jurídica', 'A los solos efectos de publicidad', 'Para poder recibir subvenciones', 'Solo si tienen fines políticos'],
      c: 1,
      e: 'Art. 22.3: las asociaciones deberán inscribirse en un registro a los solos efectos de publicidad. Las secretas y las de carácter paramilitar están prohibidas (22.5).',
      r: 'Art. 22.3 CE',
    },
    {
      q: '¿Qué derechos pueden protegerse mediante el recurso de amparo ante el Tribunal Constitucional?',
      o: [
        'Todos los derechos del Título I',
        'Los arts. 14 a 38',
        'El art. 14, la Sección 1ª del Capítulo II del Título I y la objeción de conciencia del art. 30',
        'Solo los derechos de la Sección 1ª del Capítulo II',
      ],
      c: 2,
      e: 'Art. 53.2: cualquier ciudadano podrá recabar la tutela del art. 14 y de la Sección 1ª del Cap. II ante los tribunales ordinarios por un procedimiento preferente y sumario y, en su caso, mediante el recurso de amparo. Este último recurso también es aplicable a la objeción de conciencia del art. 30.',
      r: 'Art. 53.2 CE',
    },
    {
      q: 'El derecho a disfrutar de una vivienda digna y adecuada se encuentra en:',
      o: [
        'La Sección 1ª del Capítulo II del Título I',
        'La Sección 2ª del Capítulo II del Título I',
        'El Capítulo III del Título I',
        'El Título Preliminar',
      ],
      c: 2,
      e: 'El derecho a la vivienda está en el art. 47, dentro del Cap. III del Título I (principios rectores de la política social y económica, arts. 39 a 52).',
      r: 'Art. 47 CE',
    },
    {
      q: 'El derecho a la educación (art. 27) se ubica en:',
      o: [
        'La Sección 1ª del Capítulo II del Título I',
        'La Sección 2ª del Capítulo II del Título I',
        'El Capítulo III del Título I',
        'El Capítulo I del Título I',
      ],
      c: 0,
      e: 'El art. 27 está en la Sección 1ª (arts. 15 a 29), por lo que es un derecho fundamental protegido por el recurso de amparo.',
      r: 'Art. 27 CE',
    },
    {
      q: 'El deber de trabajar y el derecho al trabajo (art. 35) se ubican en:',
      o: [
        'La Sección 1ª del Capítulo II del Título I',
        'La Sección 2ª del Capítulo II del Título I',
        'El Capítulo III del Título I',
        'El Título VII',
      ],
      c: 1,
      e: 'El art. 35 está en la Sección 2ª (arts. 30 a 38): derechos y deberes de los ciudadanos. No está protegido por el recurso de amparo.',
      r: 'Art. 35 CE',
    },
    {
      q: 'El estado de alarma será declarado:',
      o: [
        'Por el Congreso, por mayoría absoluta',
        'Por el Gobierno, mediante decreto acordado en Consejo de Ministros, por un plazo máximo de 15 días',
        'Por el Gobierno, previa autorización del Congreso, por un plazo máximo de 30 días',
        'Por el Rey, a propuesta del Presidente del Gobierno',
      ],
      c: 1,
      e: 'Art. 116.2: el Gobierno lo declara mediante decreto acordado en Consejo de Ministros por un plazo máximo de 15 días, dando cuenta al Congreso, sin cuya autorización no podrá prorrogarse.',
      r: 'Art. 116.2 CE',
    },
    {
      q: 'La duración del estado de excepción no podrá exceder de:',
      o: ['15 días, prorrogables por otros 15', '30 días, prorrogables por otro plazo igual', '60 días', '3 meses'],
      c: 1,
      e: 'Art. 116.3: el estado de excepción lo declara el Gobierno, previa autorización del Congreso, y su duración no podrá exceder de 30 días, prorrogables por otro plazo igual.',
      r: 'Art. 116.3 CE',
    },
    {
      q: 'El estado de sitio es declarado:',
      o: [
        'Por el Gobierno, dando cuenta al Congreso',
        'Por el Congreso, por mayoría simple',
        'Por el Congreso, por mayoría absoluta, a propuesta exclusiva del Gobierno',
        'Por las Cortes Generales en sesión conjunta',
      ],
      c: 2,
      e: 'Art. 116.4: el estado de sitio será declarado por la mayoría absoluta del Congreso de los Diputados, a propuesta exclusiva del Gobierno.',
      r: 'Art. 116.4 CE',
    },
    {
      q: '¿Cuál de los siguientes derechos NO puede suspenderse en el estado de excepción según el artículo 55.1?',
      o: ['La libertad de circulación (art. 19)', 'El derecho de reunión (art. 21)', 'El derecho a la vida (art. 15)', 'La inviolabilidad del domicilio (art. 18.2)'],
      c: 2,
      e: 'El art. 55.1 permite suspender, entre otros, los arts. 17, 18.2 y 18.3, 19, 20.1 a) y d), 20.5, 21, 28.2 y 37.2. El derecho a la vida no figura en esa lista.',
      r: 'Art. 55.1 CE',
    },
    {
      q: 'La aprobación, modificación o derogación de las leyes orgánicas exige:',
      o: [
        'Mayoría de tres quintos de cada Cámara',
        'Mayoría absoluta del Congreso en una votación final sobre el conjunto del proyecto',
        'Mayoría absoluta de ambas Cámaras',
        'Mayoría simple del Congreso y ratificación del Senado',
      ],
      c: 1,
      e: 'Art. 81.2: exigirá mayoría absoluta del Congreso, en una votación final sobre el conjunto del proyecto.',
      r: 'Art. 81.2 CE',
    },
    {
      q: '¿Cuántas disposiciones transitorias tiene la Constitución?',
      o: ['4', '9', '1', '10'],
      c: 1,
      e: 'La CE tiene 4 disposiciones adicionales, 9 transitorias, 1 derogatoria y 1 final.',
      r: 'CE',
    },
    {
      q: 'Según el artículo 10.2, las normas relativas a los derechos fundamentales se interpretarán de conformidad con:',
      o: [
        'La jurisprudencia del Tribunal Supremo',
        'La Declaración Universal de Derechos Humanos y los tratados y acuerdos internacionales sobre las mismas materias ratificados por España',
        'El Derecho de la Unión Europea exclusivamente',
        'Las leyes orgánicas que los desarrollen',
      ],
      c: 1,
      e: 'Art. 10.2: se interpretarán de conformidad con la Declaración Universal de Derechos Humanos y los tratados y acuerdos internacionales sobre las mismas materias ratificados por España.',
      r: 'Art. 10.2 CE',
    },
    {
      q: 'Según el artículo 13.2, los extranjeros podrán ser titulares del derecho de sufragio activo y pasivo:',
      o: [
        'En todas las elecciones, si residen legalmente en España',
        'En las elecciones municipales, atendiendo a criterios de reciprocidad, por tratado o ley',
        'Solo en las elecciones al Parlamento Europeo',
        'En ningún caso',
      ],
      c: 1,
      e: 'Art. 13.2 (reformado en 1992): solo los españoles son titulares de los derechos del art. 23, salvo lo que, atendiendo a criterios de reciprocidad, pueda establecerse por tratado o ley para el sufragio activo y pasivo en las elecciones municipales.',
      r: 'Art. 13.2 CE',
    },
    {
      q: 'Según el artículo 4.1, en la bandera de España la franja amarilla es:',
      o: ['De igual anchura que cada una de las rojas', 'De doble anchura que cada una de las rojas', 'De triple anchura que cada una de las rojas', 'De la mitad de anchura que las rojas juntas'],
      c: 1,
      e: 'Art. 4.1: la bandera está formada por tres franjas horizontales, roja, amarilla y roja, siendo la amarilla de doble anchura que cada una de las rojas.',
      r: 'Art. 4.1 CE',
    },
  ],
};
