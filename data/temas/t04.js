// Tema 4. El Poder Judicial. El Consejo General del Poder Judicial. El Tribunal Supremo.
// Fuentes: CE (Título VI, arts. 117 a 127) y LO 6/1985, del Poder Judicial.
// Nota: la LO 1/2025 sustituye los juzgados unipersonales por Tribunales de Instancia. Las preguntas
// de aquí se ciñen a la Constitución y a lo que no cambia; revisar con la convocatoria.

export default {
  esquema: `
<h3>Principios (art. 117)</h3>
<ul>
  <li>La justicia <b>emana del pueblo</b> y se administra en <b>nombre del Rey</b>.</li>
  <li>Jueces y Magistrados: <b>independientes, inamovibles, responsables</b> y sometidos únicamente al <b>imperio de la ley</b>.</li>
  <li><b>Unidad jurisdiccional</b>. Prohibidos los <b>Tribunales de excepción</b>.</li>
  <li>Jueces y Magistrados solo pueden ser separados, suspendidos, trasladados o jubilados por las causas y con las garantías de la ley.</li>
</ul>

<h3>Garantías (arts. 118 a 121)</h3>
<ul>
  <li>Obligación de cumplir las sentencias y resoluciones firmes (art. 118).</li>
  <li><b>Justicia gratuita</b> cuando lo disponga la ley y, en todo caso, para quien acredite insuficiencia de recursos (art. 119).</li>
  <li>Actuaciones <b>públicas</b>; procedimiento <b>predominantemente oral</b>, sobre todo en lo criminal; sentencias <b>motivadas</b> y pronunciadas en audiencia pública (art. 120).</li>
  <li>Los daños por <b>error judicial</b> o por funcionamiento anormal de la Justicia se indemnizan a cargo del <b>Estado</b> (art. 121).</li>
</ul>

<h3>Consejo General del Poder Judicial (art. 122)</h3>
<ul>
  <li><b>Órgano de gobierno</b> del Poder Judicial. Lo regula la <b>LO 6/1985</b>, del Poder Judicial.</li>
  <li>Lo integran el <b>Presidente del Tribunal Supremo</b>, que lo preside, y <b>20 miembros</b> nombrados por el Rey por <b>5 años</b>:
    <ul>
      <li><b>12</b> entre Jueces y Magistrados de todas las categorías judiciales.</li>
      <li><b>4</b> a propuesta del <b>Congreso</b> y <b>4</b> a propuesta del <b>Senado</b>, por <b>3/5</b>, entre abogados y otros juristas con más de <b>15 años</b> de ejercicio.</li>
    </ul>
  </li>
</ul>

<h3>Tribunal Supremo (art. 123)</h3>
<ul>
  <li>Sede en <b>Madrid</b>, jurisdicción en toda España. Órgano jurisdiccional <b>superior en todos los órdenes</b>, salvo en materia de garantías constitucionales (que corresponde al TC).</li>
  <li>Su <b>Presidente</b> lo nombra el Rey a propuesta del <b>CGPJ</b>.</li>
  <li>Cinco Salas: <b>1ª Civil</b>, <b>2ª Penal</b>, <b>3ª Contencioso-administrativo</b>, <b>4ª Social</b> y <b>5ª Militar</b>.</li>
</ul>

<h3>Ministerio Fiscal (art. 124)</h3>
<ul>
  <li>Promueve la acción de la justicia en defensa de la legalidad, los derechos de los ciudadanos y el interés público.</li>
  <li>Principios: <b>unidad de actuación</b> y <b>dependencia jerárquica</b>, con sujeción a la <b>legalidad</b> e <b>imparcialidad</b>.</li>
  <li><b>Fiscal General del Estado</b>: lo nombra el Rey a propuesta del <b>Gobierno</b>, oído el <b>CGPJ</b>.</li>
</ul>

<h3>Otras previsiones</h3>
<ul>
  <li><b>Art. 125</b>: los ciudadanos pueden ejercer la <b>acción popular</b> y participar en el <b>Jurado</b>; también en los tribunales consuetudinarios y tradicionales.</li>
  <li><b>Art. 126</b>: la <b>policía judicial</b> depende de los Jueces, Tribunales y Ministerio Fiscal.</li>
  <li><b>Art. 127</b>: los Jueces, Magistrados y Fiscales en activo no pueden desempeñar otros cargos públicos ni pertenecer a <b>partidos políticos o sindicatos</b>.</li>
  <li><b>Art. 152.1</b>: un <b>Tribunal Superior de Justicia</b> culmina la organización judicial en el territorio de cada Comunidad Autónoma.</li>
</ul>
<p class="nota">Salas del Supremo, por orden: <b>Ci-Pe-Co-So-Mi</b> (Civil, Penal, Contencioso, Social, Militar).</p>
`,

  claves: [
    { f: 'Características de Jueces y Magistrados según el art. 117', b: 'Independientes, inamovibles, responsables y sometidos únicamente al imperio de la ley', r: 'Art. 117.1' },
    { f: 'Composición del CGPJ', b: 'Presidente del TS + 20 miembros nombrados por el Rey', r: 'Art. 122.3' },
    { f: 'Mandato del CGPJ', b: '5 años', r: 'Art. 122.3' },
    { f: 'Vocales del CGPJ de origen judicial', b: '12, entre Jueces y Magistrados de todas las categorías', r: 'Art. 122.3' },
    { f: 'Vocales del CGPJ propuestos por las Cámaras', b: '4 por el Congreso y 4 por el Senado, por 3/5, entre juristas con más de 15 años de ejercicio', r: 'Art. 122.3' },
    { f: 'Quién propone al Presidente del Tribunal Supremo', b: 'El CGPJ (lo nombra el Rey)', r: 'Art. 123.2' },
    { f: 'Nombramiento del Fiscal General del Estado', b: 'El Rey, a propuesta del Gobierno, oído el CGPJ', r: 'Art. 124.4' },
    { f: 'Principios del Ministerio Fiscal', b: 'Unidad de actuación y dependencia jerárquica; legalidad e imparcialidad', r: 'Art. 124.2' },
    { f: 'Salas del Tribunal Supremo', b: '1ª Civil, 2ª Penal, 3ª Contencioso-administrativo, 4ª Social, 5ª Militar', r: 'LOPJ' },
    { f: 'Ley Orgánica del Poder Judicial', b: 'LO 6/1985, de 1 de julio', r: 'LOPJ' },
    { f: 'Quién paga la indemnización por error judicial', b: 'El Estado', r: 'Art. 121' },
    { f: 'Órgano que culmina la organización judicial en cada Comunidad Autónoma', b: 'El Tribunal Superior de Justicia', r: 'Art. 152.1' },
  ],

  preguntas: [
    {
      q: 'Según el artículo 117.1, la justicia emana del pueblo y se administra:',
      o: ['En nombre del Estado', 'En nombre del Rey', 'En nombre del pueblo español', 'En nombre de la ley'],
      c: 1,
      e: 'Art. 117.1: la justicia emana del pueblo y se administra en nombre del Rey por Jueces y Magistrados integrantes del poder judicial.',
      r: 'Art. 117.1 CE',
    },
    {
      q: 'Según la Constitución, los Jueces y Magistrados son:',
      o: [
        'Independientes, inamovibles, responsables y sometidos únicamente al imperio de la ley',
        'Independientes, imparciales, irresponsables y sometidos a la ley',
        'Independientes, inamovibles e inviolables',
        'Imparciales y sometidos al Consejo General del Poder Judicial',
      ],
      c: 0,
      e: 'Art. 117.1: independientes, inamovibles, responsables y sometidos únicamente al imperio de la ley.',
      r: 'Art. 117.1 CE',
    },
    {
      q: 'Respecto a los Tribunales de excepción, la Constitución:',
      o: ['Los permite en estado de sitio', 'Los prohíbe', 'Los permite si los crea una ley orgánica', 'Los permite en el ámbito militar'],
      c: 1,
      e: 'Art. 117.6: se prohíben los Tribunales de excepción.',
      r: 'Art. 117.6 CE',
    },
    {
      q: 'La justicia será gratuita:',
      o: [
        'Siempre',
        'Cuando así lo disponga la ley y, en todo caso, respecto de quienes acrediten insuficiencia de recursos para litigar',
        'Solo en el orden penal',
        'Solo para los funcionarios públicos',
      ],
      c: 1,
      e: 'Art. 119: la justicia será gratuita cuando así lo disponga la ley y, en todo caso, respecto de quienes acrediten insuficiencia de recursos para litigar.',
      r: 'Art. 119 CE',
    },
    {
      q: 'Según el artículo 120.2, el procedimiento será predominantemente oral:',
      o: ['Sobre todo en materia civil', 'Sobre todo en materia criminal', 'Solo en materia laboral', 'En todos los órdenes por igual'],
      c: 1,
      e: 'Art. 120.2: el procedimiento será predominantemente oral, sobre todo en materia criminal.',
      r: 'Art. 120.2 CE',
    },
    {
      q: 'Los daños causados por error judicial darán derecho a una indemnización a cargo de:',
      o: ['El juez responsable', 'El Consejo General del Poder Judicial', 'El Estado', 'La Comunidad Autónoma'],
      c: 2,
      e: 'Art. 121: los daños causados por error judicial, así como los que sean consecuencia del funcionamiento anormal de la Administración de Justicia, darán derecho a una indemnización a cargo del Estado.',
      r: 'Art. 121 CE',
    },
    {
      q: 'El Consejo General del Poder Judicial está integrado por:',
      o: [
        'El Presidente del Tribunal Supremo y 20 miembros',
        'El Ministro de Justicia y 20 miembros',
        '12 Jueces y 8 juristas, sin Presidente',
        'El Presidente del Tribunal Supremo y 12 miembros',
      ],
      c: 0,
      e: 'Art. 122.3: el CGPJ estará integrado por el Presidente del Tribunal Supremo, que lo presidirá, y por veinte miembros nombrados por el Rey por un período de cinco años.',
      r: 'Art. 122.3 CE',
    },
    {
      q: 'Los miembros del Consejo General del Poder Judicial son nombrados por un período de:',
      o: ['4 años', '5 años', '6 años', '9 años'],
      c: 1,
      e: 'Art. 122.3: por un período de cinco años.',
      r: 'Art. 122.3 CE',
    },
    {
      q: '¿Cuántos vocales del CGPJ se eligen entre Jueces y Magistrados de todas las categorías judiciales?',
      o: ['8', '10', '12', '20'],
      c: 2,
      e: 'Art. 122.3: doce entre Jueces y Magistrados de todas las categorías judiciales; cuatro a propuesta del Congreso y cuatro a propuesta del Senado.',
      r: 'Art. 122.3 CE',
    },
    {
      q: 'Los 8 vocales del CGPJ propuestos por las Cámaras se eligen entre abogados y otros juristas de reconocida competencia con más de:',
      o: ['10 años de ejercicio', '12 años de ejercicio', '15 años de ejercicio', '20 años de ejercicio'],
      c: 2,
      e: 'Art. 122.3: elegidos en ambos casos por mayoría de tres quintos de sus miembros, entre abogados y otros juristas, todos ellos de reconocida competencia y con más de quince años de ejercicio en su profesión.',
      r: 'Art. 122.3 CE',
    },
    {
      q: 'El Presidente del Tribunal Supremo será nombrado por el Rey a propuesta de:',
      o: ['El Gobierno', 'El Congreso de los Diputados', 'El Consejo General del Poder Judicial', 'El Ministro de Justicia'],
      c: 2,
      e: 'Art. 123.2: será nombrado por el Rey, a propuesta del Consejo General del Poder Judicial, en la forma que determine la ley.',
      r: 'Art. 123.2 CE',
    },
    {
      q: 'El Tribunal Supremo es el órgano jurisdiccional superior en todos los órdenes:',
      o: [
        'Sin excepción',
        'Salvo lo dispuesto en materia de garantías constitucionales',
        'Salvo en el orden militar',
        'Salvo en lo relativo a las Comunidades Autónomas',
      ],
      c: 1,
      e: 'Art. 123.1: el Tribunal Supremo, con jurisdicción en toda España, es el órgano jurisdiccional superior en todos los órdenes, salvo lo dispuesto en materia de garantías constitucionales.',
      r: 'Art. 123.1 CE',
    },
    {
      q: 'El Fiscal General del Estado será nombrado por el Rey:',
      o: [
        'A propuesta del CGPJ, oído el Gobierno',
        'A propuesta del Gobierno, oído el Consejo General del Poder Judicial',
        'A propuesta del Congreso, por mayoría de 3/5',
        'A propuesta del Ministro de Justicia, oído el Tribunal Supremo',
      ],
      c: 1,
      e: 'Art. 124.4: el Fiscal General del Estado será nombrado por el Rey, a propuesta del Gobierno, oído el Consejo General del Poder Judicial.',
      r: 'Art. 124.4 CE',
    },
    {
      q: 'El Ministerio Fiscal ejerce sus funciones conforme a los principios de:',
      o: [
        'Independencia e inamovilidad',
        'Unidad de actuación y dependencia jerárquica, con sujeción a los de legalidad e imparcialidad',
        'Jerarquía, descentralización y coordinación',
        'Oportunidad y discrecionalidad',
      ],
      c: 1,
      e: 'Art. 124.2: por medio de órganos propios conforme a los principios de unidad de actuación y dependencia jerárquica y con sujeción, en todo caso, a los de legalidad e imparcialidad.',
      r: 'Art. 124.2 CE',
    },
    {
      q: 'La Sala Tercera del Tribunal Supremo es la de:',
      o: ['Lo Penal', 'Lo Social', 'Lo Contencioso-administrativo', 'Lo Civil'],
      c: 2,
      e: 'Salas del TS: Primera, de lo Civil; Segunda, de lo Penal; Tercera, de lo Contencioso-administrativo; Cuarta, de lo Social; Quinta, de lo Militar.',
      r: 'Art. 55 LOPJ',
    },
    {
      q: 'La Sala Cuarta del Tribunal Supremo es la de:',
      o: ['Lo Social', 'Lo Militar', 'Lo Contencioso-administrativo', 'Lo Penal'],
      c: 0,
      e: 'La Sala Cuarta es la de lo Social. La Quinta es la de lo Militar.',
      r: 'Art. 55 LOPJ',
    },
    {
      q: 'Los ciudadanos podrán ejercer la acción popular y participar en la Administración de Justicia mediante:',
      o: ['El Jurado', 'El Ministerio Fiscal', 'El Defensor del Pueblo', 'Los Juzgados de Paz exclusivamente'],
      c: 0,
      e: 'Art. 125: los ciudadanos podrán ejercer la acción popular y participar en la Administración de Justicia mediante la institución del Jurado, así como en los Tribunales consuetudinarios y tradicionales.',
      r: 'Art. 125 CE',
    },
    {
      q: 'Los Jueces, Magistrados y Fiscales, mientras se hallen en activo:',
      o: [
        'Pueden pertenecer a partidos políticos pero no a sindicatos',
        'No podrán desempeñar otros cargos públicos ni pertenecer a partidos políticos o sindicatos',
        'Pueden ser candidatos en elecciones municipales',
        'Pueden pertenecer a sindicatos pero no a partidos políticos',
      ],
      c: 1,
      e: 'Art. 127.1: no podrán desempeñar otros cargos públicos ni pertenecer a partidos políticos o sindicatos. La ley establecerá el sistema y modalidades de asociación profesional.',
      r: 'Art. 127.1 CE',
    },
    {
      q: 'La policía judicial depende, en sus funciones de averiguación del delito, de:',
      o: ['El Ministerio del Interior exclusivamente', 'Los Jueces, de los Tribunales y del Ministerio Fiscal', 'El Consejo General del Poder Judicial', 'Las Comunidades Autónomas'],
      c: 1,
      e: 'Art. 126: la policía judicial depende de los Jueces, de los Tribunales y del Ministerio Fiscal en sus funciones de averiguación del delito y descubrimiento y aseguramiento del delincuente.',
      r: 'Art. 126 CE',
    },
    {
      q: 'La organización judicial en el ámbito territorial de una Comunidad Autónoma culmina en:',
      o: ['La Audiencia Provincial', 'El Tribunal Superior de Justicia', 'La Audiencia Nacional', 'El Tribunal Supremo'],
      c: 1,
      e: 'Art. 152.1: un Tribunal Superior de Justicia, sin perjuicio de la jurisdicción que corresponde al Tribunal Supremo, culminará la organización judicial en el ámbito territorial de la Comunidad Autónoma.',
      r: 'Art. 152.1 CE',
    },
    {
      q: 'La Ley Orgánica del Poder Judicial es la:',
      o: ['LO 2/1979', 'LO 6/1985', 'LO 3/1981', 'LO 5/1985'],
      c: 1,
      e: 'LO 6/1985, de 1 de julio, del Poder Judicial. La LO 2/1979 es la del TC, la LO 3/1981 la del Defensor del Pueblo y la LO 5/1985 la del Régimen Electoral General.',
      r: 'LOPJ',
    },
  ],
};
