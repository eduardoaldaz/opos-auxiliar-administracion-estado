// Tema 9. La organización territorial del Estado. Las Comunidades Autónomas. La Administración local.
// Fuentes: CE (Título VIII, arts. 137 a 158) y Ley 7/1985, de 2 de abril, Reguladora de las Bases del Régimen Local (LRBRL).

export default {
  esquema: `
<h3>Principios (arts. 137 a 139 CE)</h3>
<ul>
  <li><b>Art. 137</b>: el Estado se organiza territorialmente en <b>municipios, provincias y Comunidades Autónomas</b>; todas gozan de <b>autonomía</b> para la gestión de sus intereses.</li>
  <li>Principios: <b>unidad</b>, <b>autonomía</b> y <b>solidaridad</b> (arts. 2 y 138); igualdad de derechos de los españoles en cualquier parte del territorio (art. 139).</li>
</ul>

<h3>Acceso a la autonomía</h3>
<ul>
  <li><b>Vía del art. 143</b> (lenta): iniciativa de las Diputaciones interesadas y de las <b>dos terceras partes de los municipios</b> cuya población sea la mayoría del censo electoral de cada provincia. Ampliación de competencias pasados <b>5 años</b> (art. 148.2).</li>
  <li><b>Vía del art. 151</b> (rápida): iniciativa de las Diputaciones y de las <b>tres cuartas partes de los municipios</b> de cada provincia que representen la mayoría del censo, y ratificación en <b>referéndum</b> por la mayoría absoluta de los electores de cada provincia.</li>
  <li><b>Estatuto de Autonomía</b> (art. 147): norma institucional básica de cada Comunidad; se aprueba por <b>ley orgánica</b>. Contiene la denominación, el territorio, las instituciones y las competencias.</li>
  <li><b>Art. 145</b>: en ningún caso se admite la <b>federación</b> de Comunidades Autónomas.</li>
  <li>Hoy hay <b>17 Comunidades Autónomas</b> y <b>2 Ciudades Autónomas</b> (Ceuta y Melilla).</li>
</ul>

<h3>Instituciones (art. 152)</h3>
<ul>
  <li><b>Asamblea Legislativa</b>, elegida por sufragio universal con representación proporcional.</li>
  <li><b>Consejo de Gobierno</b> y <b>Presidente</b>, elegido por la Asamblea entre sus miembros y nombrado por el <b>Rey</b>.</li>
  <li><b>Tribunal Superior de Justicia</b>.</li>
</ul>

<h3>Competencias</h3>
<ul>
  <li><b>Art. 148</b>: competencias que pueden asumir las CCAA. <b>Art. 149</b>: competencias <b>exclusivas del Estado</b> (nacionalidad, relaciones internacionales, defensa, Administración de Justicia, legislación mercantil, penal y laboral…).</li>
  <li><b>Cláusula residual (art. 149.3)</b>: lo no atribuido al Estado puede corresponder a las CCAA según sus Estatutos; lo no asumido por estas corresponde al Estado, cuyas normas <b>prevalecen</b> en caso de conflicto y son <b>supletorias</b> del derecho autonómico.</li>
  <li><b>Art. 150</b>: leyes marco (150.1), ley orgánica de <b>transferencia o delegación</b> (150.2) y leyes de <b>armonización</b> (150.3: el Congreso y el Senado aprecian su necesidad por mayoría absoluta).</li>
  <li><b>Art. 155</b>: si una CA incumple sus obligaciones o atenta gravemente contra el interés general, el Gobierno, previo requerimiento al Presidente autonómico, puede adoptar medidas con la aprobación de la <b>mayoría absoluta del Senado</b>.</li>
</ul>

<h3>Administración local (LRBRL)</h3>
<ul>
  <li><b>Entidades locales (art. 3)</b>: el <b>municipio</b>, la <b>provincia</b> y la <b>isla</b> en los archipiélagos balear y canario. También comarcas, áreas metropolitanas y mancomunidades de municipios.</li>
  <li><b>Municipio (art. 11)</b>: entidad local básica. Elementos: <b>territorio, población y organización</b>. Su territorio es el <b>término municipal</b>; los vecinos se inscriben en el <b>padrón municipal</b>.</li>
  <li><b>Órganos del municipio (art. 20)</b>: en todos, <b>Alcalde, Tenientes de Alcalde y Pleno</b>. La <b>Junta de Gobierno Local</b>, en los de más de <b>5.000 habitantes</b> (y en los menores si lo acuerda el Pleno o lo prevé su reglamento orgánico).</li>
  <li><b>Provincia (art. 31)</b>: agrupación de municipios con personalidad jurídica propia. Gobierno: la <b>Diputación</b> (Presidente, Vicepresidentes, Junta de Gobierno y Pleno).</li>
  <li><b>Isla (art. 41)</b>: <b>Cabildos</b> en Canarias y <b>Consejos Insulares</b> en Baleares.</li>
  <li><b>Servicios mínimos (art. 26)</b>: en <b>todos</b> los municipios: alumbrado público, cementerio, recogida de residuos, limpieza viaria, agua potable, alcantarillado, acceso a núcleos de población y pavimentación. Más de <b>5.000</b>: parque público, biblioteca y tratamiento de residuos. Más de <b>20.000</b>: protección civil, servicios sociales, prevención y extinción de incendios e instalaciones deportivas. Más de <b>50.000</b>: transporte colectivo urbano y medio ambiente urbano.</li>
</ul>
<p class="nota">Vías de acceso: art. <b>143</b> = <b>2/3</b> de municipios · art. <b>151</b> = <b>3/4</b> de municipios + referéndum. Servicios mínimos: todos / <b>5.000</b> / <b>20.000</b> / <b>50.000</b> habitantes.</p>
`,

  claves: [
    { f: 'Entidades en que se organiza territorialmente el Estado', b: 'Municipios, provincias y Comunidades Autónomas', r: 'Art. 137 CE' },
    { f: 'Iniciativa autonómica del art. 143', b: 'Diputaciones interesadas y 2/3 de los municipios que sean mayoría del censo de cada provincia', r: 'Art. 143.2 CE' },
    { f: 'Iniciativa autonómica del art. 151', b: 'Diputaciones y 3/4 de los municipios de cada provincia, ratificada en referéndum', r: 'Art. 151.1 CE' },
    { f: 'Norma por la que se aprueban los Estatutos de Autonomía', b: 'Ley orgánica', r: 'Art. 81 y 147 CE' },
    { f: 'Mayoría para aplicar el art. 155', b: 'Mayoría absoluta del Senado', r: 'Art. 155.1 CE' },
    { f: 'Quién nombra al Presidente de una Comunidad Autónoma', b: 'El Rey, tras su elección por la Asamblea', r: 'Art. 152.1 CE' },
    { f: 'Entidades locales según el art. 3 LRBRL', b: 'Municipio, provincia e isla (Baleares y Canarias)', r: 'Art. 3.1 LRBRL' },
    { f: 'Elementos del municipio', b: 'Territorio, población y organización', r: 'Art. 11.2 LRBRL' },
    { f: 'Órganos que existen en todos los ayuntamientos', b: 'Alcalde, Tenientes de Alcalde y Pleno', r: 'Art. 20.1.a LRBRL' },
    { f: 'Municipios con Junta de Gobierno Local obligatoria', b: 'Los de más de 5.000 habitantes', r: 'Art. 20.1.b LRBRL' },
    { f: 'Órganos de gobierno de las islas', b: 'Cabildos (Canarias) y Consejos Insulares (Baleares)', r: 'Art. 41 LRBRL' },
    { f: 'Servicios mínimos en municipios de más de 50.000 habitantes', b: 'Además de los anteriores: transporte colectivo urbano de viajeros y medio ambiente urbano', r: 'Art. 26.1.d LRBRL' },
    { f: 'Ley Reguladora de las Bases del Régimen Local', b: 'Ley 7/1985, de 2 de abril', r: 'LRBRL' },
  ],

  preguntas: [
    { q: 'Según el artículo 137 de la Constitución, el Estado se organiza territorialmente en:', o: ['Municipios, comarcas, provincias y Comunidades Autónomas', 'Municipios, provincias y Comunidades Autónomas', 'Provincias y Comunidades Autónomas', 'Municipios, provincias, islas y Comunidades Autónomas'], c: 1, e: 'Art. 137: el Estado se organiza territorialmente en municipios, en provincias y en las Comunidades Autónomas que se constituyan. Todas estas entidades gozan de autonomía para la gestión de sus respectivos intereses.', r: 'Art. 137 CE' },
    { q: 'La iniciativa del proceso autonómico por la vía del artículo 143 corresponde a las Diputaciones interesadas y a:', o: ['Las tres cuartas partes de los municipios', 'Las dos terceras partes de los municipios cuya población represente la mayoría del censo electoral de cada provincia', 'La mitad de los municipios', 'Los Parlamentos provinciales'], c: 1, e: 'Art. 143.2: la iniciativa corresponde a todas las Diputaciones interesadas y a las dos terceras partes de los municipios cuya población represente, al menos, la mayoría del censo electoral de cada provincia o isla.', r: 'Art. 143.2 CE' },
    { q: 'La vía de acceso a la autonomía del artículo 151 exige, entre otros requisitos:', o: ['La ratificación mediante referéndum por la mayoría absoluta de los electores de cada provincia', 'La aprobación por mayoría simple del Senado', 'El acuerdo de la mitad de los municipios', 'La autorización del Consejo de Estado'], c: 0, e: 'Art. 151.1: iniciativa de las Diputaciones y de las tres cuartas partes de los municipios de cada provincia, que representen la mayoría del censo, ratificada mediante referéndum por el voto afirmativo de la mayoría absoluta de los electores de cada provincia.', r: 'Art. 151.1 CE' },
    { q: 'Los Estatutos de Autonomía se aprueban mediante:', o: ['Ley ordinaria', 'Ley orgánica', 'Real Decreto legislativo', 'Ley autonómica'], c: 1, e: 'Arts. 81.1 y 147.3: los Estatutos de Autonomía y su reforma se aprueban mediante ley orgánica.', r: 'Arts. 81 y 147 CE' },
    { q: 'Según el artículo 145 de la Constitución:', o: ['Las CCAA pueden federarse si lo aprueban las Cortes', 'En ningún caso se admitirá la federación de Comunidades Autónomas', 'Las CCAA pueden federarse con autorización del Gobierno', 'Solo pueden federarse las CCAA limítrofes'], c: 1, e: 'Art. 145.1: en ningún caso se admitirá la federación de Comunidades Autónomas.', r: 'Art. 145.1 CE' },
    { q: 'El Presidente de una Comunidad Autónoma es elegido por la Asamblea entre sus miembros y nombrado por:', o: ['El Presidente del Gobierno', 'El Rey', 'El Delegado del Gobierno', 'El Presidente de la Asamblea'], c: 1, e: 'Art. 152.1: un Presidente, elegido por la Asamblea de entre sus miembros y nombrado por el Rey, dirige el Consejo de Gobierno.', r: 'Art. 152.1 CE' },
    { q: 'Para adoptar las medidas del artículo 155 frente a una Comunidad Autónoma, el Gobierno necesita:', o: ['La aprobación de la mayoría absoluta del Congreso', 'La aprobación de la mayoría absoluta del Senado', 'El dictamen favorable del Tribunal Constitucional', 'La autorización de las Cortes en sesión conjunta'], c: 1, e: 'Art. 155.1: el Gobierno, previo requerimiento al Presidente de la Comunidad y, si no es atendido, con la aprobación por mayoría absoluta del Senado, podrá adoptar las medidas necesarias.', r: 'Art. 155.1 CE' },
    { q: 'Según el artículo 149.3, las materias no asumidas por los Estatutos de Autonomía corresponden:', o: ['A las Comunidades Autónomas', 'Al Estado', 'A los municipios', 'A quien determine el Tribunal Constitucional'], c: 1, e: 'Art. 149.3: la competencia sobre las materias que no se hayan asumido por los Estatutos corresponderá al Estado, cuyas normas prevalecerán en caso de conflicto y serán supletorias del derecho autonómico.', r: 'Art. 149.3 CE' },
    { q: 'La transferencia o delegación a las CCAA de facultades de titularidad estatal se realiza mediante:', o: ['Ley marco', 'Ley orgánica', 'Ley de armonización', 'Real Decreto'], c: 1, e: 'Art. 150.2: el Estado podrá transferir o delegar en las CCAA, mediante ley orgánica, facultades correspondientes a materia de titularidad estatal que por su propia naturaleza sean susceptibles de transferencia o delegación.', r: 'Art. 150.2 CE' },
    { q: 'Según la Ley 7/1985, son entidades locales territoriales:', o: ['El municipio, la provincia y la isla en los archipiélagos balear y canario', 'El municipio, la comarca y la provincia', 'El municipio y la mancomunidad', 'El municipio, la provincia y la Comunidad Autónoma'], c: 0, e: 'Art. 3.1 LRBRL: son entidades locales territoriales el municipio, la provincia y la isla en los archipiélagos balear y canario.', r: 'Art. 3.1 LRBRL' },
    { q: 'Son elementos del municipio:', o: ['El territorio, la población y la organización', 'El Alcalde, el Pleno y los concejales', 'El término municipal y el padrón', 'La población, el presupuesto y los servicios'], c: 0, e: 'Art. 11.2 LRBRL: son elementos del municipio el territorio, la población y la organización.', r: 'Art. 11.2 LRBRL' },
    { q: '¿Qué órganos existen en todos los ayuntamientos?', o: ['El Alcalde, los Tenientes de Alcalde y el Pleno', 'El Alcalde, la Junta de Gobierno Local y el Pleno', 'El Alcalde y la Comisión Especial de Cuentas', 'El Alcalde y la Junta de Gobierno Local'], c: 0, e: 'Art. 20.1.a LRBRL: el Alcalde, los Tenientes de Alcalde y el Pleno existen en todos los ayuntamientos.', r: 'Art. 20.1 LRBRL' },
    { q: 'La Junta de Gobierno Local existe obligatoriamente en los municipios con población superior a:', o: ['1.000 habitantes', '5.000 habitantes', '20.000 habitantes', '50.000 habitantes'], c: 1, e: 'Art. 20.1.b LRBRL: la Junta de Gobierno Local existe en todos los municipios con población superior a 5.000 habitantes y en los de menos cuando así lo disponga su reglamento orgánico o lo acuerde el Pleno.', r: 'Art. 20.1.b LRBRL' },
    { q: 'El órgano de gobierno y administración de las islas en Canarias es:', o: ['El Consejo Insular', 'El Cabildo', 'La Diputación Insular', 'La Mancomunidad'], c: 1, e: 'Art. 41 LRBRL: en Canarias, los Cabildos; en Baleares, los Consejos Insulares.', r: 'Art. 41 LRBRL' },
    { q: '¿Cuál de los siguientes servicios deben prestar TODOS los municipios?', o: ['Biblioteca pública', 'Transporte colectivo urbano de viajeros', 'Alumbrado público', 'Prevención y extinción de incendios'], c: 2, e: 'Art. 26.1.a LRBRL: en todos los municipios, alumbrado público, cementerio, recogida de residuos, limpieza viaria, abastecimiento domiciliario de agua potable, alcantarillado, acceso a núcleos de población y pavimentación de vías públicas.', r: 'Art. 26.1.a LRBRL' },
    { q: 'El transporte colectivo urbano de viajeros es servicio mínimo obligatorio en los municipios de más de:', o: ['5.000 habitantes', '20.000 habitantes', '50.000 habitantes', '100.000 habitantes'], c: 2, e: 'Art. 26.1.d LRBRL: en los municipios con población superior a 50.000 habitantes, además, transporte colectivo urbano de viajeros y medio ambiente urbano.', r: 'Art. 26.1.d LRBRL' },
    { q: 'Los servicios de protección civil y de prevención y extinción de incendios son obligatorios en los municipios de más de:', o: ['5.000 habitantes', '20.000 habitantes', '50.000 habitantes', 'Todos los municipios'], c: 1, e: 'Art. 26.1.c LRBRL: en los municipios con población superior a 20.000 habitantes, además, protección civil, evaluación e información de situaciones de necesidad social, prevención y extinción de incendios e instalaciones deportivas de uso público.', r: 'Art. 26.1.c LRBRL' },
    { q: 'El órgano de gobierno y administración de la provincia es:', o: ['El Delegado del Gobierno', 'La Diputación Provincial', 'El Subdelegado del Gobierno', 'El Consejo Provincial'], c: 1, e: 'Art. 141.2 CE y art. 31 LRBRL: el gobierno y la administración autónoma de las provincias están encomendados a Diputaciones u otras Corporaciones de carácter representativo.', r: 'Art. 141.2 CE' },
  ],
};
