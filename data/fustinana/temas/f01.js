// Tema 1. Constitución Española de 1978: título preliminar y título I (derechos y deberes fundamentales).
// Preguntas propias más las del temario AGE que tratan lo mismo (reutiliza).

export default {
  esquema: `
<h3>Datos básicos</h3>
<p>Aprobada en referéndum el <b>6 de diciembre de 1978</b>, sancionada el 27 y en vigor el <b>29 de diciembre de 1978</b>. Tiene <b>169 artículos</b>, organizados en un título preliminar y diez títulos.</p>

<h3>Título preliminar (arts. 1-9)</h3>
<table class="tabla">
  <tr><th>Art.</th><th>Contenido</th></tr>
  <tr><td>1</td><td><b>Estado social y democrático de Derecho</b>. Valores superiores: <b>libertad, justicia, igualdad y pluralismo político</b>. La soberanía reside en el <b>pueblo español</b>. Forma política: <b>Monarquía parlamentaria</b></td></tr>
  <tr><td>2</td><td>Unidad de la Nación española; derecho a la <b>autonomía</b> de nacionalidades y regiones; solidaridad</td></tr>
  <tr><td>3</td><td>El <b>castellano</b> es la lengua oficial: todos tienen el deber de conocerla y el derecho a usarla. Las demás lenguas son cooficiales según los Estatutos</td></tr>
  <tr><td>4</td><td>Bandera roja, amarilla y roja; la amarilla tiene doble anchura que cada roja</td></tr>
  <tr><td>5</td><td>La capital es la <b>villa de Madrid</b></td></tr>
  <tr><td>6</td><td><b>Partidos políticos</b>: expresan el pluralismo y son instrumento de participación; estructura democrática</td></tr>
  <tr><td>7</td><td><b>Sindicatos y asociaciones empresariales</b>: defienden sus intereses económicos y sociales; estructura democrática</td></tr>
  <tr><td>8</td><td><b>Fuerzas Armadas</b> (Ejército de Tierra, Armada y Ejército del Aire): garantizan la soberanía, la independencia, la integridad territorial y el orden constitucional</td></tr>
  <tr><td>9</td><td>Sujeción de todos a la Constitución (9.1); los poderes públicos promueven la igualdad real y efectiva (9.2); principios del 9.3: legalidad, jerarquía normativa, publicidad de las normas, irretroactividad de las disposiciones sancionadoras desfavorables, seguridad jurídica, responsabilidad e interdicción de la arbitrariedad</td></tr>
</table>

<h3>Título I: derechos y deberes fundamentales</h3>
<ul>
  <li><b>Art. 10</b>: la <b>dignidad de la persona</b> es fundamento del orden político. Los derechos se interpretan conforme a la Declaración Universal y los tratados ratificados por España.</li>
  <li><b>Capítulo I (arts. 11-13)</b>:
    <ul>
      <li>Nacionalidad: ningún español de origen puede ser privado de ella.</li>
      <li>Mayoría de edad a los <b>18 años</b>.</li>
      <li>Extranjeros: pueden tener sufragio en las elecciones municipales por tratado o ley, atendiendo a la reciprocidad.</li>
    </ul>
  </li>
  <li><b>Capítulo II</b>:
    <ul>
      <li><b>Art. 14</b>: igualdad ante la ley, sin discriminación.</li>
      <li><b>Sección 1.ª (arts. 15-29)</b>: derechos fundamentales y libertades públicas. Entre otros:
        <ul>
          <li>Vida (15). Libertad ideológica y religiosa (16). Libertad y seguridad, con detención de <b>72 horas</b> como máximo (17).</li>
          <li>Honor, intimidad e <b>inviolabilidad del domicilio</b> (18). Residencia y circulación (19). Expresión (20).</li>
          <li>Reunión (21). Asociación (22). Participación (23). <b>Tutela judicial efectiva</b> (24). Legalidad penal (25).</li>
          <li>Educación (27). Sindicación y huelga (28). <b>Petición</b> (29).</li>
        </ul>
      </li>
      <li><b>Sección 2.ª (arts. 30-38)</b>: derechos y deberes de los ciudadanos. Defensa de España y objeción de conciencia (30), tributos (31), matrimonio (32), propiedad (33), trabajo (35), negociación colectiva (37), libertad de empresa (38).</li>
    </ul>
  </li>
  <li><b>Capítulo III (arts. 39-52)</b>: <b>principios rectores</b> de la política social y económica, como familia, salud, cultura, medio ambiente, vivienda, discapacidad y tercera edad.</li>
  <li><b>Capítulo IV (arts. 53-54)</b>: garantías.
    <ul>
      <li>Los derechos del capítulo II vinculan a todos los poderes públicos; solo una ley que respete su contenido esencial puede regularlos.</li>
      <li><b>Amparo</b> ante el Tribunal Constitucional para el art. 14, la sección 1.ª y la objeción de conciencia (art. 30).</li>
      <li>Los principios rectores solo pueden alegarse ante los tribunales según lo que dispongan las leyes que los desarrollen.</li>
      <li><b>Defensor del Pueblo</b>: alto comisionado de las Cortes Generales.</li>
    </ul>
  </li>
  <li><b>Capítulo V (art. 55)</b>: suspensión de derechos en los estados de excepción y de sitio, o de forma individual en investigaciones sobre bandas armadas o terrorismo.</li>
</ul>
`,
  claves: [
    { f: 'Capital del Estado', b: 'La villa de Madrid', r: 'Art. 5 CE' },
    { f: 'Composición de las Fuerzas Armadas y su misión', b: 'Ejército de Tierra, Armada y Ejército del Aire; garantizar la soberanía e independencia de España, su integridad territorial y el ordenamiento constitucional', r: 'Art. 8 CE' },
    { f: '¿Puede privarse de la nacionalidad a un español de origen?', b: 'No, nunca', r: 'Art. 11.2 CE' },
    { f: 'Cuándo puede entrarse en un domicilio', b: 'Con consentimiento del titular, con resolución judicial o en caso de flagrante delito', r: 'Art. 18.2 CE' },
    { f: 'Derecho de petición de los militares', b: 'Solo individualmente y según su legislación específica', r: 'Art. 29.2 CE' },
    { f: 'Fundamento del orden político y de la paz social', b: 'La dignidad de la persona, sus derechos inviolables, el libre desarrollo de la personalidad, el respeto a la ley y a los derechos de los demás', r: 'Art. 10.1 CE' },
    { f: 'Defensor del Pueblo', b: 'Alto comisionado de las Cortes Generales para defender los derechos del título I; supervisa la actividad de la Administración', r: 'Art. 54 CE' },
  ],
  preguntas: [
    { q: 'Según el artículo 5 de la Constitución, la capital del Estado es:', o: ['Madrid', 'La villa de Madrid', 'La ciudad de Madrid', 'Madrid y su área metropolitana'], c: 1, e: 'Art. 5 CE: «La capital del Estado es la villa de Madrid».', r: 'Art. 5 CE' },
    { q: 'Según la Constitución, la estructura interna y el funcionamiento de los sindicatos y asociaciones empresariales deberán ser:', o: ['Jerárquicos', 'Democráticos', 'Libres de control', 'Aprobados por el Gobierno'], c: 1, e: 'Art. 7 CE. Lo mismo se exige a los partidos políticos (art. 6).', r: 'Art. 7 CE' },
    { q: 'Según el artículo 8 de la Constitución, las Fuerzas Armadas están constituidas por:', o: ['El Ejército de Tierra, la Armada y el Ejército del Aire', 'El Ejército, la Guardia Civil y la Policía Nacional', 'El Ejército de Tierra, la Armada, el Ejército del Aire y la Guardia Civil', 'Las Fuerzas y Cuerpos de Seguridad del Estado'], c: 0, e: 'Art. 8.1 CE.', r: 'Art. 8 CE' },
    { q: 'Según el artículo 2 de la Constitución, esta reconoce y garantiza el derecho a la autonomía de:', o: ['Las provincias y municipios', 'Las nacionalidades y regiones', 'Los pueblos de España', 'Las comunidades históricas'], c: 1, e: 'Art. 2 CE, junto con la solidaridad entre todas ellas.', r: 'Art. 2 CE' },
    { q: 'Según el artículo 10.1 de la Constitución, son fundamento del orden político y de la paz social:', o: ['La soberanía nacional, la indisoluble unidad de la Nación española y la solidaridad entre sus regiones', 'La dignidad de la persona, sus derechos inviolables, el libre desarrollo de la personalidad y el respeto a la ley y a los derechos de los demás', 'La libertad, la justicia, la igualdad y el pluralismo político como valores superiores del ordenamiento', 'La Corona, las Cortes Generales y el sometimiento de los poderes públicos a la Constitución'], c: 1, e: 'Art. 10.1 CE. Libertad, justicia, igualdad y pluralismo son los valores superiores del art. 1.1.', r: 'Art. 10.1 CE' },
    { q: 'Según el artículo 11 de la Constitución:', o: ['Ningún español de origen podrá ser privado de su nacionalidad', 'La nacionalidad se pierde por residir en el extranjero', 'Solo se admite la doble nacionalidad con países de la UE', 'La nacionalidad la regula un real decreto'], c: 0, e: 'Art. 11.2 CE. La nacionalidad se adquiere, conserva y pierde según lo que establezca la ley (art. 11.1).', r: 'Art. 11 CE' },
    { q: 'Según el artículo 14 de la Constitución, los españoles son iguales ante:', o: ['La Administración', 'La ley', 'Los tribunales', 'El Rey'], c: 1, e: 'Art. 14 CE: sin que pueda prevalecer discriminación alguna por razón de nacimiento, raza, sexo, religión, opinión o cualquier otra condición o circunstancia personal o social.', r: 'Art. 14 CE' },
    { q: 'Según el artículo 15 de la Constitución, queda abolida la pena de muerte:', o: ['Sin excepción alguna, en cualquier circunstancia', 'Salvo lo que dispongan las leyes penales militares para tiempos de guerra', 'Salvo en los delitos de terrorismo declarados por la Audiencia Nacional', 'Salvo para los delitos de traición contra la seguridad del Estado'], c: 1, e: 'Art. 15 CE. La LO 11/1995 la abolió también en tiempo de guerra, pero el texto constitucional mantiene esa salvedad.', r: 'Art. 15 CE' },
    { q: 'Según el artículo 16 de la Constitución:', o: ['La religión católica es la oficial del Estado', 'Ninguna confesión tendrá carácter estatal', 'Debe declararse la religión ante la Administración', 'Solo se garantiza la libertad religiosa de los españoles'], c: 1, e: 'Art. 16.3 CE. Nadie puede ser obligado a declarar sobre su ideología, religión o creencias (art. 16.2).', r: 'Art. 16 CE' },
    { q: 'Según el artículo 18.2 de la Constitución, puede entrarse en un domicilio sin consentimiento del titular:', o: ['Con orden de la autoridad gubernativa', 'Con resolución judicial o en caso de flagrante delito', 'Con autorización del Alcalde', 'Nunca'], c: 1, e: 'Art. 18.2 CE.', r: 'Art. 18.2 CE' },
    { q: 'El secreto de las comunicaciones, en especial de las postales, telegráficas y telefónicas, puede levantarse:', o: ['Por orden del Ministerio del Interior', 'Mediante resolución judicial', 'Por decisión de la policía en caso de urgencia', 'No puede levantarse nunca'], c: 1, e: 'Art. 18.3 CE.', r: 'Art. 18.3 CE' },
    { q: 'El derecho a la tutela judicial efectiva, sin que en ningún caso pueda producirse indefensión, se reconoce en el artículo:', o: ['17 CE', '20 CE', '24 CE', '53 CE'], c: 2, e: 'Art. 24.1 CE.', r: 'Art. 24 CE' },
    { q: 'Según el artículo 25 de la Constitución, la Administración civil:', o: ['Puede imponer cualquier sanción', 'No podrá imponer sanciones que, directa o subsidiariamente, impliquen privación de libertad', 'Puede imponer penas de prisión de hasta seis meses', 'No puede imponer sanciones económicas'], c: 1, e: 'Art. 25.3 CE.', r: 'Art. 25.3 CE' },
    { q: 'Según el artículo 29 de la Constitución, los miembros de las Fuerzas o Institutos armados pueden ejercer el derecho de petición:', o: ['Individual y colectivamente, como el resto de españoles', 'Solo individualmente y con arreglo a su legislación específica', 'Solo colectivamente, a través de sus asociaciones profesionales', 'No pueden ejercerlo mientras estén en servicio activo'], c: 1, e: 'Art. 29.2 CE. El resto de españoles lo ejerce individual y colectivamente, por escrito (art. 29.1).', r: 'Art. 29 CE' },
    { q: 'El derecho de petición está regulado en:', o: ['La Sección 1.ª del Capítulo II del Título I', 'La Sección 2.ª del Capítulo II del Título I', 'El Capítulo III del Título I', 'El Título Preliminar'], c: 0, e: 'Art. 29 CE, último artículo de la Sección 1.ª (arts. 15-29).', r: 'Art. 29 CE' },
    { q: 'El deber de contribuir al sostenimiento de los gastos públicos mediante un sistema tributario justo se recoge en el artículo:', o: ['14 CE', '31 CE', '40 CE', '128 CE'], c: 1, e: 'Art. 31.1 CE: el sistema tributario se inspira en los principios de igualdad y progresividad y nunca tendrá alcance confiscatorio.', r: 'Art. 31 CE' },
    { q: 'Según el artículo 32 de la Constitución:', o: ['El matrimonio se rige por el derecho canónico', 'El hombre y la mujer tienen derecho a contraer matrimonio con plena igualdad jurídica', 'La edad para casarse la fija la Constitución', 'El matrimonio es un deber cívico'], c: 1, e: 'Art. 32.1 CE.', r: 'Art. 32 CE' },
    { q: 'Según el artículo 53.1 de la Constitución, los derechos y libertades del Capítulo II del Título I:', o: ['Solo vinculan a la Administración y pueden desarrollarse por reglamento', 'Vinculan a todos los poderes públicos y solo una ley que respete su contenido esencial puede regular su ejercicio', 'Pueden regularse por decreto del Gobierno sin necesidad de ley previa', 'Solo son exigibles ante los tribunales cuando los desarrolle una ley orgánica'], c: 1, e: 'Art. 53.1 CE.', r: 'Art. 53.1 CE' },
    { q: 'Según el artículo 53.3 de la Constitución, los principios rectores de la política social y económica:', o: ['Pueden alegarse directamente en recurso de amparo ante el Tribunal Constitucional', 'Informan la actuación de los poderes públicos y solo pueden alegarse ante los tribunales según las leyes que los desarrollen', 'No vinculan a los poderes públicos, porque son meras declaraciones de intenciones', 'Solo vinculan a las comunidades autónomas que hayan asumido esas competencias'], c: 1, e: 'Art. 53.3 CE.', r: 'Art. 53.3 CE' },
    { q: 'Según el artículo 54 de la Constitución, el Defensor del Pueblo es:', o: ['Un órgano del Gobierno', 'Alto comisionado de las Cortes Generales para la defensa de los derechos del Título I', 'Un órgano del Poder Judicial', 'Un comisionado del Tribunal Constitucional'], c: 1, e: 'Art. 54 CE: podrá supervisar la actividad de la Administración, dando cuenta a las Cortes Generales.', r: 'Art. 54 CE' },
    { q: 'La protección de la salud, recogida en el artículo 43 de la Constitución, se ubica en:', o: ['La Sección 1.ª del Capítulo II, entre los derechos fundamentales', 'La Sección 2.ª del Capítulo II, entre los derechos de los ciudadanos', 'El Capítulo III, principios rectores de la política social y económica', 'El Título Preliminar, junto a los valores superiores'], c: 2, e: 'Art. 43 CE. El Capítulo III comprende los arts. 39 a 52.', r: 'Art. 43 CE' },
    { q: 'Según el artículo 55.2 de la Constitución, determinados derechos pueden suspenderse de forma individual, con intervención judicial y control parlamentario, para personas relacionadas con:', o: ['Investigaciones sobre delitos graves contra la Hacienda Pública', 'Investigaciones sobre la actuación de bandas armadas o elementos terroristas', 'Investigaciones sobre delitos de corrupción en la Administración', 'Investigaciones sobre cualquier delito castigado con prisión grave'], c: 1, e: 'Art. 55.2 CE: afecta a los arts. 17.2, 18.2 y 18.3.', r: 'Art. 55.2 CE' },
  ],
  reutiliza: ['t1-p0', 't1-p1', 't1-p2', 't1-p3', 't1-p4', 't1-p5', 't1-p6', 't1-p7', 't1-p8', 't1-p9', 't1-p10', 't1-p11', 't1-p12', 't1-p13', 't1-p14', 't1-p15', 't1-p16', 't1-p17', 't1-p18', 't1-p22', 't1-p25', 't1-p26', 't1-p27', 't16-p12', 't16-p17'],
  reutilizaClaves: ['t1-k0', 't1-k1', 't1-k2', 't1-k3', 't1-k4', 't1-k5', 't1-k6', 't1-k7', 't1-k8', 't1-k9', 't1-k10', 't1-k15'],
};
