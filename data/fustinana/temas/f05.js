// Tema 5. Ley Foral 6/1990, de 2 de julio, de la Administración Local de Navarra (LFAL), excepto el título X.
// Texto consolidado (BOE-A-1990-19817) en su versión vigente a 19/11/2026.

export default {
  esquema: `
<h3>Qué es y a quién se aplica</h3>
<ul>
  <li>Navarra regula su Administración local por su régimen foral (art. 46 LORAFNA). En esas materias rige <b>la LFAL</b>; en las demás, la legislación general del Estado (art. 4).</li>
  <li><b>Municipio</b>: entidad local <b>básica</b> (arts. 2 y 6). Elementos: <b>territorio, población y organización</b>.</li>
  <li><b>Otras entidades locales de Navarra (art. 3)</b>: comarcas, <b>concejos</b>, Bardenas Reales, Valle de Aezkoa, Valle de Roncal, Universidad del Valle de Salazar, Unión de Aralar y demás corporaciones tradicionales, <b>mancomunidades</b> de ayuntamientos y mancomunidades de planificación general.</li>
  <li>Los municipios navarros tienen las competencias que la ley general da a todos los del Estado, más las que les atribuyan las leyes forales (art. 29).</li>
</ul>

<h3>Municipio</h3>
<ul>
  <li><b>Concejo abierto (art. 32)</b>: obligatorio en municipios de <b>menos de 100 habitantes</b>. Voluntario si lo pide la mayoría de vecinos, lo acuerda el Ayuntamiento por <b>2/3</b> y lo aprueba el Gobierno de Navarra.</li>
  <li><b>Comisiones informativas (art. 8.3)</b>: obligatorias en municipios de <b>más de 5.000 habitantes</b>.</li>
</ul>

<h3>Concejos (arts. 37-44)</h3>
<ul>
  <li>Entidades locales <b>dentro de un municipio</b>, con bienes propios y personalidad jurídica.</li>
  <li>Gobierno: un <b>Presidente</b> y una <b>Junta</b> (o Concejo abierto si tienen <b>menos de 50 habitantes</b>). Se eligen por sistema mayoritario el mismo día que las municipales.</li>
  <li>Competencias (art. 39): su patrimonio y comunales, caminos rurales, <b>licencias urbanísticas</b> conforme al planeamiento con informe <b>preceptivo y vinculante</b> del Ayuntamiento, limpieza viaria, alumbrado, cementerios, archivo concejil y fiestas locales.</li>
  <li>El municipio puede delegar obras o servicios en el concejo, pero <b>nunca las competencias urbanísticas</b> (art. 30).</li>
  <li>La Junta se reúne de forma ordinaria al menos <b>una vez al trimestre</b> (art. 88).</li>
</ul>

<h3>Mancomunidades (arts. 47-52)</h3>
<ul>
  <li>Asociaciones de municipios (también de otras Comunidades) para obras y servicios concretos. Se rigen por sus <b>Estatutos</b>; no pueden asumir <b>todas</b> las competencias de los municipios.</li>
</ul>

<h3>Relaciones con la Comunidad Foral</h3>
<ul>
  <li><b>Comisión Foral de Régimen Local</b> (arts. 64-69): órgano permanente de colaboración entre la Administración de la Comunidad Foral y las entidades locales; la preside el consejero competente y se reúne al menos una vez al mes.</li>
</ul>

<h3>Funcionamiento de los órganos colegiados</h3>
<table class="tabla">
  <tr><th>Regla</th><th>Contenido</th></tr>
  <tr><td>Pleno ordinario (art. 77)</td><td>Cada <b>mes</b> (más de 20.000 hab.), cada <b>dos meses</b> (5.001-20.000) y cada <b>tres meses</b> (hasta 5.000)</td></tr>
  <tr><td>Pleno extraordinario a petición</td><td><b>1/4</b> del número legal de miembros; ningún concejal puede pedir más de <b>3 al año</b>; no se puede demorar más de <b>15 días hábiles</b></td></tr>
  <tr><td>Convocatoria (art. 78)</td><td>Al menos <b>2 días hábiles</b> antes. La urgencia la ratifica el Pleno por mayoría simple</td></tr>
  <tr><td>Quórum (art. 79)</td><td>Presidente + Secretario + <b>1/3</b> del número legal, nunca menos de <b>3</b>, durante toda la sesión</td></tr>
  <tr><td>Publicidad (art. 80)</td><td>Sesiones públicas; secretos debate y votación si afectan al honor e intimidad (art. 18.1 CE) y lo acuerda la <b>mayoría absoluta</b></td></tr>
  <tr><td>Asuntos fuera del orden del día (art. 81)</td><td>Extraordinaria: urgentes, con <b>todos</b> presentes y por <b>unanimidad</b>. Ordinaria: urgencia motivada y ratificada por <b>mayoría absoluta</b></td></tr>
  <tr><td>Votaciones (arts. 85-87)</td><td>Ordinarias, nominales o secretas. Nominales obligatorias: <b>moción de censura</b> y <b>cuestión de confianza</b>. Regla general: <b>mayoría simple</b> de presentes; empate → nueva votación y <b>voto de calidad</b> del Presidente</td></tr>
  <tr><td>Ausencia durante el debate</td><td>Equivale a <b>abstención</b> si no está en el momento de votar</td></tr>
  <tr><td>Multas por no asistir (art. 75)</td><td>Hasta 60 € en entidades de hasta 5.000 habitantes</td></tr>
  <tr><td>Acceso de los concejales a documentos (art. 76)</td><td>Se resuelve motivadamente en <b>5 días naturales</b></td></tr>
</table>

<h3>Información y participación (arts. 92-96 ter)</h3>
<ul>
  <li>Las convocatorias se anuncian en el <b>tablón de edictos</b> a la vez que se notifican a los concejales; se publica un extracto de los acuerdos.</li>
  <li>Copias y certificaciones de acuerdos: se entregan en <b>15 días</b>.</li>
  <li><b>Consulta popular</b>: asuntos municipales de especial relevancia, <b>salvo Hacienda local</b>; la autorización del Gobierno de la Nación se pide a través del de Navarra.</li>
  <li><b>Iniciativa popular</b>: firmas de vecinos según población: <b>30 %</b> hasta 2.000 hab., <b>20 %</b> de 2.001 a 5.000, <b>10 %</b> de 5.001 a 50.000 y <b>5 %</b> a partir de 50.001. Se debate en el Pleno con informe del Secretario.</li>
</ul>

<h3>Bienes (arts. 97-178)</h3>
<ul>
  <li>Clases: <b>dominio público</b> (uso o servicio público), <b>comunales</b> (su aprovechamiento corresponde al común de los vecinos) y <b>patrimoniales</b>.</li>
  <li>Dominio público y comunales: <b>inalienables, imprescriptibles, inembargables</b> y no sujetos a tributo. Los comunales tienen la consideración de dominio público.</li>
  <li>Alterar la calificación de un bien: expediente, <b>información pública de un mes</b> y acuerdo del Pleno (mayoría absoluta si es de dominio público).</li>
  <li><b>Inventario</b>: se actualiza de forma continua, se rectifica anualmente y lo aprueba el <b>Pleno</b>.</li>
  <li>Uso privativo sin obras permanentes → <b>licencia</b>; con obras permanentes o uso anormal → <b>concesión</b>, de <b>99 años</b> como máximo.</li>
  <li><b>Enajenación</b>: previa declaración de alienabilidad y valoración técnica. Pleno; <b>mayoría absoluta</b> si supera el <b>20 %</b> de los recursos ordinarios. El Presidente puede enajenar si no pasa del <b>5 %</b>. Procedimiento: <b>subasta pública</b> y, excepcionalmente, enajenación directa.</li>
  <li><b>Comunales</b>: desafectación con acuerdo por mayoría absoluta, exposición pública de un mes y <b>aprobación del Gobierno de Navarra</b>. Beneficiarios: mayores de edad, empadronados con la antigüedad que fije la ordenanza (entre <b>1 y 6 años</b>) y residentes al menos <b>9 meses al año</b>.</li>
</ul>

<h3>Actividades, servicios y obras</h3>
<ul>
  <li><b>Intervención en la actividad privada (arts. 179-183)</b>: con igualdad, congruencia y el medio <b>menos restrictivo</b> de la libertad. Medios: ordenanzas y bandos, licencias, comunicación previa o declaración responsable, control posterior y órdenes individuales.</li>
  <li>Las licencias se otorgan <b>salvo el derecho de propiedad y sin perjuicio de tercero</b>.</li>
  <li><b>Gestión de servicios (art. 192)</b>. <i>Directa</i>: la propia entidad, organismo autónomo, entidad pública empresarial o sociedad mercantil de capital público. <i>Indirecta</i>: concesión, gestión interesada, arrendamiento, concierto y sociedad de capital mixto. Los que implican <b>ejercicio de autoridad</b> se gestionan siempre de forma <b>directa</b>.</li>
</ul>

<h3>Personal y funciones públicas necesarias (título VII)</h3>
<ul>
  <li>Personal: funcionarios, eventuales y contratados (fijos o temporales). En lo no previsto, rige el <b>Estatuto del Personal de las AA. PP. de Navarra</b>.</li>
  <li>Funciones públicas necesarias en todas las entidades: <b>secretaría</b> (fe pública y asesoramiento legal), <b>intervención</b> (control, gestión económica y contabilidad) y <b>tesorería</b>. Secretaría e intervención: funcionarios con <b>habilitación foral</b>.</li>
</ul>

<h3>Presupuesto (título VIII)</h3>
<ul>
  <li><b>Presupuesto General Único</b>, anual, que coincide con el año natural. Aprobación definitiva antes del <b>31 de diciembre</b>; si no, se <b>prorroga</b> el anterior.</li>
  <li>Aprobado inicialmente, se expone <b>15 días hábiles</b> previo anuncio en el BON y en el tablón de anuncios.</li>
  <li>Cuenta General: a la Comisión Especial de Cuentas antes del <b>1 de junio</b>; exposición de <b>15 días hábiles</b>; aprobación del Pleno. Control externo: <b>Cámara de Comptos</b>.</li>
</ul>

<h3>Procedimiento, normas locales y recursos (título IX)</h3>
<ul>
  <li><b>Silencio (art. 318)</b>: peticiones sin respuesta en <b>3 meses</b> → <b>estimadas</b>. Pero las licencias sobre actividades personales y uso del patrimonio local se resuelven en <b>1 mes</b> y el silencio es <b>desestimatorio</b> (art. 319).</li>
  <li>Licencias: las otorga el <b>Presidente</b>, salvo que la ley sectorial diga otra cosa.</li>
  <li><b>Informe previo del Secretario</b> (art. 322): acuerdos con mayoría especial y cuando lo ordene el Presidente o lo pida 1/3 de los miembros.</li>
  <li><b>Ordenanzas y reglamentos (art. 325)</b>: aprobación inicial del Pleno, información pública mínima de <b>30 días</b> (anuncio en el BON y en el tablón de anuncios) y aprobación definitiva. Sin reclamaciones, la inicial pasa a definitiva. Surten efecto con la <b>publicación íntegra en el BON</b> (art. 326). Las ordenanzas de comunales requieren mayoría absoluta.</li>
  <li><b>Reglamentos</b> si regulan la organización; <b>ordenanzas</b> en otro caso. <b>Bandos</b>: los dicta el Alcalde.</li>
  <li><b>Recurso de alzada ante el Tribunal Administrativo de Navarra (arts. 333-340)</b>: <b>potestativo y gratuito</b>; <b>1 mes</b> si el acto es expreso. Puede interponerlo cualquier <b>vecino</b> aunque no le afecte personalmente. Se resuelve en <b>6 meses</b> (si no, desestimado). <b>No suspende</b> la ejecución del acto. Su resolución pone fin a la vía administrativa foral → contencioso.</li>
</ul>
`,
  claves: [
    { f: 'Entidad local básica de Navarra', b: 'El municipio', r: 'Arts. 2 y 6 LFAL' },
    { f: 'Elementos del municipio', b: 'Territorio, población y organización', r: 'Art. 6.2 LFAL' },
    { f: 'Concejo abierto obligatorio en municipios de…', b: 'Menos de 100 habitantes', r: 'Art. 32.1 LFAL' },
    { f: 'Concejo abierto obligatorio en concejos de…', b: 'Menos de 50 habitantes', r: 'Art. 38.3 LFAL' },
    { f: 'Pleno ordinario en un municipio de hasta 5.000 habitantes', b: 'Como mínimo cada tres meses', r: 'Art. 77.1 LFAL' },
    { f: 'Pleno extraordinario a petición de concejales', b: '1/4 del número legal; máximo 3 peticiones por concejal al año; celebración en 15 días hábiles como máximo', r: 'Art. 77 LFAL' },
    { f: 'Antelación de la convocatoria del Pleno', b: 'Dos días hábiles (salvo urgencia, que ratifica el Pleno)', r: 'Art. 78.1 LFAL' },
    { f: 'Quórum de las sesiones', b: 'Presidente y Secretario + 1/3 del número legal, nunca menos de 3', r: 'Art. 79.1 LFAL' },
    { f: 'Votaciones nominales obligatorias', b: 'Moción de censura y cuestión de confianza', r: 'Art. 85.2 LFAL' },
    { f: 'Empate en una votación', b: 'Nueva votación; si persiste, voto de calidad del Presidente', r: 'Art. 87.1 LFAL' },
    { f: 'Plazo para entregar copias y certificaciones de acuerdos a los ciudadanos', b: '15 días', r: 'Art. 95.1 LFAL' },
    { f: 'Iniciativa popular en municipios de 2.001 a 5.000 habitantes', b: 'Firmas del 20 % de los vecinos', r: 'Art. 96 bis LFAL' },
    { f: 'Clases de bienes de las entidades locales de Navarra', b: 'Dominio público, comunales y patrimoniales', r: 'Art. 97.2 LFAL' },
    { f: 'Plazo máximo de una concesión sobre bienes de uso público', b: '99 años', r: 'Art. 123.3 LFAL' },
    { f: 'Enajenación por el Presidente', b: 'Bienes no precisos cuyo valor no exceda del 5 % de los recursos ordinarios', r: 'Art. 132.2 LFAL' },
    { f: 'Silencio en peticiones a entidades locales (art. 318)', b: 'Estimatorio a los 3 meses', r: 'Art. 318.2 LFAL' },
    { f: 'Información pública de ordenanzas y reglamentos', b: 'Mínimo 30 días, anuncio en el BON y en el tablón de anuncios', r: 'Art. 325.1 LFAL' },
    { f: 'Exposición pública del presupuesto aprobado inicialmente', b: '15 días hábiles', r: 'Art. 271 LFAL' },
    { f: 'Recurso de alzada ante el Tribunal Administrativo de Navarra', b: 'Potestativo y gratuito; 1 mes si el acto es expreso; se resuelve en 6 meses; no suspende la ejecución', r: 'Arts. 337-339 LFAL' },
  ],
  preguntas: [
    { q: 'Según la Ley Foral 6/1990, la entidad local básica en que se organiza territorialmente la Comunidad Foral de Navarra es:', o: ['El concejo', 'El municipio', 'La comarca', 'La merindad'], c: 1, e: 'Art. 2 LFAL: los municipios son las entidades locales básicas de la organización territorial de Navarra.', r: 'Art. 2 LFAL' },
    { q: 'Según el artículo 6.2 de la Ley Foral 6/1990, son elementos del municipio:', o: ['El territorio, la población y la organización', 'El término, los vecinos y el Ayuntamiento', 'El territorio, el padrón y el presupuesto', 'La población, los bienes comunales y la organización'], c: 0, e: 'Art. 6.2 LFAL: son elementos del municipio el territorio, la población y la organización.', r: 'Art. 6.2 LFAL' },
    { q: '¿Cuál de las siguientes NO tiene la condición de entidad local de Navarra según el artículo 3 de la Ley Foral 6/1990?', o: ['Los concejos', 'La Comunidad de Bardenas Reales', 'Las mancomunidades de ayuntamientos', 'Las merindades'], c: 3, e: 'El art. 3 enumera comarcas, concejos, Bardenas Reales y otras corporaciones tradicionales, mancomunidades de ayuntamientos y mancomunidades de planificación general. Las merindades no son entidades locales.', r: 'Art. 3 LFAL' },
    { q: 'Funcionarán obligatoriamente en régimen de concejo abierto los municipios de Navarra con población:', o: ['Inferior a 100 habitantes', 'Inferior a 50 habitantes', 'Inferior a 250 habitantes', 'Inferior a 500 habitantes'], c: 0, e: 'Art. 32.1 LFAL: funcionan en concejo abierto los municipios con población inferior a cien habitantes. El límite de 50 habitantes es el de los concejos (art. 38.3).', r: 'Art. 32.1 LFAL' },
    { q: 'Para que un municipio de más de 100 habitantes funcione voluntariamente en concejo abierto, se requiere:', o: ['Solo el acuerdo del Pleno por mayoría absoluta', 'La petición de la mayoría de los vecinos, el acuerdo del Ayuntamiento por dos tercios y la aprobación del Gobierno de Navarra', 'Una consulta popular autorizada por el Gobierno de la Nación', 'La aprobación del Parlamento de Navarra'], c: 1, e: 'Art. 32.2 LFAL: petición de la mayoría de los vecinos, decisión favorable del Ayuntamiento por mayoría de dos tercios de sus miembros y aprobación por el Gobierno de Navarra.', r: 'Art. 32.2 LFAL' },
    { q: 'Los concejos de Navarra se gobiernan por:', o: ['Un Alcalde pedáneo y una Comisión de Gobierno', 'Un Presidente y una Junta o, en su caso, Concejo abierto', 'El Ayuntamiento del municipio al que pertenecen', 'Una Asamblea concejil y un Secretario'], c: 1, e: 'Art. 38.1 LFAL: el gobierno y la administración de los concejos corresponden a un Presidente y a una Junta o Concejo abierto.', r: 'Art. 38.1 LFAL' },
    { q: 'Según la Ley Foral 6/1990, el municipio NO puede delegar en los concejos:', o: ['La limpieza viaria', 'La prestación de servicios que afecten a sus intereses', 'Las competencias urbanísticas', 'La realización de obras'], c: 2, e: 'Art. 30.1 LFAL: el municipio puede delegar obras y servicios en los concejos que lo acepten, pero en ningún caso las competencias urbanísticas.', r: 'Art. 30.1 LFAL' },
    { q: 'Los concejos otorgan licencias urbanísticas conforme al planeamiento:', o: ['Sin necesidad de informe alguno', 'Previo informe preceptivo y vinculante del Ayuntamiento', 'Previo informe facultativo del Gobierno de Navarra', 'Solo si el Ayuntamiento les delega la competencia'], c: 1, e: 'Art. 39.1.c LFAL: corresponde a los concejos el otorgamiento de licencias urbanísticas conforme al planeamiento, previo informe preceptivo y vinculante del Ayuntamiento.', r: 'Art. 39.1.c LFAL' },
    { q: 'En un municipio navarro de 2.600 habitantes, el Pleno celebrará sesión ordinaria como mínimo:', o: ['Cada mes', 'Cada dos meses', 'Cada tres meses', 'Cada seis meses'], c: 2, e: 'Art. 77.1 LFAL: cada mes en municipios de más de 20.000 habitantes, cada dos meses entre 5.001 y 20.000 y cada tres meses en los de hasta 5.000.', r: 'Art. 77.1 LFAL' },
    { q: 'El Pleno celebrará sesión extraordinaria cuando lo solicite, al menos:', o: ['Un tercio del número legal de miembros', 'La cuarta parte del número legal de miembros', 'La mayoría absoluta de los concejales', 'Cualquier grupo político'], c: 1, e: 'Art. 77.2.b LFAL: cuando lo solicite la cuarta parte, al menos, del número legal de miembros, sin que ningún concejal pueda solicitar más de tres al año.', r: 'Art. 77.2.b LFAL' },
    { q: 'Solicitado un Pleno extraordinario por los concejales, su celebración no podrá demorarse más de:', o: ['Diez días naturales', 'Quince días hábiles', 'Un mes', 'Dos meses'], c: 1, e: 'Art. 77.3 LFAL: la celebración no podrá demorarse por más de quince días hábiles desde que fuera solicitada.', r: 'Art. 77.3 LFAL' },
    { q: 'Las sesiones plenarias, salvo las extraordinarias urgentes, se convocan con una antelación mínima de:', o: ['24 horas', 'Dos días hábiles', 'Cinco días naturales', 'Diez días hábiles'], c: 1, e: 'Art. 78.1 LFAL: al menos con dos días hábiles de antelación. La urgencia debe ratificarla el Pleno por mayoría simple.', r: 'Art. 78.1 LFAL' },
    { q: 'Para que una sesión pueda celebrarse se requiere la asistencia del Presidente, del Secretario y de:', o: ['La mayoría absoluta del número legal de miembros', 'Un tercio del número legal de miembros, que nunca podrá ser inferior a tres', 'La mitad de los concejales presentes', 'Un cuarto del número legal de miembros'], c: 1, e: 'Art. 79.1 LFAL: se requiere un tercio del número legal de miembros, nunca inferior a tres, y debe mantenerse durante toda la sesión.', r: 'Art. 79.1 LFAL' },
    { q: 'El debate y votación de asuntos que puedan afectar al honor e intimidad de los ciudadanos podrán ser secretos cuando así lo acuerde:', o: ['El Alcalde', 'El Pleno por mayoría simple', 'El Pleno por mayoría absoluta', 'La Junta de Gobierno Local'], c: 2, e: 'Art. 80.1 LFAL: las sesiones son públicas, pero pueden ser secretos el debate y votación de asuntos que afecten al art. 18.1 CE cuando así se acuerde por mayoría absoluta.', r: 'Art. 80.1 LFAL' },
    { q: 'En las sesiones extraordinarias, ¿cuándo pueden tratarse asuntos que no figuren en el orden del día?', o: ['Nunca, en ningún caso', 'Cuando lo decida el Presidente por razones de urgencia', 'Si son urgentes, están todos los miembros y lo acuerdan por unanimidad', 'Si lo ratifica la mayoría absoluta del número legal'], c: 2, e: 'Art. 81.1 LFAL: solo si son de carácter urgente, están presentes todos los miembros de la Corporación y así lo acuerdan por unanimidad. En las ordinarias basta la urgencia motivada ratificada por mayoría absoluta.', r: 'Art. 81 LFAL' },
    { q: 'Según la Ley Foral 6/1990, ¿qué votaciones son necesariamente nominales?', o: ['Las de aprobación del presupuesto', 'Las de la moción de censura al Alcalde y la cuestión de confianza', 'Todas las que requieran mayoría absoluta', 'Las de aprobación de ordenanzas fiscales'], c: 1, e: 'Art. 85.2 LFAL: serán necesariamente nominales la votación de la moción de censura al Alcalde y la de la cuestión de confianza.', r: 'Art. 85.2 LFAL' },
    { q: 'Un concejal que se ausenta una vez iniciada la deliberación de un asunto y no está presente al votarse:', o: ['Vota en contra', 'Se considera que se abstiene', 'Anula la votación', 'Debe delegar su voto'], c: 1, e: 'Art. 86.3 LFAL: la ausencia una vez iniciada la deliberación equivale a la abstención si no se está presente en el momento de la votación.', r: 'Art. 86.3 LFAL' },
    { q: 'Si una votación del Pleno resulta en empate:', o: ['Se entiende rechazada la propuesta', 'Decide directamente el voto de calidad del Presidente', 'Se repite la votación y, si persiste el empate, decide el voto de calidad del Presidente', 'El asunto queda sobre la mesa hasta la siguiente sesión'], c: 2, e: 'Art. 87.1 LFAL: se efectúa una nueva votación y, si persiste el empate, decide el voto de calidad del Presidente.', r: 'Art. 87.1 LFAL' },
    { q: 'Las copias y certificaciones de acuerdos que soliciten los ciudadanos deberán entregarse en el plazo de:', o: ['Diez días', 'Quince días', 'Un mes', 'Cinco días hábiles'], c: 1, e: 'Art. 95.1 LFAL: todos los ciudadanos tienen derecho a obtener copias y certificaciones de las resoluciones y acuerdos, que deberán entregarse en el plazo de quince días.', r: 'Art. 95.1 LFAL' },
    { q: 'No pueden someterse a consulta popular los asuntos relativos a:', o: ['El urbanismo municipal', 'La Hacienda local', 'Los servicios sociales', 'Las fiestas locales'], c: 1, e: 'Art. 96.1 LFAL: pueden someterse a consulta los asuntos de competencia propia municipal de especial relevancia, con excepción de los relativos a la Hacienda local.', r: 'Art. 96.1 LFAL' },
    { q: 'En un municipio de 2.600 habitantes, una iniciativa popular debe ir suscrita al menos por el siguiente porcentaje de vecinos:', o: ['30 %', '20 %', '10 %', '5 %'], c: 1, e: 'Art. 96 bis LFAL: 30 % hasta 2.000 habitantes; 20 % de 2.001 a 5.000; 10 % de 5.001 a 50.000; 5 % a partir de 50.001.', r: 'Art. 96 bis LFAL' },
    { q: 'Según la Ley Foral 6/1990, los bienes de las entidades locales de Navarra se clasifican en:', o: ['Demaniales y privados', 'De dominio público, comunales y patrimoniales', 'De uso público, de servicio público y comunales', 'Comunales, de propios y patrimoniales'], c: 1, e: 'Art. 97.2 LFAL: bienes de dominio público, bienes comunales y bienes de dominio privado o patrimoniales.', r: 'Art. 97.2 LFAL' },
    { q: 'Los bienes comunales son aquellos:', o: ['Destinados a un servicio público', 'Cuyo aprovechamiento y disfrute corresponde al común de los vecinos', 'Que la entidad local puede vender libremente', 'Que pertenecen a varios municipios a la vez'], c: 1, e: 'Art. 98.2 LFAL. Además, tienen la consideración de bienes de dominio público (art. 99.2) y son inalienables, imprescriptibles e inembargables (art. 100).', r: 'Art. 98.2 LFAL' },
    { q: 'El inventario de bienes de la entidad local se rectifica:', o: ['Cada cuatro años', 'Anualmente', 'Solo al renovarse la Corporación', 'Cada vez que lo pida el Gobierno de Navarra'], c: 1, e: 'Art. 113 LFAL: el inventario es de actualización continua, se rectifica anualmente, se comprueba al renovarse la Corporación y lo aprueba el Pleno.', r: 'Art. 113 LFAL' },
    { q: 'La utilización privativa de un bien de uso público que requiera obras o instalaciones permanentes está sujeta a:', o: ['Licencia', 'Concesión administrativa', 'Comunicación previa', 'Autorización del Gobierno de Navarra'], c: 1, e: 'Art. 123.1.a LFAL: está sujeta a concesión, que no podrá superar los noventa y nueve años. Sin obras permanentes bastaría licencia (art. 122).', r: 'Arts. 122 y 123 LFAL' },
    { q: 'El Presidente de la Corporación puede enajenar bienes que no sean precisos para los fines de la entidad cuando su cuantía no exceda del:', o: ['5 % de los recursos ordinarios del presupuesto', '10 % de los recursos ordinarios del presupuesto', '20 % de los recursos ordinarios del presupuesto', '25 % del presupuesto total'], c: 0, e: 'Art. 132.2 LFAL: el Presidente puede enajenar hasta el 5 %. Si el bien supera el 20 %, el Pleno necesita mayoría absoluta del número legal.', r: 'Art. 132.2 LFAL' },
    { q: 'El procedimiento general de enajenación de bienes de las entidades locales, salvo la permuta, es:', o: ['El concurso', 'La subasta pública', 'La adjudicación directa', 'El sorteo'], c: 1, e: 'Art. 133 LFAL: será el de subasta pública y, excepcionalmente, la enajenación directa.', r: 'Art. 133 LFAL' },
    { q: 'La desafectación de bienes comunales para cederlos o gravarlos requiere, entre otros trámites:', o: ['Acuerdo por mayoría simple y publicación en el BON', 'Acuerdo inicial por mayoría absoluta, exposición pública de un mes y aprobación del Gobierno de Navarra', 'Solo la aprobación del Gobierno de Navarra', 'Consulta popular entre los vecinos'], c: 1, e: 'Art. 140.2 LFAL: acuerdo inicial por mayoría absoluta, exposición pública un mes, resolución de reclamaciones por mayoría absoluta y aprobación por el Gobierno de Navarra.', r: 'Art. 140.2 LFAL' },
    { q: 'Para ser beneficiario de los aprovechamientos comunales, el titular de la unidad familiar debe residir efectiva y continuadamente en la entidad al menos:', o: ['Seis meses al año', 'Nueve meses al año', 'Todo el año', 'Tres meses al año'], c: 1, e: 'Art. 142.1.c LFAL: al menos durante nueve meses al año, además de ser mayor de edad, estar empadronado con la antigüedad fijada (entre uno y seis años) y estar al corriente con la entidad.', r: 'Art. 142.1 LFAL' },
    { q: 'Los servicios públicos locales que impliquen ejercicio de autoridad se gestionarán:', o: ['Mediante concesión', 'Necesariamente por gestión directa, por la propia entidad o por un organismo autónomo local', 'Mediante sociedad mercantil de capital mixto', 'Por concierto con particulares'], c: 1, e: 'Art. 193.1 LFAL.', r: 'Art. 193.1 LFAL' },
    { q: '¿Cuál de las siguientes es una forma de gestión indirecta de servicios públicos locales?', o: ['El organismo autónomo local', 'La entidad pública empresarial local', 'La gestión interesada', 'La gestión por la propia entidad local'], c: 2, e: 'Art. 192.3 LFAL: son formas indirectas la concesión, la gestión interesada, el arrendamiento, el concierto y la sociedad de capital solo parcialmente local. Las demás opciones son formas de gestión directa.', r: 'Art. 192 LFAL' },
    { q: 'Son funciones públicas necesarias en todas las entidades locales de Navarra:', o: ['Secretaría, intervención y tesorería', 'Secretaría, policía local y archivo', 'Intervención, registro y urbanismo', 'Secretaría, recaudación y padrón'], c: 0, e: 'Art. 234.1 LFAL. Secretaría e intervención están reservadas, con carácter general, a funcionarios con habilitación foral.', r: 'Art. 234 LFAL' },
    { q: 'Si el Presupuesto General Único no ha entrado en vigor el primer día del ejercicio:', o: ['La entidad no puede realizar gastos', 'Se prorroga automáticamente el del ejercicio anterior', 'Lo aprueba el Gobierno de Navarra', 'Se aplica un presupuesto provisional del Alcalde'], c: 1, e: 'Art. 270 LFAL: debe aprobarse definitivamente antes del 31 de diciembre; si no, queda automáticamente prorrogada la vigencia del anterior.', r: 'Art. 270 LFAL' },
    { q: 'Aprobado inicialmente el presupuesto, se expone al público en la secretaría durante:', o: ['Diez días hábiles', 'Quince días hábiles', 'Treinta días naturales', 'Un mes'], c: 1, e: 'Art. 271 LFAL: quince días hábiles, previo anuncio en el Boletín Oficial de Navarra y en el tablón de anuncios.', r: 'Art. 271 LFAL' },
    { q: 'Según el artículo 318 de la Ley Foral 6/1990, si una entidad local no notifica en tres meses la resolución de una petición:', o: ['Se entiende desestimada', 'Se entiende estimada', 'Caduca el procedimiento', 'El interesado debe reiterar la petición'], c: 1, e: 'Art. 318.2 LFAL: el silencio tiene efecto estimatorio si transcurren tres meses sin notificar la resolución. Ojo: las licencias de actividades personales y uso del patrimonio local se resuelven en un mes con silencio desestimatorio (art. 319).', r: 'Art. 318.2 LFAL' },
    { q: 'La aprobación de una ordenanza municipal exige un periodo de información pública mínimo de:', o: ['Quince días hábiles', 'Veinte días', 'Treinta días', 'Dos meses'], c: 2, e: 'Art. 325.1.b LFAL: información pública, previo anuncio en el BON y en el tablón de anuncios, por el plazo mínimo de treinta días.', r: 'Art. 325.1 LFAL' },
    { q: 'Si durante la información pública de una ordenanza no se presenta ninguna reclamación:', o: ['Debe repetirse el trámite de información pública por otros treinta días', 'El acuerdo hasta entonces provisional se entiende definitivamente adoptado', 'La aprobación definitiva corresponde al Alcalde mediante resolución', 'El expediente caduca y debe iniciarse de nuevo la tramitación'], c: 1, e: 'Art. 325.1 LFAL: el acuerdo inicial pasa a definitivo, pero para producir efectos debe publicarse esa circunstancia junto con el texto definitivo en el BON (art. 326).', r: 'Arts. 325 y 326 LFAL' },
    { q: 'Las disposiciones generales de las entidades locales que regulan la organización y funcionamiento de la propia Administración local adoptan la forma de:', o: ['Ordenanzas', 'Reglamentos', 'Bandos', 'Decretos'], c: 1, e: 'Art. 324.1 LFAL: reglamentos si regulan la organización y funcionamiento; ordenanzas en otro caso.', r: 'Art. 324.1 LFAL' },
    { q: 'El recurso de alzada ante el Tribunal Administrativo de Navarra contra un acto expreso de una entidad local:', o: ['Es obligatorio y se interpone en dos meses', 'Es potestativo y gratuito y se interpone en un mes', 'Es obligatorio, gratuito y suspende la ejecución del acto', 'Solo pueden interponerlo los interesados directos'], c: 1, e: 'Art. 337 LFAL: es potestativo y gratuito, y el plazo es de un mes si el acto es expreso. Pueden interponerlo también los vecinos aunque no les afecte personalmente.', r: 'Art. 337 LFAL' },
    { q: 'El Tribunal Administrativo de Navarra debe resolver los recursos de alzada en el plazo de:', o: ['Tres meses', 'Seis meses', 'Un año', 'Un mes'], c: 1, e: 'Art. 338.2 LFAL: seis meses; transcurrido el plazo sin resolución expresa, se pueden entender desestimados.', r: 'Art. 338.2 LFAL' },
    { q: 'La interposición del recurso de alzada ante el Tribunal Administrativo de Navarra:', o: ['Suspende siempre la ejecución del acto', 'No suspende la ejecución del acto, y el Tribunal no puede suspenderla', 'Suspende la ejecución si lo pide el recurrente', 'Suspende la ejecución durante un mes'], c: 1, e: 'Art. 339 LFAL: la interposición no suspende la ejecución del acto, y durante la tramitación el Tribunal Administrativo no puede suspenderla.', r: 'Art. 339 LFAL' },
  ],
};
