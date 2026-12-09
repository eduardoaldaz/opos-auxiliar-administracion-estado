// Tema 8. La Administración General del Estado.
// Fuente: Ley 40/2015, de 1 de octubre, de Régimen Jurídico del Sector Público (Título I, arts. 54 a 80, y Título II).

export default {
  esquema: `
<h3>Principios (art. 54 Ley 40/2015)</h3>
<ul>
  <li>La AGE actúa con <b>personalidad jurídica única</b> y se organiza según los principios de <b>jerarquía</b>, <b>desconcentración funcional y territorial</b> y <b>coordinación</b>, entre otros.</li>
  <li>Se organiza en <b>Ministerios</b>, a cargo de uno o varios sectores de actividad.</li>
</ul>

<h3>Órganos centrales (art. 55)</h3>
<ul>
  <li><b>Órganos superiores</b>: los <b>Ministros</b> y los <b>Secretarios de Estado</b>.</li>
  <li><b>Órganos directivos</b>:
    <ul>
      <li><b>Subsecretarios</b> y <b>Secretarios generales</b>.</li>
      <li><b>Secretarios generales técnicos</b> y <b>Directores generales</b>.</li>
      <li><b>Subdirectores generales</b>.</li>
    </ul>
  </li>
  <li>Los titulares de órganos superiores y directivos son <b>altos cargos</b>, <b>salvo los Subdirectores generales</b> y asimilados.</li>
  <li>Los órganos superiores y directivos <b>se crean, modifican y suprimen por Real Decreto</b> del Consejo de Ministros.</li>
</ul>

<h3>Nombramientos</h3>
<ul>
  <li><b>Subsecretarios</b> (art. 63): por Real Decreto del Consejo de Ministros, a propuesta del Ministro, entre <b>funcionarios de carrera del Subgrupo A1</b>.</li>
  <li><b>Secretarios generales técnicos</b> (art. 65): con <b>rango de Director general</b>; dependen de la Subsecretaría.</li>
  <li><b>Directores generales</b> (art. 66): por Real Decreto del Consejo de Ministros, a propuesta del Ministro, en principio entre funcionarios de carrera del Subgrupo A1.</li>
  <li><b>Subdirectores generales</b> (art. 67): los nombra y cesa el <b>Ministro, el Secretario de Estado o el Subsecretario</b> del que dependan, entre funcionarios de carrera del Subgrupo A1.</li>
</ul>

<h3>Órganos territoriales (arts. 69 a 80)</h3>
<ul>
  <li><b>Delegados del Gobierno</b> en las Comunidades Autónomas: representan al Gobierno en el territorio y dirigen la Administración del Estado allí (art. 154 CE). Los nombra y separa un <b>Real Decreto del Consejo de Ministros, a propuesta del Presidente del Gobierno</b>. Tienen rango de <b>Subsecretario</b>.</li>
  <li><b>Subdelegados del Gobierno</b> en las provincias: los nombra el <b>Delegado del Gobierno</b>, por libre designación, entre funcionarios de carrera del Subgrupo A1. Nivel de Subdirector general.</li>
  <li><b>Directores insulares</b>: en las islas que lo requieran.</li>
  <li>En las CCAA uniprovinciales, la Delegación del Gobierno asume las funciones de la Subdelegación.</li>
</ul>

<h3>Otros órganos y el exterior</h3>
<ul>
  <li><b>Órganos colegiados</b> (arts. 15 a 22): para constituirse válidamente se requiere la asistencia del <b>Presidente y del Secretario</b> (o sus suplentes) y de la <b>mitad, al menos, de sus miembros</b>.</li>
  <li><b>Exterior</b>: <b>Embajadores</b> (Misiones Diplomáticas Permanentes) y <b>Representantes permanentes</b> ante organizaciones internacionales; Oficinas consulares.</li>
  <li><b>Sector público institucional</b> (art. 84): organismos públicos (<b>organismos autónomos</b>, <b>entidades públicas empresariales</b> y <b>agencias estatales</b>), autoridades administrativas independientes, sociedades mercantiles estatales, consorcios, fundaciones del sector público, fondos sin personalidad jurídica y universidades públicas no transferidas.</li>
</ul>
<p class="nota">Orden de los órganos directivos: <b>Sub</b>secretario y Secretario general → Secretario general técnico y Director general → <b>Sub</b>director general. Solo los Subdirectores generales <b>no</b> son altos cargos.</p>
`,

  claves: [
    { f: 'Órganos superiores de la AGE', b: 'Ministros y Secretarios de Estado', r: 'Art. 55.3 Ley 40/2015' },
    { f: 'Órganos directivos de la AGE', b: 'Subsecretarios y Secretarios generales; Secretarios generales técnicos y Directores generales; Subdirectores generales', r: 'Art. 55.3 Ley 40/2015' },
    { f: 'Titulares de órganos que NO son altos cargos', b: 'Los Subdirectores generales y asimilados', r: 'Art. 55.6 Ley 40/2015' },
    { f: 'Rango del Secretario general técnico', b: 'Director general', r: 'Art. 65.2 Ley 40/2015' },
    { f: 'Quién nombra y cesa a los Subdirectores generales', b: 'El Ministro, Secretario de Estado o Subsecretario del que dependan', r: 'Art. 67.2 Ley 40/2015' },
    { f: 'Nombramiento de los Delegados del Gobierno', b: 'Real Decreto del Consejo de Ministros, a propuesta del Presidente del Gobierno', r: 'Art. 72.4 Ley 40/2015' },
    { f: 'Quién nombra a los Subdelegados del Gobierno', b: 'El Delegado del Gobierno, por libre designación, entre funcionarios A1', r: 'Art. 74 Ley 40/2015' },
    { f: 'Quórum de constitución de un órgano colegiado', b: 'Presidente y Secretario (o suplentes) y la mitad, al menos, de sus miembros', r: 'Art. 17.2 Ley 40/2015' },
    { f: 'Tipos de organismos públicos estatales', b: 'Organismos autónomos, entidades públicas empresariales y agencias estatales', r: 'Art. 84 Ley 40/2015' },
    { f: 'Ley de Régimen Jurídico del Sector Público', b: 'Ley 40/2015, de 1 de octubre', r: 'Ley 40/2015' },
  ],

  preguntas: [
    { q: 'Según la Ley 40/2015, son órganos superiores de la Administración General del Estado:', o: ['Los Ministros y los Secretarios de Estado', 'Los Ministros y los Subsecretarios', 'El Presidente del Gobierno y los Ministros', 'Los Secretarios de Estado y los Directores generales'], c: 0, e: 'Art. 55.3: en la organización central son órganos superiores los Ministros y los Secretarios de Estado.', r: 'Art. 55.3 Ley 40/2015' },
    { q: '¿Cuál de los siguientes es un órgano directivo y NO superior?', o: ['El Ministro', 'El Secretario de Estado', 'El Subsecretario', 'El Presidente del Gobierno'], c: 2, e: 'Art. 55.3: son órganos directivos los Subsecretarios y Secretarios generales, los Secretarios generales técnicos y Directores generales, y los Subdirectores generales.', r: 'Art. 55.3 Ley 40/2015' },
    { q: '¿Qué titulares de órganos directivos NO tienen la condición de alto cargo?', o: ['Los Subsecretarios', 'Los Directores generales', 'Los Subdirectores generales', 'Los Secretarios generales técnicos'], c: 2, e: 'Art. 55.6: los titulares de los órganos superiores y directivos son altos cargos, excepto los Subdirectores generales y asimilados.', r: 'Art. 55.6 Ley 40/2015' },
    { q: 'Los Secretarios generales técnicos tienen categoría de:', o: ['Subsecretario', 'Director general', 'Subdirector general', 'Secretario de Estado'], c: 1, e: 'Art. 65.2: los Secretarios generales técnicos tienen a todos los efectos la categoría de Director general. Dependen directamente del Subsecretario.', r: 'Art. 65.2 Ley 40/2015' },
    { q: 'Los Subsecretarios son nombrados:', o: ['Por orden del Ministro', 'Por Real Decreto del Consejo de Ministros, a propuesta del Ministro', 'Por el Presidente del Gobierno', 'Por el Secretario de Estado correspondiente'], c: 1, e: 'Art. 63.3: los Subsecretarios serán nombrados y separados por Real Decreto del Consejo de Ministros, a propuesta del titular del Ministerio, entre funcionarios de carrera del Subgrupo A1.', r: 'Art. 63.3 Ley 40/2015' },
    { q: 'Los Subdirectores generales son nombrados y cesados por:', o: ['El Consejo de Ministros, por Real Decreto', 'El Ministro, Secretario de Estado o Subsecretario del que dependan', 'El Presidente del Gobierno', 'El Director general correspondiente'], c: 1, e: 'Art. 67.2: serán nombrados, respetando los principios de igualdad, mérito y capacidad, y cesados por el Ministro, Secretario de Estado o Subsecretario del que dependan, entre funcionarios de carrera del Subgrupo A1.', r: 'Art. 67.2 Ley 40/2015' },
    { q: 'Los Delegados del Gobierno en las Comunidades Autónomas son nombrados y separados por Real Decreto del Consejo de Ministros a propuesta de:', o: ['El Ministro del Interior', 'El Presidente del Gobierno', 'El Presidente de la Comunidad Autónoma', 'El Ministro de Hacienda'], c: 1, e: 'Art. 72.4: serán nombrados y separados por Real Decreto del Consejo de Ministros, a propuesta del Presidente del Gobierno.', r: 'Art. 72.4 Ley 40/2015' },
    { q: 'Los Delegados del Gobierno tienen rango de:', o: ['Secretario de Estado', 'Subsecretario', 'Director general', 'Subdirector general'], c: 1, e: 'Art. 72.3: los Delegados del Gobierno son órganos directivos con rango de Subsecretario.', r: 'Art. 72.3 Ley 40/2015' },
    { q: 'Los Subdelegados del Gobierno en las provincias son nombrados por:', o: ['El Consejo de Ministros', 'El Ministro de Política Territorial', 'El Delegado del Gobierno', 'El Presidente de la Diputación'], c: 2, e: 'Art. 74.1: en cada provincia existirá un Subdelegado del Gobierno, nombrado por el Delegado del Gobierno mediante el procedimiento de libre designación entre funcionarios de carrera del Subgrupo A1.', r: 'Art. 74.1 Ley 40/2015' },
    { q: 'La Constitución atribuye la dirección de la Administración del Estado en el territorio de cada Comunidad Autónoma a:', o: ['El Presidente de la Comunidad Autónoma', 'Un Delegado nombrado por el Gobierno', 'El Subdelegado del Gobierno', 'El Ministro de Política Territorial'], c: 1, e: 'Art. 154 CE: un Delegado nombrado por el Gobierno dirigirá la Administración del Estado en el territorio de la Comunidad Autónoma y la coordinará, cuando proceda, con la administración propia de la Comunidad.', r: 'Art. 154 CE' },
    { q: 'Para la válida constitución de un órgano colegiado se requiere la asistencia de:', o: ['La mayoría absoluta de sus miembros, sin más', 'El Presidente y el Secretario, o quienes les suplan, y la mitad, al menos, de sus miembros', 'Dos tercios de sus miembros', 'El Presidente y un tercio de sus miembros'], c: 1, e: 'Art. 17.2: para la válida constitución del órgano se requerirá la asistencia, presencial o a distancia, del Presidente y Secretario o en su caso de quienes les suplan, y la de la mitad, al menos, de sus miembros.', r: 'Art. 17.2 Ley 40/2015' },
    { q: 'Los órganos superiores y directivos de los Departamentos ministeriales se crean, modifican y suprimen por:', o: ['Ley', 'Orden ministerial', 'Real Decreto del Consejo de Ministros', 'Resolución del Subsecretario'], c: 2, e: 'Art. 59.2: los órganos superiores y directivos se crean, modifican y suprimen por Real Decreto del Consejo de Ministros, a iniciativa del Ministro interesado y a propuesta del Ministro de Hacienda y Administraciones Públicas (hoy, el competente en función pública).', r: 'Art. 59 Ley 40/2015' },
    { q: '¿Cuál de los siguientes forma parte de los organismos públicos estatales según la Ley 40/2015?', o: ['Las sociedades mercantiles estatales', 'Las entidades públicas empresariales', 'Las fundaciones del sector público', 'Los consorcios'], c: 1, e: 'Art. 84.1.a: los organismos públicos vinculados o dependientes de la AGE se clasifican en organismos autónomos, entidades públicas empresariales y agencias estatales. Las sociedades mercantiles, fundaciones y consorcios también son sector público institucional, pero no organismos públicos.', r: 'Art. 84 Ley 40/2015' },
    { q: 'La representación del Estado ante otros Estados se ejerce a través de:', o: ['Las Delegaciones del Gobierno', 'Las Misiones Diplomáticas Permanentes, dirigidas por un Embajador', 'Las Oficinas de Turismo', 'El Ministerio del Interior'], c: 1, e: 'En el exterior, el Estado actúa a través de Misiones Diplomáticas Permanentes (Embajadas), Representaciones Permanentes ante organizaciones internacionales y Oficinas consulares.', r: 'Ley 2/2014 y Ley 40/2015' },
    { q: 'La Administración General del Estado actúa con:', o: ['Personalidad jurídica única', 'Una personalidad jurídica por Ministerio', 'Personalidad jurídica solo en el ámbito de cada Delegación', 'Sin personalidad jurídica'], c: 0, e: 'Art. 3.4 Ley 40/2015: cada una de las Administraciones Públicas actúa para el cumplimiento de sus fines con personalidad jurídica única.', r: 'Art. 3.4 Ley 40/2015' },
    { q: 'La Ley de Régimen Jurídico del Sector Público es la:', o: ['Ley 39/2015, de 1 de octubre', 'Ley 40/2015, de 1 de octubre', 'Ley 50/1997, de 27 de noviembre', 'Ley 30/1992, de 26 de noviembre'], c: 1, e: 'Ley 40/2015, de 1 de octubre, de Régimen Jurídico del Sector Público. La Ley 39/2015, de la misma fecha, es la del Procedimiento Administrativo Común. La Ley 30/1992 es la anterior, ya derogada.', r: 'Ley 40/2015' },
  ],
};
