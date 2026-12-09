// Tema 3. Las Cortes Generales. El Defensor del Pueblo.
// Fuentes: CE (Título III, arts. 66 a 96; art. 54) y LO 3/1981, del Defensor del Pueblo.

export default {
  esquema: `
<h3>Las Cortes Generales (art. 66)</h3>
<ul>
  <li>Representan al pueblo español. Las forman el <b>Congreso</b> y el <b>Senado</b> (bicameralismo imperfecto: predomina el Congreso).</li>
  <li>Funciones: potestad <b>legislativa</b>, aprobar los <b>Presupuestos</b> y <b>controlar</b> la acción del Gobierno. Son <b>inviolables</b>.</li>
  <li>Nadie puede ser miembro de las dos Cámaras a la vez. Los parlamentarios <b>no están ligados por mandato imperativo</b> (art. 67).</li>
</ul>

<h3>Congreso (art. 68)</h3>
<ul>
  <li>Entre <b>300 y 400</b> Diputados (la LOREG fija <b>350</b>). Elegidos por <b>4 años</b>.</li>
  <li>Circunscripción: la <b>provincia</b>. <b>Ceuta y Melilla</b>: 1 Diputado cada una.</li>
  <li>Elecciones entre <b>30 y 60 días</b> desde el fin del mandato. El Congreso electo se convoca en los <b>25 días</b> siguientes a las elecciones.</li>
</ul>

<h3>Senado (art. 69)</h3>
<ul>
  <li>Cámara de <b>representación territorial</b>. <b>4 años</b>.</li>
  <li><b>4</b> Senadores por provincia.</li>
  <li>Islas: <b>3</b> para Gran Canaria, Mallorca y Tenerife; <b>1</b> para Ibiza, Formentera, Menorca, Fuerteventura, La Gomera, El Hierro, Lanzarote y La Palma. Desde la reforma constitucional de <b>mayo de 2026</b>, Ibiza y Formentera son circunscripciones separadas (antes elegían uno entre las dos); se aplica desde las siguientes elecciones al Senado.</li>
  <li><b>Ceuta y Melilla</b>: 2 Senadores cada una.</li>
  <li>Las CCAA designan <b>1</b> Senador y otro más por cada <b>millón de habitantes</b>.</li>
</ul>

<h3>Estatuto de los parlamentarios (art. 71)</h3>
<ul>
  <li><b>Inviolabilidad</b>: por las opiniones manifestadas en el ejercicio de sus funciones.</li>
  <li><b>Inmunidad</b>: solo pueden ser detenidos en caso de flagrante delito; para inculparlos o procesarlos hace falta autorización de su Cámara (<b>suplicatorio</b>).</li>
  <li><b>Aforamiento</b>: los juzga la <b>Sala de lo Penal del Tribunal Supremo</b>.</li>
</ul>

<h3>Funcionamiento</h3>
<ul>
  <li><b>Periodos de sesiones</b>: <b>septiembre a diciembre</b> y <b>febrero a junio</b>. Sesiones extraordinarias a petición del Gobierno, de la Diputación Permanente o de la mayoría absoluta de cualquiera de las Cámaras (art. 73).</li>
  <li><b>Diputación Permanente</b>: mínimo <b>21</b> miembros; la preside el Presidente de la Cámara (art. 78).</li>
  <li>Para adoptar acuerdos, las Cámaras deben estar reunidas reglamentariamente y con <b>asistencia de la mayoría de sus miembros</b>; los acuerdos se aprueban por <b>mayoría de los presentes</b>. El voto es <b>personal e indelegable</b> (art. 79).</li>
  <li>Reglamentos de las Cámaras: <b>mayoría absoluta</b> en una votación final sobre su totalidad (art. 72).</li>
</ul>

<h3>Elaboración de las leyes</h3>
<ul>
  <li><b>Iniciativa (art. 87)</b>: Gobierno, Congreso, Senado, Asambleas de las CCAA y <b>iniciativa popular</b> (mínimo <b>500.000 firmas</b>). La iniciativa popular no cabe en materias de ley orgánica, tributarias, internacionales ni en la prerrogativa de gracia.</li>
  <li><b>Senado (art. 90)</b>: tiene <b>2 meses</b> para vetar (por <b>mayoría absoluta</b>) o introducir enmiendas; 20 días naturales si es urgente.</li>
  <li>El Congreso levanta el veto por <b>mayoría absoluta</b>, o por <b>mayoría simple</b> pasados 2 meses desde su interposición.</li>
  <li>El Rey <b>sanciona</b> las leyes en <b>15 días</b> (art. 91).</li>
  <li><b>Decretos legislativos (art. 82)</b>: ley de bases para los textos articulados; ley ordinaria para los textos refundidos.</li>
  <li><b>Decretos-leyes (art. 86)</b>: extraordinaria y urgente necesidad; el Congreso los convalida o deroga en <b>30 días</b>.</li>
  <li><b>Referéndum consultivo (art. 92)</b>: lo convoca el Rey, a propuesta del Presidente del Gobierno, previamente autorizada por el Congreso.</li>
</ul>

<h3>Defensor del Pueblo (art. 54 y LO 3/1981)</h3>
<ul>
  <li><b>Alto comisionado de las Cortes Generales</b> para la defensa de los derechos del Título I; supervisa la actividad de la Administración.</li>
  <li>Elegido por las Cortes para <b>5 años</b>: <b>3/5 del Congreso</b> y ratificación por la misma mayoría del Senado en <b>20 días</b>.</li>
  <li>Tiene <b>2 Adjuntos</b> (primero y segundo).</li>
  <li>Quejas: gratuitas, sin abogado ni procurador, en el plazo de <b>1 año</b> desde que se conocen los hechos.</li>
  <li>Presenta un <b>informe anual</b> a las Cortes. Puede interponer recursos de <b>inconstitucionalidad</b> y de <b>amparo</b>.</li>
</ul>
`,

  claves: [
    { f: 'Número de Diputados según la Constitución', b: 'Mínimo 300 y máximo 400 (la LOREG fija 350)', r: 'Art. 68.1' },
    { f: 'Diputados de Ceuta y Melilla', b: '1 cada una', r: 'Art. 68.2' },
    { f: 'Senadores por provincia', b: '4', r: 'Art. 69.2' },
    { f: 'Senadores de Gran Canaria, Mallorca y Tenerife', b: '3 cada una', r: 'Art. 69.3' },
    { f: 'Senadores de Ceuta y Melilla', b: '2 cada una', r: 'Art. 69.4' },
    { f: 'Senadores designados por las Comunidades Autónomas', b: '1, más otro por cada millón de habitantes', r: 'Art. 69.5' },
    { f: 'Plazo para celebrar elecciones desde el fin del mandato', b: 'Entre 30 y 60 días', r: 'Art. 68.6' },
    { f: 'Periodos ordinarios de sesiones', b: 'Septiembre a diciembre y febrero a junio', r: 'Art. 73.1' },
    { f: 'Mínimo de miembros de la Diputación Permanente', b: '21', r: 'Art. 78.1' },
    { f: 'Firmas para la iniciativa legislativa popular', b: 'No menos de 500.000', r: 'Art. 87.3' },
    { f: 'Plazo del Senado para vetar o enmendar un proyecto', b: '2 meses (20 días naturales si es urgente)', r: 'Art. 90.2-3' },
    { f: 'Mayoría para que el Senado apruebe un veto', b: 'Mayoría absoluta', r: 'Art. 90.2' },
    { f: 'Plazo del Rey para sancionar las leyes', b: '15 días', r: 'Art. 91' },
    { f: 'Plazo para convalidar un decreto-ley', b: '30 días, por el Congreso', r: 'Art. 86.2' },
    { f: 'Mandato del Defensor del Pueblo', b: '5 años', r: 'Art. 54 CE; LO 3/1981' },
    { f: 'Plazo para presentar una queja al Defensor del Pueblo', b: '1 año desde que se conocen los hechos', r: 'Art. 15 LO 3/1981' },
  ],

  preguntas: [
    {
      q: 'Según la Constitución, el Congreso se compone de:',
      o: ['Un mínimo de 300 y un máximo de 400 Diputados', '350 Diputados', 'Un mínimo de 250 y un máximo de 350 Diputados', 'Un máximo de 400 Diputados, sin mínimo'],
      c: 0,
      e: 'Art. 68.1: el Congreso se compone de un mínimo de 300 y un máximo de 400 Diputados. La cifra de 350 la fija la LOREG, no la Constitución.',
      r: 'Art. 68.1 CE',
    },
    {
      q: 'La circunscripción electoral para el Congreso es:',
      o: ['La Comunidad Autónoma', 'La provincia', 'El municipio', 'El partido judicial'],
      c: 1,
      e: 'Art. 68.2: la circunscripción electoral es la provincia. Ceuta y Melilla eligen un Diputado cada una.',
      r: 'Art. 68.2 CE',
    },
    {
      q: '¿Cuántos Senadores elige cada provincia?',
      o: ['2', '3', '4', '5'],
      c: 2,
      e: 'Art. 69.2: en cada provincia se elegirán cuatro Senadores.',
      r: 'Art. 69.2 CE',
    },
    {
      q: '¿Cuántos Senadores eligen Ceuta y Melilla?',
      o: ['1 cada una', '2 cada una', '3 cada una', '4 cada una'],
      c: 1,
      e: 'Art. 69.4: las poblaciones de Ceuta y Melilla elegirán cada una de ellas dos Senadores. Para el Congreso, en cambio, eligen 1 Diputado cada una.',
      r: 'Art. 69.4 CE',
    },
    {
      q: 'Las islas de Gran Canaria, Mallorca y Tenerife eligen:',
      o: ['1 Senador cada una', '2 Senadores cada una', '3 Senadores cada una', '4 Senadores cada una'],
      c: 2,
      e: 'Art. 69.3: a cada una de las islas mayores (Gran Canaria, Mallorca y Tenerife) corresponden tres Senadores, y uno a cada una de las demás islas o agrupaciones.',
      r: 'Art. 69.3 CE',
    },
    {
      q: 'Las Comunidades Autónomas designan:',
      o: [
        'Dos Senadores cada una',
        'Un Senador y otro más por cada millón de habitantes de su territorio',
        'Un Senador por cada 500.000 habitantes',
        'Cuatro Senadores cada una',
      ],
      c: 1,
      e: 'Art. 69.5: las CCAA designarán además un Senador y otro más por cada millón de habitantes de su respectivo territorio.',
      r: 'Art. 69.5 CE',
    },
    {
      q: 'Las elecciones generales tendrán lugar desde la terminación del mandato:',
      o: ['Entre los 15 y 30 días', 'Entre los 30 y 60 días', 'Entre los 45 y 90 días', 'En un plazo máximo de 54 días'],
      c: 1,
      e: 'Art. 68.6: las elecciones tendrán lugar entre los treinta días y sesenta días desde la terminación del mandato. El Congreso electo deberá ser convocado dentro de los veinticinco días siguientes a la celebración de las elecciones.',
      r: 'Art. 68.6 CE',
    },
    {
      q: 'Los periodos ordinarios de sesiones de las Cámaras son:',
      o: [
        'Enero a junio y septiembre a diciembre',
        'Septiembre a diciembre y febrero a junio',
        'Octubre a diciembre y febrero a julio',
        'Todo el año excepto agosto',
      ],
      c: 1,
      e: 'Art. 73.1: las Cámaras se reunirán anualmente en dos periodos ordinarios de sesiones: el primero, de septiembre a diciembre, y el segundo, de febrero a junio.',
      r: 'Art. 73.1 CE',
    },
    {
      q: 'Las Cámaras pueden reunirse en sesiones extraordinarias a petición de:',
      o: [
        'El Rey',
        'El Gobierno, la Diputación Permanente o la mayoría absoluta de los miembros de cualquiera de las Cámaras',
        'Solo el Gobierno',
        'Una décima parte de los Diputados',
      ],
      c: 1,
      e: 'Art. 73.2: a petición del Gobierno, de la Diputación Permanente o de la mayoría absoluta de los miembros de cualquiera de las Cámaras.',
      r: 'Art. 73.2 CE',
    },
    {
      q: 'Las Diputaciones Permanentes estarán compuestas por un mínimo de:',
      o: ['15 miembros', '21 miembros', '25 miembros', '30 miembros'],
      c: 1,
      e: 'Art. 78.1: compuestas por un mínimo de veintiún miembros, que representarán a los grupos parlamentarios en proporción a su importancia numérica.',
      r: 'Art. 78.1 CE',
    },
    {
      q: 'En las causas contra Diputados y Senadores será competente:',
      o: ['La Audiencia Nacional', 'La Sala de lo Penal del Tribunal Supremo', 'El Tribunal Superior de Justicia de su Comunidad', 'El Tribunal Constitucional'],
      c: 1,
      e: 'Art. 71.3: en las causas contra Diputados y Senadores será competente la Sala de lo Penal del Tribunal Supremo.',
      r: 'Art. 71.3 CE',
    },
    {
      q: 'Durante su mandato, los Diputados y Senadores solo podrán ser detenidos:',
      o: ['Con autorización del Tribunal Supremo', 'En caso de flagrante delito', 'Con autorización del Presidente de su Cámara', 'En ningún caso'],
      c: 1,
      e: 'Art. 71.2: gozarán de inmunidad y solo podrán ser detenidos en caso de flagrante delito. No podrán ser inculpados ni procesados sin la previa autorización de la Cámara respectiva.',
      r: 'Art. 71.2 CE',
    },
    {
      q: 'Según el artículo 67.2, los miembros de las Cortes Generales:',
      o: [
        'Están vinculados por las instrucciones de su partido',
        'No estarán ligados por mandato imperativo',
        'Responden ante sus electores',
        'Deben votar según el acuerdo de su grupo parlamentario',
      ],
      c: 1,
      e: 'Art. 67.2: los miembros de las Cortes Generales no estarán ligados por mandato imperativo.',
      r: 'Art. 67.2 CE',
    },
    {
      q: 'La iniciativa legislativa popular exige la presentación de no menos de:',
      o: ['100.000 firmas', '250.000 firmas', '500.000 firmas', '1.000.000 de firmas'],
      c: 2,
      e: 'Art. 87.3: se exigirán no menos de 500.000 firmas acreditadas.',
      r: 'Art. 87.3 CE',
    },
    {
      q: '¿En cuál de estas materias SÍ cabe la iniciativa legislativa popular?',
      o: ['Materias propias de ley orgánica', 'Materias tributarias', 'Prerrogativa de gracia', 'Protección del medio ambiente'],
      c: 3,
      e: 'Art. 87.3: no procede en materias propias de ley orgánica, tributarias o de carácter internacional, ni en lo relativo a la prerrogativa de gracia.',
      r: 'Art. 87.3 CE',
    },
    {
      q: 'El Senado puede oponer su veto a un proyecto de ley aprobado por el Congreso en el plazo de:',
      o: ['20 días naturales', '1 mes', '2 meses', '3 meses'],
      c: 2,
      e: 'Art. 90.2: el Senado, en el plazo de dos meses, puede oponer su veto (por mayoría absoluta) o introducir enmiendas. En los proyectos urgentes el plazo es de 20 días naturales.',
      r: 'Art. 90.2 CE',
    },
    {
      q: 'El veto del Senado puede ser levantado por el Congreso:',
      o: [
        'Solo por mayoría de 3/5',
        'Por mayoría absoluta, o por mayoría simple una vez transcurridos dos meses desde su interposición',
        'Por mayoría simple en cualquier momento',
        'Por mayoría de 2/3',
      ],
      c: 1,
      e: 'Art. 90.2: el proyecto no podrá ser sometido al Rey para sanción sin que el Congreso ratifique por mayoría absoluta el texto inicial, o por mayoría simple una vez transcurridos dos meses desde la interposición del veto.',
      r: 'Art. 90.2 CE',
    },
    {
      q: 'El Rey sancionará las leyes aprobadas por las Cortes Generales en el plazo de:',
      o: ['10 días', '15 días', '20 días', '30 días'],
      c: 1,
      e: 'Art. 91: el Rey sancionará en el plazo de quince días las leyes aprobadas por las Cortes Generales, y las promulgará y ordenará su inmediata publicación.',
      r: 'Art. 91 CE',
    },
    {
      q: 'Los decretos-leyes deberán ser sometidos a debate y votación de totalidad en el Congreso en el plazo de:',
      o: ['15 días', '30 días', '2 meses', '3 meses'],
      c: 1,
      e: 'Art. 86.2: en el plazo de los treinta días siguientes a su promulgación. El Congreso se pronuncia expresamente sobre su convalidación o derogación.',
      r: 'Art. 86.2 CE',
    },
    {
      q: 'La delegación legislativa para formar textos articulados debe otorgarse mediante:',
      o: ['Una ley ordinaria', 'Una ley de bases', 'Una ley orgánica', 'Un decreto-ley'],
      c: 1,
      e: 'Art. 82.2: la delegación se otorga mediante una ley de bases cuando su objeto sea la formación de textos articulados, o por una ley ordinaria cuando se trate de refundir varios textos legales en uno solo.',
      r: 'Art. 82.2 CE',
    },
    {
      q: 'El referéndum consultivo será convocado por:',
      o: [
        'El Presidente del Gobierno, previa autorización del Senado',
        'El Rey, mediante propuesta del Presidente del Gobierno, previamente autorizada por el Congreso',
        'Las Cortes Generales en sesión conjunta',
        'El Rey, a propuesta del Consejo de Estado',
      ],
      c: 1,
      e: 'Art. 92.2: será convocado por el Rey, mediante propuesta del Presidente del Gobierno, previamente autorizada por el Congreso de los Diputados.',
      r: 'Art. 92.2 CE',
    },
    {
      q: 'El Defensor del Pueblo es elegido por un período de:',
      o: ['4 años', '5 años', '6 años', '9 años'],
      c: 1,
      e: 'Art. 54 CE y LO 3/1981: es alto comisionado de las Cortes Generales, designado por estas por un período de cinco años.',
      r: 'Art. 2.1 LO 3/1981',
    },
    {
      q: 'El Defensor del Pueblo es:',
      o: [
        'Un órgano del Gobierno',
        'Un alto comisionado de las Cortes Generales',
        'Un órgano del Poder Judicial',
        'Un organismo autónomo adscrito al Ministerio de Justicia',
      ],
      c: 1,
      e: 'Art. 54: es alto comisionado de las Cortes Generales, designado por estas para la defensa de los derechos del Título I.',
      r: 'Art. 54 CE',
    },
    {
      q: 'El plazo para presentar una queja ante el Defensor del Pueblo es de:',
      o: ['3 meses', '6 meses', '1 año', '2 años'],
      c: 2,
      e: 'Art. 15.1 LO 3/1981: en el plazo máximo de un año, contado a partir del momento en que se tuviera conocimiento de los hechos.',
      r: 'Art. 15.1 LO 3/1981',
    },
    {
      q: 'La designación del Defensor del Pueblo exige en el Congreso una mayoría de:',
      o: ['Mayoría absoluta', 'Tres quintos', 'Dos tercios', 'Mayoría simple'],
      c: 1,
      e: 'Art. 2.4 LO 3/1981: el candidato propuesto será designado cuando obtenga una votación favorable de las tres quintas partes del Congreso y sea ratificado por el Senado, en un plazo máximo de veinte días, por la misma mayoría.',
      r: 'Art. 2.4 LO 3/1981',
    },
    {
      q: '¿Cuántos Adjuntos tiene el Defensor del Pueblo?',
      o: ['1', '2', '3', '4'],
      c: 1,
      e: 'Art. 8 LO 3/1981: estará auxiliado por un Adjunto Primero y un Adjunto Segundo.',
      r: 'Art. 8 LO 3/1981',
    },
  ],
};
