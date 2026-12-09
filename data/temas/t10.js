// Tema 10. La organización de la Unión Europea.
// Fuentes: Tratado de la Unión Europea (TUE) y Tratado de Funcionamiento de la Unión Europea (TFUE), versiones consolidadas tras Lisboa.

export default {
  esquema: `
<h3>Los Tratados</h3>
<ul>
  <li>La UE se basa en el <b>Tratado de la Unión Europea (TUE)</b> y el <b>Tratado de Funcionamiento de la UE (TFUE)</b>, reformados por el <b>Tratado de Lisboa</b> (firmado en 2007, en vigor el <b>1 de diciembre de 2009</b>).</li>
  <li>España ingresó en las Comunidades Europeas el <b>1 de enero de 1986</b>.</li>
</ul>

<h3>Instituciones (art. 13 TUE)</h3>
<ul>
  <li>Parlamento Europeo · Consejo Europeo · Consejo · Comisión Europea · Tribunal de Justicia de la UE · Banco Central Europeo · Tribunal de Cuentas.</li>
</ul>

<h3>Consejo Europeo (art. 15 TUE)</h3>
<ul>
  <li><b>Jefes de Estado o de Gobierno</b> de los Estados miembros, su <b>Presidente</b> y el <b>Presidente de la Comisión</b>. Participa el Alto Representante.</li>
  <li>Da los <b>impulsos</b> y define las orientaciones políticas generales. <b>No ejerce función legislativa</b>.</li>
  <li>Decide por <b>consenso</b>, salvo que los Tratados digan otra cosa.</li>
  <li>Su <b>Presidente</b> se elige por mayoría cualificada para <b>2 años y medio</b>, renovable <b>una vez</b>.</li>
</ul>

<h3>Consejo de la UE (art. 16 TUE)</h3>
<ul>
  <li>Un representante de <b>rango ministerial</b> de cada Estado miembro.</li>
  <li>Ejerce <b>conjuntamente con el Parlamento</b> la función <b>legislativa y presupuestaria</b>.</li>
  <li><b>Presidencia rotatoria</b> de cada formación durante <b>6 meses</b> (salvo Asuntos Exteriores, presidida por el Alto Representante).</li>
  <li><b>Mayoría cualificada</b>: al menos el <b>55 % de los Estados</b> (mínimo 15) que representen al menos el <b>65 % de la población</b>.</li>
</ul>

<h3>Parlamento Europeo (art. 14 TUE)</h3>
<ul>
  <li>Elegido por <b>sufragio universal directo</b>, libre y secreto, por <b>5 años</b>.</li>
  <li>Máximo <b>750 diputados más el Presidente</b>; representación <b>decrecientemente proporcional</b>, mínimo <b>6</b> y máximo <b>96</b> por Estado.</li>
  <li>Funciones: <b>legislativa y presupuestaria</b> (con el Consejo), <b>control político</b> y <b>elección del Presidente de la Comisión</b>.</li>
  <li>Puede aprobar una <b>moción de censura</b> contra la Comisión por <b>2/3 de los votos emitidos</b> que representen la mayoría de sus miembros (art. 234 TFUE).</li>
  <li>Sede en <b>Estrasburgo</b>.</li>
</ul>

<h3>Comisión Europea (art. 17 TUE)</h3>
<ul>
  <li>Promueve el interés general de la Unión: tiene la <b>iniciativa legislativa</b>, ejecuta el presupuesto y es la «<b>guardiana de los Tratados</b>».</li>
  <li>Un comisario <b>por Estado miembro</b>; mandato de <b>5 años</b>; actúa con <b>plena independencia</b>.</li>
  <li>El <b>Presidente</b> lo propone el Consejo Europeo y lo <b>elige el Parlamento Europeo</b> por mayoría de sus miembros. El Alto Representante es uno de sus Vicepresidentes.</li>
</ul>

<h3>Tribunal de Justicia de la UE (art. 19 TUE)</h3>
<ul>
  <li>Comprende el <b>Tribunal de Justicia</b>, el <b>Tribunal General</b> y los tribunales especializados.</li>
  <li>Tribunal de Justicia: <b>un juez por Estado</b>, asistido por abogados generales; mandato de <b>6 años</b>, renovable. Sede en <b>Luxemburgo</b>.</li>
  <li>Garantiza el respeto del Derecho en la interpretación y aplicación de los Tratados (cuestiones prejudiciales, recursos de anulación, por incumplimiento…).</li>
</ul>

<h3>Actos jurídicos (art. 288 TFUE)</h3>
<ul>
  <li><b>Reglamento</b>: alcance general, obligatorio en todos sus elementos y <b>directamente aplicable</b>.</li>
  <li><b>Directiva</b>: obliga en cuanto al <b>resultado</b>; cada Estado elige la forma y los medios (<b>transposición</b>).</li>
  <li><b>Decisión</b>: obligatoria en todos sus elementos; si designa destinatarios, solo para ellos.</li>
  <li><b>Recomendaciones y dictámenes</b>: <b>no vinculantes</b>.</li>
</ul>
<p class="nota">Consejo Europeo (cumbres, Jefes de Estado o de Gobierno, sin función legislativa) ≠ Consejo de la UE (ministros, legisla con el Parlamento) ≠ Consejo de Europa (organización internacional ajena a la UE).</p>
`,

  claves: [
    { f: 'Entrada en vigor del Tratado de Lisboa', b: '1 de diciembre de 2009', r: 'Tratado de Lisboa' },
    { f: 'Fecha de ingreso de España en las Comunidades Europeas', b: '1 de enero de 1986', r: 'Tratado de adhesión' },
    { f: 'Mandato del Presidente del Consejo Europeo', b: '2 años y medio, renovable una vez', r: 'Art. 15.5 TUE' },
    { f: 'Composición del Consejo de la UE', b: 'Un representante de rango ministerial por Estado miembro', r: 'Art. 16.2 TUE' },
    { f: 'Mayoría cualificada en el Consejo', b: '55 % de los Estados (mínimo 15) que representen el 65 % de la población', r: 'Art. 16.4 TUE' },
    { f: 'Duración de la presidencia rotatoria del Consejo', b: '6 meses', r: 'Art. 16.9 TUE' },
    { f: 'Mandato del Parlamento Europeo', b: '5 años', r: 'Art. 14.3 TUE' },
    { f: 'Número máximo de eurodiputados', b: '750 más el Presidente; mínimo 6 y máximo 96 por Estado', r: 'Art. 14.2 TUE' },
    { f: 'Quién elige al Presidente de la Comisión', b: 'El Parlamento Europeo, a propuesta del Consejo Europeo', r: 'Art. 17.7 TUE' },
    { f: 'Institución con la iniciativa legislativa', b: 'La Comisión Europea', r: 'Art. 17.2 TUE' },
    { f: 'Sede del Tribunal de Justicia de la UE', b: 'Luxemburgo', r: 'TJUE' },
    { f: 'Reglamento europeo', b: 'Alcance general, obligatorio en todos sus elementos y directamente aplicable en cada Estado', r: 'Art. 288 TFUE' },
    { f: 'Directiva europea', b: 'Obliga en cuanto al resultado; el Estado elige forma y medios (transposición)', r: 'Art. 288 TFUE' },
  ],

  preguntas: [
    { q: '¿Cuál de las siguientes NO es una institución de la Unión Europea según el artículo 13 del TUE?', o: ['El Tribunal de Cuentas', 'El Banco Central Europeo', 'El Consejo de Europa', 'El Consejo Europeo'], c: 2, e: 'Art. 13 TUE: Parlamento Europeo, Consejo Europeo, Consejo, Comisión, TJUE, BCE y Tribunal de Cuentas. El Consejo de Europa es una organización internacional distinta, ajena a la UE.', r: 'Art. 13 TUE' },
    { q: 'El Tratado de Lisboa entró en vigor el:', o: ['1 de enero de 2007', '13 de diciembre de 2007', '1 de diciembre de 2009', '1 de enero de 2010'], c: 2, e: 'Firmado el 13 de diciembre de 2007, entró en vigor el 1 de diciembre de 2009.', r: 'Tratado de Lisboa' },
    { q: 'España ingresó en las Comunidades Europeas el:', o: ['1 de enero de 1986', '12 de junio de 1985', '1 de enero de 1992', '1 de noviembre de 1993'], c: 0, e: 'El Tratado de adhesión se firmó el 12 de junio de 1985 y la incorporación fue efectiva el 1 de enero de 1986.', r: 'Tratado de adhesión' },
    { q: 'El Consejo Europeo está compuesto por:', o: ['Los ministros de cada Estado miembro según la materia', 'Los Jefes de Estado o de Gobierno, su Presidente y el Presidente de la Comisión', 'Un comisario por Estado miembro', 'Los presidentes de los Parlamentos nacionales'], c: 1, e: 'Art. 15.2 TUE: los Jefes de Estado o de Gobierno de los Estados miembros, su Presidente y el Presidente de la Comisión. Participa en sus trabajos el Alto Representante.', r: 'Art. 15.2 TUE' },
    { q: 'Respecto a la función legislativa, el Consejo Europeo:', o: ['La ejerce junto al Parlamento', 'No ejerce función legislativa', 'Tiene la iniciativa legislativa exclusiva', 'Aprueba los reglamentos por unanimidad'], c: 1, e: 'Art. 15.1 TUE: el Consejo Europeo dará a la Unión los impulsos necesarios para su desarrollo y definirá sus orientaciones y prioridades políticas generales. No ejercerá función legislativa alguna.', r: 'Art. 15.1 TUE' },
    { q: 'El Presidente del Consejo Europeo es elegido para un mandato de:', o: ['6 meses', '2 años y medio, renovable una vez', '5 años, no renovable', '4 años, renovable'], c: 1, e: 'Art. 15.5 TUE: el Consejo Europeo elige a su Presidente por mayoría cualificada para un mandato de dos años y medio, que podrá renovarse una sola vez.', r: 'Art. 15.5 TUE' },
    { q: 'El Consejo de la Unión Europea está compuesto por:', o: ['Un representante de cada Estado miembro de rango ministerial', 'Los Jefes de Estado o de Gobierno', 'Los diputados elegidos en cada Estado', 'Un juez por cada Estado miembro'], c: 0, e: 'Art. 16.2 TUE: el Consejo estará compuesto por un representante de cada Estado miembro de rango ministerial, facultado para comprometer al Gobierno de su país.', r: 'Art. 16.2 TUE' },
    { q: 'La mayoría cualificada en el Consejo se define como un mínimo del:', o: ['50 % de los Estados que representen el 60 % de la población', '55 % de los Estados (al menos 15) que representen el 65 % de la población', '2/3 de los Estados', '65 % de los Estados que representen el 55 % de la población'], c: 1, e: 'Art. 16.4 TUE: un mínimo del 55 % de los miembros del Consejo que incluya al menos a quince de ellos y represente a Estados que reúnan como mínimo el 65 % de la población de la Unión.', r: 'Art. 16.4 TUE' },
    { q: 'La presidencia de las formaciones del Consejo (salvo Asuntos Exteriores) rota entre los Estados miembros cada:', o: ['3 meses', '6 meses', '1 año', '2 años y medio'], c: 1, e: 'Las presidencias del Consejo rotan cada seis meses. La formación de Asuntos Exteriores la preside el Alto Representante.', r: 'Art. 16.9 TUE' },
    { q: 'Los diputados del Parlamento Europeo son elegidos por un mandato de:', o: ['4 años', '5 años', '6 años', '2 años y medio'], c: 1, e: 'Art. 14.3 TUE: los diputados serán elegidos por sufragio universal directo, libre y secreto, para un mandato de cinco años.', r: 'Art. 14.3 TUE' },
    { q: 'Según el artículo 14.2 del TUE, el número de diputados del Parlamento Europeo no excederá de:', o: ['700 más el Presidente', '750 más el Presidente', '751 más el Presidente', '800'], c: 1, e: 'Art. 14.2 TUE: no excederán de setecientos cincuenta, más el Presidente. Representación decrecientemente proporcional, con un mínimo de 6 y un máximo de 96 por Estado.', r: 'Art. 14.2 TUE' },
    { q: 'El número máximo de escaños que puede tener un Estado en el Parlamento Europeo es:', o: ['72', '96', '100', '120'], c: 1, e: 'Art. 14.2 TUE: ningún Estado miembro recibirá más de 96 escaños, y ninguno menos de 6.', r: 'Art. 14.2 TUE' },
    { q: 'El Presidente de la Comisión Europea es:', o: ['Nombrado por el Consejo por unanimidad', 'Propuesto por el Consejo Europeo y elegido por el Parlamento Europeo', 'Elegido por sufragio universal directo', 'Designado por el Estado que ostenta la presidencia rotatoria'], c: 1, e: 'Art. 17.7 TUE: el Consejo Europeo, por mayoría cualificada y teniendo en cuenta las elecciones europeas, propone un candidato que el Parlamento Europeo elige por mayoría de los miembros que lo componen.', r: 'Art. 17.7 TUE' },
    { q: 'La institución que tiene, con carácter general, la iniciativa legislativa en la Unión es:', o: ['El Parlamento Europeo', 'El Consejo', 'La Comisión Europea', 'El Consejo Europeo'], c: 2, e: 'Art. 17.2 TUE: los actos legislativos de la Unión solo podrán adoptarse a propuesta de la Comisión, excepto cuando los Tratados dispongan otra cosa.', r: 'Art. 17.2 TUE' },
    { q: 'La moción de censura del Parlamento Europeo contra la Comisión exige:', o: ['Mayoría simple', 'Mayoría de 2/3 de los votos emitidos que represente la mayoría de los miembros del Parlamento', 'Unanimidad', 'Mayoría absoluta del Consejo'], c: 1, e: 'Art. 234 TFUE: si la moción se aprueba por mayoría de dos tercios de los votos emitidos que representen, a su vez, la mayoría de los diputados, los miembros de la Comisión deben dimitir colectivamente.', r: 'Art. 234 TFUE' },
    { q: 'El Tribunal de Justicia de la Unión Europea tiene su sede en:', o: ['Bruselas', 'Estrasburgo', 'Luxemburgo', 'La Haya'], c: 2, e: 'El TJUE tiene su sede en Luxemburgo. El Parlamento, en Estrasburgo; la Comisión, en Bruselas.', r: 'TJUE' },
    { q: 'El Tribunal de Justicia está compuesto por:', o: ['Un juez por Estado miembro', 'Dos jueces por Estado miembro', '15 jueces', '27 jueces y 27 abogados generales'], c: 0, e: 'Art. 19.2 TUE: el Tribunal de Justicia estará compuesto por un juez por Estado miembro y asistido por abogados generales. Su mandato es de seis años, renovable.', r: 'Art. 19.2 TUE' },
    { q: 'El acto jurídico de la UE que tiene alcance general, es obligatorio en todos sus elementos y directamente aplicable en cada Estado miembro es:', o: ['La directiva', 'El reglamento', 'La decisión', 'La recomendación'], c: 1, e: 'Art. 288 TFUE: el reglamento tendrá un alcance general. Será obligatorio en todos sus elementos y directamente aplicable en cada Estado miembro.', r: 'Art. 288 TFUE' },
    { q: 'La directiva obliga al Estado miembro destinatario:', o: ['En todos sus elementos', 'En cuanto al resultado que deba conseguirse, dejando la elección de la forma y los medios a las autoridades nacionales', 'Solo si la ratifica su Parlamento', 'De ninguna manera; es una recomendación'], c: 1, e: 'Art. 288 TFUE: la directiva obligará al Estado miembro destinatario en cuanto al resultado, dejando a las autoridades nacionales la elección de la forma y de los medios.', r: 'Art. 288 TFUE' },
    { q: '¿Qué actos de la Unión NO son vinculantes?', o: ['Los reglamentos', 'Las decisiones', 'Las recomendaciones y los dictámenes', 'Las directivas'], c: 2, e: 'Art. 288 TFUE: las recomendaciones y los dictámenes no serán vinculantes.', r: 'Art. 288 TFUE' },
  ],
};
