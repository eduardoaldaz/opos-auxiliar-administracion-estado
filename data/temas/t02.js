// Tema 2. El Tribunal Constitucional. La reforma de la Constitución. La Corona.
// Fuentes: CE (Títulos II, IX y X) y LO 2/1979, del Tribunal Constitucional.

export default {
  esquema: `
<h3>Tribunal Constitucional (Título IX, arts. 159 a 165)</h3>
<ul>
  <li><b>12 miembros</b> nombrados por el Rey:
    <ul>
      <li><b>4</b> a propuesta del <b>Congreso</b>, por mayoría de <b>3/5</b>.</li>
      <li><b>4</b> a propuesta del <b>Senado</b>, por mayoría de <b>3/5</b>.</li>
      <li><b>2</b> a propuesta del <b>Gobierno</b>.</li>
      <li><b>2</b> a propuesta del <b>CGPJ</b>.</li>
    </ul>
  </li>
  <li>Juristas de reconocida competencia con más de <b>15 años</b> de ejercicio profesional.</li>
  <li>Mandato de <b>9 años</b>; se renueva <b>por terceras partes cada 3 años</b>.</li>
  <li><b>Presidente</b>: lo nombra el Rey entre sus miembros, a propuesta del Pleno, por <b>3 años</b>.</li>
  <li>Ley reguladora: <b>LO 2/1979</b>, del Tribunal Constitucional.</li>
</ul>

<h3>Competencias y legitimación</h3>
<ul>
  <li><b>Recurso de inconstitucionalidad</b> contra leyes y normas con fuerza de ley. Pueden interponerlo: Presidente del Gobierno, Defensor del Pueblo, <b>50 Diputados</b>, <b>50 Senadores</b> y los órganos colegiados ejecutivos y, en su caso, las Asambleas de las CCAA.</li>
  <li><b>Recurso de amparo</b>: cualquier persona natural o jurídica con interés legítimo, el <b>Defensor del Pueblo</b> y el <b>Ministerio Fiscal</b>.</li>
  <li><b>Cuestión de inconstitucionalidad</b>: la plantea un <b>órgano judicial</b> (art. 163); no tiene efectos suspensivos.</li>
  <li><b>Conflictos de competencia</b> entre el Estado y las CCAA o de estas entre sí.</li>
  <li>Impugnación por el Gobierno de disposiciones de las CCAA (art. 161.2): suspende la disposición; el TC debe ratificar o levantar la suspensión en un plazo no superior a <b>5 meses</b>.</li>
  <li>Sentencias: se publican en el BOE con los votos particulares; contra ellas <b>no cabe recurso</b> (art. 164).</li>
</ul>

<h3>Reforma constitucional (Título X, arts. 166 a 169)</h3>
<ul>
  <li><b>Iniciativa</b>: Gobierno, Congreso, Senado y Asambleas de las CCAA. <b>No cabe iniciativa popular.</b></li>
  <li><b>Ordinaria (art. 167)</b>: <b>3/5 de cada Cámara</b>. Si no hay acuerdo, comisión paritaria; si aun así no se aprueba, basta <b>mayoría absoluta del Senado + 2/3 del Congreso</b>. Referéndum solo si lo pide <b>1/10</b> de los miembros de cualquier Cámara en <b>15 días</b>.</li>
  <li><b>Agravada (art. 168)</b>: revisión total o reforma del <b>Título Preliminar</b>, la <b>Sección 1ª del Cap. II del Título I</b> o el <b>Título II</b>. Pasos: aprobación del principio por <b>2/3 de cada Cámara</b>, <b>disolución inmediata</b> de las Cortes, ratificación y nuevo texto aprobado por 2/3 de las nuevas Cámaras y <b>referéndum obligatorio</b>.</li>
  <li><b>Art. 169</b>: no puede iniciarse en tiempo de guerra ni durante los estados de alarma, excepción o sitio.</li>
  <li>Reformas hechas: <b>1992</b> (art. 13.2), <b>2011</b> (art. 135, estabilidad presupuestaria) y <b>2024</b> (art. 49, personas con discapacidad) y <b>2026</b> (art. 69.3: Ibiza y Formentera pasan a elegir un senador cada una).</li>
</ul>

<h3>La Corona (Título II, arts. 56 a 65)</h3>
<ul>
  <li><b>Art. 56</b>: el Rey es Jefe del Estado, símbolo de su unidad y permanencia; arbitra y modera. Su persona es <b>inviolable</b> y no está sujeta a responsabilidad; sus actos deben ir <b>refrendados</b>.</li>
  <li><b>Refrendo (art. 64)</b>: el Presidente del Gobierno y, en su caso, los Ministros competentes. La propuesta y el nombramiento del Presidente del Gobierno y la disolución del art. 99 los refrenda el <b>Presidente del Congreso</b>.</li>
  <li><b>Sucesión (art. 57)</b>: línea anterior sobre las posteriores; en la misma línea, el grado más próximo; en el mismo grado, el varón a la mujer; en el mismo sexo, la persona de más edad. El heredero es <b>Príncipe o Princesa de Asturias</b>. Abdicaciones y renuncias: por <b>ley orgánica</b>.</li>
  <li><b>Regencia (art. 59)</b>: si el Rey es menor, el padre o la madre y, en su defecto, el pariente mayor de edad más próximo a suceder. Si no lo hay, las Cortes nombran una Regencia de <b>1, 3 o 5 personas</b>.</li>
  <li><b>Funciones (art. 62)</b>: sancionar y promulgar leyes, convocar y disolver las Cortes, convocar elecciones y referéndum, proponer candidato a Presidente del Gobierno, mando supremo de las Fuerzas Armadas, derecho de gracia (<b>sin indultos generales</b>), Alto Patronazgo de las Reales Academias…</li>
  <li><b>Art. 63</b>: declarar la guerra y hacer la paz, <b>previa autorización de las Cortes Generales</b>.</li>
  <li><b>Art. 65</b>: recibe una cantidad global de los Presupuestos para su Familia y Casa, que distribuye libremente.</li>
</ul>
<p class="nota">Truco para el TC: «<b>4-4-2-2</b>, 9 años, cada 3 un tercio». Congreso y Senado: 4 cada uno; Gobierno y CGPJ: 2 cada uno.</p>
`,

  claves: [
    { f: 'Número de miembros del Tribunal Constitucional', b: '12', r: 'Art. 159.1' },
    { f: 'Reparto de propuestas de magistrados del TC', b: 'Congreso 4 y Senado 4 (por 3/5), Gobierno 2 y CGPJ 2', r: 'Art. 159.1' },
    { f: 'Mandato de los magistrados del TC', b: '9 años, con renovación por terceras partes cada 3', r: 'Art. 159.3' },
    { f: 'Mandato del Presidente del TC', b: '3 años', r: 'Art. 160' },
    { f: 'Ley Orgánica del Tribunal Constitucional', b: 'LO 2/1979, de 3 de octubre', r: 'LOTC' },
    { f: 'Legitimados para el recurso de inconstitucionalidad', b: 'Presidente del Gobierno, Defensor del Pueblo, 50 Diputados, 50 Senadores y órganos ejecutivos y Asambleas de las CCAA', r: 'Art. 162.1.a' },
    { f: 'Legitimados para el recurso de amparo', b: 'Toda persona natural o jurídica con interés legítimo, el Defensor del Pueblo y el Ministerio Fiscal', r: 'Art. 162.1.b' },
    { f: 'Plazo del TC para ratificar o levantar la suspensión del art. 161.2', b: 'No superior a 5 meses', r: 'Art. 161.2' },
    { f: 'Mayoría para la reforma ordinaria de la Constitución', b: '3/5 de cada Cámara', r: 'Art. 167.1' },
    { f: 'Quién puede pedir referéndum en la reforma ordinaria', b: '1/10 de los miembros de cualquiera de las Cámaras, en los 15 días siguientes a la aprobación', r: 'Art. 167.3' },
    { f: 'Qué partes exigen el procedimiento agravado de reforma', b: 'Revisión total, Título Preliminar, Sección 1ª del Cap. II del Título I y Título II', r: 'Art. 168' },
    { f: 'Artículos reformados de la Constitución', b: 'Art. 13.2 (1992), art. 135 (2011), art. 49 (2024) y art. 69.3 (2026)', r: 'CE' },
    { f: 'Quién refrenda la propuesta del candidato a Presidente del Gobierno', b: 'El Presidente del Congreso', r: 'Art. 64.1' },
    { f: 'Cómo se resuelven las abdicaciones y renuncias en el orden de sucesión', b: 'Por ley orgánica', r: 'Art. 57.5' },
    { f: 'Composición de la Regencia nombrada por las Cortes', b: 'Una, tres o cinco personas', r: 'Art. 59.3' },
  ],

  preguntas: [
    {
      q: '¿Cuántos miembros componen el Tribunal Constitucional?',
      o: ['10', '12', '15', '20'],
      c: 1,
      e: 'Art. 159.1: el TC se compone de 12 miembros nombrados por el Rey.',
      r: 'Art. 159.1 CE',
    },
    {
      q: '¿Cuántos magistrados del Tribunal Constitucional se nombran a propuesta del Gobierno?',
      o: ['4', '2', '3', 'Ninguno'],
      c: 1,
      e: 'Cuatro a propuesta del Congreso, cuatro del Senado, dos del Gobierno y dos del Consejo General del Poder Judicial.',
      r: 'Art. 159.1 CE',
    },
    {
      q: 'Los magistrados del TC propuestos por el Congreso deben obtener una mayoría de:',
      o: ['Mayoría absoluta', 'Dos tercios', 'Tres quintos', 'Mayoría simple'],
      c: 2,
      e: 'Art. 159.1: cuatro a propuesta del Congreso por mayoría de tres quintos de sus miembros; igual para los cuatro del Senado.',
      r: 'Art. 159.1 CE',
    },
    {
      q: 'Los miembros del Tribunal Constitucional son designados por un período de:',
      o: ['5 años', '6 años', '9 años', '12 años'],
      c: 2,
      e: 'Art. 159.3: son designados por nueve años y se renuevan por terceras partes cada tres.',
      r: 'Art. 159.3 CE',
    },
    {
      q: 'El Presidente del Tribunal Constitucional es nombrado:',
      o: [
        'Por el Rey, entre sus miembros, a propuesta del Pleno, por 3 años',
        'Por el Congreso, por mayoría de 3/5, por 9 años',
        'Por el Rey, a propuesta del Gobierno, por 5 años',
        'Por el Pleno del CGPJ, por 3 años',
      ],
      c: 0,
      e: 'Art. 160: el Presidente del TC es nombrado entre sus miembros por el Rey, a propuesta del mismo Tribunal en pleno y por un período de tres años.',
      r: 'Art. 160 CE',
    },
    {
      q: 'Los miembros del TC deberán ser juristas de reconocida competencia con más de:',
      o: ['10 años de ejercicio profesional', '15 años de ejercicio profesional', '20 años de ejercicio profesional', '25 años de ejercicio profesional'],
      c: 1,
      e: 'Art. 159.2: magistrados y fiscales, profesores de universidad, funcionarios públicos y abogados, todos ellos juristas de reconocida competencia con más de quince años de ejercicio profesional.',
      r: 'Art. 159.2 CE',
    },
    {
      q: '¿Quién NO está legitimado para interponer el recurso de inconstitucionalidad?',
      o: ['El Defensor del Pueblo', '50 Senadores', 'El Ministerio Fiscal', 'El Presidente del Gobierno'],
      c: 2,
      e: 'Art. 162.1.a: están legitimados el Presidente del Gobierno, el Defensor del Pueblo, 50 Diputados, 50 Senadores y los órganos colegiados ejecutivos y Asambleas de las CCAA. El Ministerio Fiscal está legitimado para el recurso de amparo, no para el de inconstitucionalidad.',
      r: 'Art. 162.1 CE',
    },
    {
      q: 'Están legitimados para interponer el recurso de amparo:',
      o: [
        'Solo las personas físicas directamente afectadas',
        'Toda persona natural o jurídica que invoque un interés legítimo, el Defensor del Pueblo y el Ministerio Fiscal',
        'El Presidente del Gobierno y 50 Diputados',
        'Solo el Defensor del Pueblo',
      ],
      c: 1,
      e: 'Art. 162.1.b: toda persona natural o jurídica que invoque un interés legítimo, así como el Defensor del Pueblo y el Ministerio Fiscal.',
      r: 'Art. 162.1.b CE',
    },
    {
      q: 'La cuestión de inconstitucionalidad la plantea:',
      o: ['El Defensor del Pueblo', 'Un órgano judicial', '50 Diputados', 'El Consejo de Estado'],
      c: 1,
      e: 'Art. 163: cuando un órgano judicial considere, en algún proceso, que una norma con rango de ley aplicable al caso puede ser contraria a la Constitución, planteará la cuestión ante el TC. En ningún caso tendrá efectos suspensivos.',
      r: 'Art. 163 CE',
    },
    {
      q: 'Cuando el Gobierno impugna ante el TC disposiciones de las CCAA, la suspensión producida debe ser ratificada o levantada en un plazo no superior a:',
      o: ['3 meses', '5 meses', '6 meses', '1 año'],
      c: 1,
      e: 'Art. 161.2: la impugnación producirá la suspensión de la disposición recurrida, pero el Tribunal deberá ratificarla o levantarla en un plazo no superior a cinco meses.',
      r: 'Art. 161.2 CE',
    },
    {
      q: 'Contra las sentencias del Tribunal Constitucional:',
      o: ['Cabe recurso ante el Tribunal Supremo', 'Cabe recurso de súplica ante el Pleno', 'No cabe recurso alguno', 'Cabe recurso ante el Tribunal Europeo de Derechos Humanos en todo caso'],
      c: 2,
      e: 'Art. 164.1: las sentencias se publican en el BOE con los votos particulares, tienen valor de cosa juzgada a partir del día siguiente de su publicación y no cabe recurso alguno contra ellas.',
      r: 'Art. 164.1 CE',
    },
    {
      q: '¿Quién NO puede ejercer la iniciativa de reforma constitucional?',
      o: ['El Gobierno', 'El Senado', 'Las Asambleas de las Comunidades Autónomas', 'Los ciudadanos, mediante iniciativa popular'],
      c: 3,
      e: 'Art. 166: la iniciativa de reforma se ejerce en los términos del art. 87.1 y 2 (Gobierno, Congreso, Senado y Asambleas de las CCAA). La iniciativa popular (art. 87.3) queda excluida.',
      r: 'Art. 166 CE',
    },
    {
      q: 'En el procedimiento ordinario de reforma constitucional (art. 167), los proyectos deben aprobarse por:',
      o: ['Mayoría absoluta de cada Cámara', 'Tres quintos de cada Cámara', 'Dos tercios de cada Cámara', 'Tres quintos del Congreso y mayoría absoluta del Senado'],
      c: 1,
      e: 'Art. 167.1: los proyectos de reforma deberán ser aprobados por una mayoría de tres quintos de cada una de las Cámaras.',
      r: 'Art. 167.1 CE',
    },
    {
      q: 'En la reforma ordinaria, el texto aprobado se someterá a referéndum cuando así lo solicite:',
      o: [
        'Una décima parte de los miembros de cualquiera de las Cámaras, en los 15 días siguientes a su aprobación',
        'El Gobierno, en el plazo de un mes',
        '500.000 ciudadanos',
        'Siempre, de forma obligatoria',
      ],
      c: 0,
      e: 'Art. 167.3: aprobada la reforma por las Cortes, será sometida a referéndum cuando así lo soliciten, dentro de los quince días siguientes a su aprobación, una décima parte de los miembros de cualquiera de las Cámaras.',
      r: 'Art. 167.3 CE',
    },
    {
      q: 'Si en la reforma ordinaria no hay acuerdo tras la comisión paritaria, el Congreso puede aprobar la reforma:',
      o: [
        'Por mayoría absoluta, siempre que el Senado la haya aprobado por 3/5',
        'Por mayoría de 2/3, siempre que el texto haya obtenido el voto favorable de la mayoría absoluta del Senado',
        'Por mayoría simple tras dos meses',
        'Solo mediante referéndum',
      ],
      c: 1,
      e: 'Art. 167.2: si no se logra la aprobación por la comisión paritaria, y siempre que el texto hubiere obtenido el voto favorable de la mayoría absoluta del Senado, el Congreso, por mayoría de dos tercios, podrá aprobar la reforma.',
      r: 'Art. 167.2 CE',
    },
    {
      q: '¿Cuál de las siguientes reformas exige el procedimiento agravado del artículo 168?',
      o: ['La del Título III (Cortes Generales)', 'La del Título II (La Corona)', 'La del Título VIII (Organización territorial)', 'La del artículo 135'],
      c: 1,
      e: 'El art. 168 se aplica a la revisión total o a una reforma parcial que afecte al Título Preliminar, a la Sección 1ª del Cap. II del Título I o al Título II.',
      r: 'Art. 168.1 CE',
    },
    {
      q: 'En el procedimiento agravado de reforma, tras aprobarse el principio por 2/3 de cada Cámara:',
      o: [
        'Se convoca referéndum consultivo',
        'Se procede a la disolución inmediata de las Cortes',
        'El texto se remite al Tribunal Constitucional',
        'El Rey sanciona la reforma en 15 días',
      ],
      c: 1,
      e: 'Art. 168.1: se procederá a la aprobación del principio por mayoría de dos tercios de cada Cámara y a la disolución inmediata de las Cortes. Las nuevas Cámaras ratifican la decisión, aprueban el texto por 2/3 y después hay referéndum obligatorio.',
      r: 'Art. 168 CE',
    },
    {
      q: 'Según el artículo 169, no podrá iniciarse la reforma constitucional:',
      o: [
        'En el último año de la legislatura',
        'En tiempo de guerra o de vigencia de alguno de los estados del artículo 116',
        'Durante la tramitación de los Presupuestos',
        'Si el Gobierno está en funciones',
      ],
      c: 1,
      e: 'Art. 169: no podrá iniciarse la reforma constitucional en tiempo de guerra o de vigencia de alguno de los estados previstos en el artículo 116.',
      r: 'Art. 169 CE',
    },
    {
      q: '¿Qué artículo de la Constitución se reformó en 2011?',
      o: ['El 13.2', 'El 49', 'El 135', 'El 57'],
      c: 2,
      e: 'En 2011 se reformó el art. 135 (estabilidad presupuestaria). En 1992, el 13.2; en 2024, el 49 (personas con discapacidad).',
      r: 'Art. 135 CE',
    },
    {
      q: 'Según el artículo 56, la persona del Rey:',
      o: [
        'Es inviolable y no está sujeta a responsabilidad',
        'Solo responde ante el Tribunal Supremo',
        'Responde políticamente ante las Cortes',
        'Es inviolable solo en el ejercicio de sus funciones',
      ],
      c: 0,
      e: 'Art. 56.3: la persona del Rey es inviolable y no está sujeta a responsabilidad. Sus actos estarán siempre refrendados.',
      r: 'Art. 56.3 CE',
    },
    {
      q: 'La propuesta y el nombramiento del Presidente del Gobierno serán refrendados por:',
      o: ['El Presidente del Gobierno saliente', 'El Presidente del Congreso', 'El Presidente del Senado', 'El Ministro de la Presidencia'],
      c: 1,
      e: 'Art. 64.1: la propuesta y el nombramiento del Presidente del Gobierno, y la disolución prevista en el art. 99, serán refrendados por el Presidente del Congreso.',
      r: 'Art. 64.1 CE',
    },
    {
      q: 'Las abdicaciones y renuncias y cualquier duda de hecho o de derecho en el orden de sucesión a la Corona se resolverán por:',
      o: ['Real Decreto', 'Ley ordinaria', 'Ley orgánica', 'Acuerdo del Consejo de Ministros'],
      c: 2,
      e: 'Art. 57.5: se resolverán por una ley orgánica.',
      r: 'Art. 57.5 CE',
    },
    {
      q: 'Si no hubiera ninguna persona a quien corresponda la Regencia, la nombrarán las Cortes Generales y se compondrá de:',
      o: ['Una o tres personas', 'Una, tres o cinco personas', 'Tres personas', 'Cinco personas'],
      c: 1,
      e: 'Art. 59.3: será nombrada por las Cortes Generales y se compondrá de una, tres o cinco personas.',
      r: 'Art. 59.3 CE',
    },
    {
      q: 'Según el artículo 62, corresponde al Rey ejercer el derecho de gracia:',
      o: [
        'Sin limitación alguna',
        'Con arreglo a la ley, que no podrá autorizar indultos generales',
        'Solo con autorización del Congreso',
        'Únicamente en tiempo de guerra',
      ],
      c: 1,
      e: 'Art. 62.i: ejercer el derecho de gracia con arreglo a la ley, que no podrá autorizar indultos generales.',
      r: 'Art. 62.i CE',
    },
    {
      q: 'Al Rey corresponde declarar la guerra y hacer la paz:',
      o: ['Por decisión propia como mando supremo', 'A propuesta del Ministro de Defensa', 'Previa autorización de las Cortes Generales', 'Previa autorización del Consejo de Seguridad Nacional'],
      c: 2,
      e: 'Art. 63.3: al Rey corresponde, previa autorización de las Cortes Generales, declarar la guerra y hacer la paz.',
      r: 'Art. 63.3 CE',
    },
  ],
};
