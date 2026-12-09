// Tema 6. El Gobierno Abierto. La Agenda 2030 y los Objetivos de Desarrollo Sostenible.
// Fuentes: Alianza para el Gobierno Abierto (Open Government Partnership), Portal de Transparencia de la AGE
// y Resolución A/RES/70/1 de la Asamblea General de Naciones Unidas («Transformar nuestro mundo: la Agenda 2030»).

export default {
  esquema: `
<h3>Gobierno Abierto: concepto</h3>
<ul>
  <li>Forma de gobernar que sitúa a la ciudadanía en el centro: las decisiones públicas se toman de forma <b>transparente</b>, <b>con participación</b> ciudadana y <b>en colaboración</b> con la sociedad, <b>rindiendo cuentas</b>.</li>
  <li>Se apoya en la tecnología y los <b>datos abiertos</b> (reutilización de la información del sector público).</li>
</ul>

<h3>Principios informadores</h3>
<ul>
  <li><b>Transparencia</b>: información pública accesible y comprensible sobre lo que hace el Gobierno.</li>
  <li><b>Participación</b>: la ciudadanía interviene en la elaboración de políticas públicas.</li>
  <li><b>Colaboración</b>: cooperación entre Administraciones, ciudadanía, empresas y sociedad civil.</li>
  <li><b>Rendición de cuentas</b>: responder de las decisiones y sus resultados.</li>
</ul>

<h3>La Alianza para el Gobierno Abierto (OGP)</h3>
<ul>
  <li>Iniciativa internacional lanzada en <b>2011</b>; <b>España se incorporó ese mismo año</b>.</li>
  <li>Los países miembros elaboran <b>Planes de Acción de Gobierno Abierto</b> con compromisos concretos, junto con la sociedad civil.</li>
  <li>En España se coordinan a través del <b>Foro de Gobierno Abierto</b>, con representantes de las Administraciones y de la sociedad civil.</li>
</ul>

<h3>La Agenda 2030</h3>
<ul>
  <li>Aprobada por la <b>Asamblea General de Naciones Unidas</b> el <b>25 de septiembre de 2015</b>: «Transformar nuestro mundo: la Agenda 2030 para el Desarrollo Sostenible».</li>
  <li><b>17 Objetivos de Desarrollo Sostenible (ODS)</b> y <b>169 metas</b>.</li>
  <li>Sustituye a los <b>Objetivos de Desarrollo del Milenio</b> (2000-2015). Es <b>universal</b> (todos los países) e <b>indivisible</b>.</li>
  <li>Se organiza en torno a las <b>5 P</b>: <b>Personas, Planeta, Prosperidad, Paz y Alianzas</b> (<i>partnership</i>).</li>
  <li>Lema: «<b>no dejar a nadie atrás</b>».</li>
</ul>

<h3>Los 17 ODS</h3>
<ul>
  <li>1 Fin de la pobreza · 2 Hambre cero · 3 Salud y bienestar · 4 Educación de calidad · 5 Igualdad de género · 6 Agua limpia y saneamiento</li>
  <li>7 Energía asequible y no contaminante · 8 Trabajo decente y crecimiento económico · 9 Industria, innovación e infraestructura · 10 Reducción de las desigualdades</li>
  <li>11 Ciudades y comunidades sostenibles · 12 Producción y consumo responsables · 13 Acción por el clima · 14 Vida submarina · 15 Vida de ecosistemas terrestres</li>
  <li>16 Paz, justicia e instituciones sólidas · 17 Alianzas para lograr los objetivos</li>
</ul>
<p class="nota">El Gobierno Abierto encaja sobre todo en el <b>ODS 16</b> (instituciones eficaces, responsables y transparentes) y el <b>ODS 17</b> (alianzas).</p>
`,

  claves: [
    { f: 'Principios del Gobierno Abierto', b: 'Transparencia, participación, colaboración y rendición de cuentas', r: 'OGP' },
    { f: 'Año de creación de la Alianza para el Gobierno Abierto y de la entrada de España', b: '2011', r: 'OGP' },
    { f: 'Instrumento con el que España concreta sus compromisos de Gobierno Abierto', b: 'Los Planes de Acción de Gobierno Abierto', r: 'OGP' },
    { f: 'Fecha de aprobación de la Agenda 2030', b: '25 de septiembre de 2015, Asamblea General de la ONU', r: 'A/RES/70/1' },
    { f: 'Número de ODS y de metas', b: '17 objetivos y 169 metas', r: 'Agenda 2030' },
    { f: 'Las 5 P de la Agenda 2030', b: 'Personas, Planeta, Prosperidad, Paz y Alianzas', r: 'Agenda 2030' },
    { f: 'ODS 5', b: 'Igualdad de género', r: 'Agenda 2030' },
    { f: 'ODS 13', b: 'Acción por el clima', r: 'Agenda 2030' },
    { f: 'ODS 16', b: 'Paz, justicia e instituciones sólidas', r: 'Agenda 2030' },
    { f: 'ODS 17', b: 'Alianzas para lograr los objetivos', r: 'Agenda 2030' },
    { f: 'Antecedente de los ODS', b: 'Los Objetivos de Desarrollo del Milenio (2000-2015)', r: 'Agenda 2030' },
  ],

  preguntas: [
    { q: '¿Cuál de los siguientes NO es un principio del Gobierno Abierto?', o: ['Transparencia', 'Participación', 'Colaboración', 'Jerarquía'], c: 3, e: 'Los principios del Gobierno Abierto son transparencia, participación, colaboración y rendición de cuentas. La jerarquía es un principio de organización administrativa (art. 103 CE).', r: 'OGP' },
    { q: 'La Alianza para el Gobierno Abierto (Open Government Partnership) se puso en marcha en:', o: ['2001', '2011', '2015', '2019'], c: 1, e: 'Se lanzó en 2011 y España se incorporó ese mismo año.', r: 'OGP' },
    { q: 'Los países miembros de la Alianza para el Gobierno Abierto concretan sus compromisos mediante:', o: ['Leyes orgánicas', 'Planes de Acción de Gobierno Abierto', 'Tratados internacionales', 'Directivas europeas'], c: 1, e: 'Cada país elabora, junto con la sociedad civil, Planes de Acción con compromisos concretos y evaluables.', r: 'OGP' },
    { q: 'El principio de Gobierno Abierto que consiste en implicar a la ciudadanía en la elaboración de las políticas públicas es:', o: ['La transparencia', 'La participación', 'La rendición de cuentas', 'La eficiencia'], c: 1, e: 'La participación supone que la ciudadanía intervenga en el diseño y la toma de decisiones públicas.', r: 'Gobierno Abierto' },
    { q: 'La Agenda 2030 para el Desarrollo Sostenible fue aprobada por:', o: ['El Consejo Europeo', 'La Asamblea General de Naciones Unidas', 'El Consejo de Seguridad de Naciones Unidas', 'El G-20'], c: 1, e: 'Fue aprobada por la Asamblea General de Naciones Unidas el 25 de septiembre de 2015.', r: 'A/RES/70/1' },
    { q: '¿En qué año se aprobó la Agenda 2030?', o: ['2000', '2012', '2015', '2020'], c: 2, e: 'El 25 de septiembre de 2015. Sustituyó a los Objetivos de Desarrollo del Milenio, fijados en el año 2000.', r: 'A/RES/70/1' },
    { q: '¿Cuántos Objetivos de Desarrollo Sostenible establece la Agenda 2030?', o: ['8', '12', '17', '169'], c: 2, e: '17 ODS y 169 metas. Los Objetivos de Desarrollo del Milenio eran 8.', r: 'Agenda 2030' },
    { q: '¿Cuántas metas contiene la Agenda 2030?', o: ['17', '100', '169', '230'], c: 2, e: 'La Agenda 2030 contiene 17 objetivos y 169 metas.', r: 'Agenda 2030' },
    { q: 'Las «5 P» de la Agenda 2030 son:', o: ['Personas, Planeta, Prosperidad, Paz y Alianzas', 'Pobreza, Planeta, Progreso, Paz y Política', 'Personas, Progreso, Producción, Paz y Pactos', 'Planeta, Población, Prosperidad, Política y Paz'], c: 0, e: 'Personas, Planeta, Prosperidad, Paz y Alianzas (en inglés, partnership).', r: 'Agenda 2030' },
    { q: 'El ODS 5 es:', o: ['Educación de calidad', 'Igualdad de género', 'Agua limpia y saneamiento', 'Trabajo decente y crecimiento económico'], c: 1, e: 'ODS 4: educación de calidad; ODS 5: igualdad de género; ODS 6: agua limpia y saneamiento; ODS 8: trabajo decente y crecimiento económico.', r: 'Agenda 2030' },
    { q: 'El ODS 16 se denomina:', o: ['Alianzas para lograr los objetivos', 'Paz, justicia e instituciones sólidas', 'Reducción de las desigualdades', 'Ciudades y comunidades sostenibles'], c: 1, e: 'El ODS 16 es «Paz, justicia e instituciones sólidas». Es el más directamente ligado al Gobierno Abierto.', r: 'Agenda 2030' },
    { q: 'El ODS 13 es:', o: ['Vida submarina', 'Acción por el clima', 'Energía asequible y no contaminante', 'Producción y consumo responsables'], c: 1, e: 'ODS 13: acción por el clima. ODS 14: vida submarina. ODS 7: energía asequible y no contaminante. ODS 12: producción y consumo responsables.', r: 'Agenda 2030' },
    { q: 'El ODS 1 es:', o: ['Hambre cero', 'Fin de la pobreza', 'Salud y bienestar', 'Educación de calidad'], c: 1, e: 'ODS 1: fin de la pobreza; ODS 2: hambre cero; ODS 3: salud y bienestar.', r: 'Agenda 2030' },
    { q: 'El último ODS, el número 17, es:', o: ['Paz, justicia e instituciones sólidas', 'Alianzas para lograr los objetivos', 'Vida de ecosistemas terrestres', 'Reducción de las desigualdades'], c: 1, e: 'El ODS 17 es «Alianzas para lograr los objetivos».', r: 'Agenda 2030' },
    { q: 'El lema que resume el compromiso de la Agenda 2030 es:', o: ['«Pensar global, actuar local»', '«No dejar a nadie atrás»', '«Unidos en la diversidad»', '«Una sola salud»'], c: 1, e: 'La Agenda 2030 se compromete a «no dejar a nadie atrás».', r: 'A/RES/70/1' },
    { q: 'Los antecedentes inmediatos de los ODS son:', o: ['Los Objetivos de Desarrollo del Milenio', 'El Protocolo de Kioto', 'La Estrategia Europa 2020', 'Los Pactos Internacionales de 1966'], c: 0, e: 'Los ODS sustituyeron a los 8 Objetivos de Desarrollo del Milenio, con horizonte 2000-2015.', r: 'Agenda 2030' },
  ],
};
