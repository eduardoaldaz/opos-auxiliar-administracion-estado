// Tema 5. El Gobierno y la Administración.
// Fuentes: CE (Título IV, arts. 97 a 107; Título V, arts. 108 a 116) y Ley 50/1997, de 27 de noviembre, del Gobierno.

export default {
  esquema: `
<h3>El Gobierno (art. 97 CE)</h3>
<ul>
  <li>Dirige la <b>política interior y exterior</b>, la <b>Administración civil y militar</b> y la <b>defensa del Estado</b>. Ejerce la <b>función ejecutiva</b> y la <b>potestad reglamentaria</b>.</li>
  <li><b>Composición (art. 98)</b>: Presidente, Vicepresidentes en su caso, Ministros y demás miembros que establezca la ley.</li>
  <li>Requisitos para ser miembro (art. 11 Ley 50/1997): ser <b>español</b>, <b>mayor de edad</b>, tener el derecho de sufragio activo y pasivo y no estar inhabilitado por sentencia firme.</li>
  <li>Órganos de colaboración: <b>Secretarios de Estado</b>, Comisión General de Secretarios de Estado y Subsecretarios, Secretariado del Gobierno y Gabinetes.</li>
  <li>Las <b>deliberaciones del Consejo de Ministros son secretas</b> (art. 5.3 Ley 50/1997).</li>
</ul>

<h3>Designación del Presidente (art. 99 CE)</h3>
<ul>
  <li>Tras consultar a los representantes de los grupos políticos, el Rey propone un candidato <b>a través del Presidente del Congreso</b>.</li>
  <li>1ª votación: <b>mayoría absoluta</b>. Si no la obtiene, nueva votación <b>48 horas</b> después: <b>mayoría simple</b>.</li>
  <li>Si pasados <b>2 meses</b> desde la primera votación ningún candidato obtiene la confianza, el Rey disuelve las Cámaras y convoca elecciones, con el refrendo del Presidente del Congreso.</li>
  <li>Los <b>demás miembros</b> del Gobierno los nombra y separa el Rey <b>a propuesta del Presidente</b> (art. 100).</li>
</ul>

<h3>Cese (art. 101 CE)</h3>
<ul>
  <li>Tras la celebración de <b>elecciones generales</b>, por <b>pérdida de la confianza parlamentaria</b> o por <b>dimisión o fallecimiento del Presidente</b>.</li>
  <li>El Gobierno cesante sigue <b>en funciones</b> hasta que toma posesión el nuevo. En funciones no puede aprobar el proyecto de Presupuestos ni presentar proyectos de ley; su Presidente no puede proponer la disolución, plantear la cuestión de confianza ni proponer un referéndum consultivo (art. 21 Ley 50/1997).</li>
</ul>

<h3>Responsabilidad</h3>
<ul>
  <li><b>Política</b>: el Gobierno responde <b>solidariamente</b> ante el <b>Congreso</b> (art. 108).</li>
  <li><b>Cuestión de confianza (art. 112)</b>: la plantea el Presidente, previa deliberación del Consejo de Ministros; se otorga por <b>mayoría simple</b>.</li>
  <li><b>Moción de censura (art. 113)</b>: la propone al menos <b>1/10 de los Diputados</b> e incluye un <b>candidato</b>; se aprueba por <b>mayoría absoluta</b>; no se vota hasta pasados <b>5 días</b>; en los <b>2 primeros</b> pueden presentarse mociones alternativas.</li>
  <li><b>Penal (art. 102)</b>: ante la <b>Sala de lo Penal del Tribunal Supremo</b>. Por traición o delitos contra la seguridad del Estado: iniciativa de <b>1/4 del Congreso</b> y aprobación por <b>mayoría absoluta</b>; no cabe el indulto.</li>
</ul>

<h3>Normas del Gobierno (art. 24 Ley 50/1997)</h3>
<ul>
  <li>Reales Decretos del Presidente del Gobierno, Reales Decretos acordados en Consejo de Ministros, Acuerdos del Consejo de Ministros, Órdenes Ministeriales…</li>
  <li>Jerarquía: los Reales Decretos están por encima de las Órdenes Ministeriales.</li>
</ul>

<h3>La Administración (arts. 103 a 107 CE)</h3>
<ul>
  <li><b>Art. 103.1</b>: sirve con objetividad los intereses generales según los principios de <b>eficacia, jerarquía, descentralización, desconcentración y coordinación</b>, con sometimiento pleno a la ley y al Derecho.</li>
  <li><b>Art. 103.3</b>: acceso a la función pública según los principios de <b>mérito y capacidad</b>.</li>
  <li><b>Art. 106</b>: los Tribunales controlan la potestad reglamentaria y la legalidad de la actuación administrativa. Los particulares tienen derecho a indemnización por lesiones causadas por el funcionamiento de los servicios públicos, salvo en caso de <b>fuerza mayor</b>.</li>
  <li><b>Art. 107</b>: el <b>Consejo de Estado</b> es el supremo órgano consultivo del Gobierno.</li>
</ul>
<p class="nota">Moción de censura: <b>1/10</b> para proponerla, <b>5 días</b> de espera, <b>2 días</b> para alternativas, <b>mayoría absoluta</b> para aprobarla. Cuestión de confianza: basta la <b>mayoría simple</b>.</p>
`,

  claves: [
    { f: 'Composición del Gobierno', b: 'Presidente, Vicepresidentes en su caso, Ministros y demás miembros que establezca la ley', r: 'Art. 98.1 CE' },
    { f: 'Mayoría en la primera votación de investidura', b: 'Mayoría absoluta del Congreso', r: 'Art. 99.3 CE' },
    { f: 'Segunda votación de investidura', b: '48 horas después, por mayoría simple', r: 'Art. 99.3 CE' },
    { f: 'Plazo tras el cual se disuelven las Cámaras si no hay investidura', b: '2 meses desde la primera votación', r: 'Art. 99.5 CE' },
    { f: 'Causas de cese del Gobierno', b: 'Elecciones generales, pérdida de la confianza parlamentaria, dimisión o fallecimiento del Presidente', r: 'Art. 101.1 CE' },
    { f: 'Quién propone la moción de censura', b: 'Al menos la décima parte de los Diputados, con un candidato a Presidente', r: 'Art. 113.2 CE' },
    { f: 'Mayoría para aprobar la moción de censura', b: 'Mayoría absoluta del Congreso', r: 'Art. 113.1 CE' },
    { f: 'Mayoría para otorgar la confianza (art. 112)', b: 'Mayoría simple de los Diputados', r: 'Art. 112 CE' },
    { f: 'Tribunal competente para la responsabilidad penal del Gobierno', b: 'Sala de lo Penal del Tribunal Supremo', r: 'Art. 102.1 CE' },
    { f: 'Principios de la Administración (art. 103.1)', b: 'Eficacia, jerarquía, descentralización, desconcentración y coordinación', r: 'Art. 103.1 CE' },
    { f: 'Supremo órgano consultivo del Gobierno', b: 'El Consejo de Estado', r: 'Art. 107 CE' },
    { f: 'Ley del Gobierno', b: 'Ley 50/1997, de 27 de noviembre', r: 'Ley 50/1997' },
    { f: 'Requisitos para ser miembro del Gobierno', b: 'Español, mayor de edad, con sufragio activo y pasivo, no inhabilitado por sentencia firme', r: 'Art. 11 Ley 50/1997' },
  ],

  preguntas: [
    { q: 'Según el artículo 97 de la Constitución, el Gobierno ejerce:', o: ['La función ejecutiva y la potestad reglamentaria', 'La potestad legislativa', 'La función jurisdiccional', 'La potestad reglamentaria exclusivamente'], c: 0, e: 'Art. 97: el Gobierno dirige la política interior y exterior, la Administración civil y militar y la defensa del Estado, y ejerce la función ejecutiva y la potestad reglamentaria de acuerdo con la Constitución y las leyes.', r: 'Art. 97 CE' },
    { q: 'El candidato a la Presidencia del Gobierno es propuesto por el Rey:', o: ['A través del Presidente del Senado', 'A través del Presidente del Congreso', 'A propuesta del partido más votado', 'Previa votación del Consejo de Estado'], c: 1, e: 'Art. 99.1: tras consultar a los representantes de los grupos políticos con representación parlamentaria, el Rey propone un candidato a través del Presidente del Congreso.', r: 'Art. 99.1 CE' },
    { q: 'Si en la primera votación de investidura el candidato no obtiene la mayoría absoluta:', o: ['Se disuelven las Cortes inmediatamente', 'Se vota de nuevo 48 horas después y basta la mayoría simple', 'Se vota de nuevo 24 horas después con mayoría de 3/5', 'El Rey propone automáticamente otro candidato'], c: 1, e: 'Art. 99.3: se someterá la misma propuesta a nueva votación cuarenta y ocho horas después de la anterior, y la confianza se entenderá otorgada si obtuviere la mayoría simple.', r: 'Art. 99.3 CE' },
    { q: 'Si transcurrido el plazo de dos meses desde la primera votación de investidura ningún candidato obtiene la confianza:', o: ['Gobierna en funciones el anterior hasta que haya acuerdo', 'El Rey disuelve ambas Cámaras y convoca nuevas elecciones', 'El Senado elige al Presidente', 'Se celebra un referéndum'], c: 1, e: 'Art. 99.5: el Rey disolverá ambas Cámaras y convocará nuevas elecciones con el refrendo del Presidente del Congreso.', r: 'Art. 99.5 CE' },
    { q: 'Los miembros del Gobierno distintos del Presidente son nombrados y separados:', o: ['Por el Congreso', 'Por el Rey, a propuesta de su Presidente', 'Por el Presidente del Gobierno directamente', 'Por el Rey, a propuesta del Congreso'], c: 1, e: 'Art. 100: los demás miembros del Gobierno serán nombrados y separados por el Rey, a propuesta de su Presidente.', r: 'Art. 100 CE' },
    { q: '¿Cuál de las siguientes NO es causa de cese del Gobierno según el artículo 101?', o: ['La celebración de elecciones generales', 'La pérdida de la confianza parlamentaria', 'La dimisión de un Vicepresidente', 'El fallecimiento de su Presidente'], c: 2, e: 'Art. 101.1: el Gobierno cesa tras la celebración de elecciones generales, en los casos de pérdida de la confianza parlamentaria o por dimisión o fallecimiento de su Presidente.', r: 'Art. 101.1 CE' },
    { q: 'La responsabilidad criminal del Presidente y los demás miembros del Gobierno será exigible ante:', o: ['La Audiencia Nacional', 'La Sala de lo Penal del Tribunal Supremo', 'El Tribunal Constitucional', 'El Congreso de los Diputados'], c: 1, e: 'Art. 102.1: será exigible, en su caso, ante la Sala de lo Penal del Tribunal Supremo.', r: 'Art. 102.1 CE' },
    { q: 'La acusación por traición o delito contra la seguridad del Estado contra miembros del Gobierno exige:', o: ['Iniciativa de la décima parte del Congreso y mayoría simple', 'Iniciativa de la cuarta parte del Congreso y aprobación por mayoría absoluta', 'Iniciativa del Fiscal General del Estado', 'Iniciativa de 50 Senadores y mayoría de 3/5'], c: 1, e: 'Art. 102.2: solo podrá ser planteada por iniciativa de la cuarta parte de los miembros del Congreso y con la aprobación de la mayoría absoluta del mismo. No se aplica la prerrogativa real de gracia (102.3).', r: 'Art. 102.2 CE' },
    { q: 'El Gobierno responde solidariamente en su gestión política ante:', o: ['Las Cortes Generales en sesión conjunta', 'El Senado', 'El Congreso de los Diputados', 'El Rey'], c: 2, e: 'Art. 108: el Gobierno responde solidariamente en su gestión política ante el Congreso de los Diputados.', r: 'Art. 108 CE' },
    { q: 'La cuestión de confianza se entiende otorgada cuando vote a favor:', o: ['La mayoría absoluta de los Diputados', 'La mayoría simple de los Diputados', 'Los tres quintos de los Diputados', 'La mayoría de ambas Cámaras'], c: 1, e: 'Art. 112: la confianza se entenderá otorgada cuando vote a favor de la misma la mayoría simple de los Diputados.', r: 'Art. 112 CE' },
    { q: 'La moción de censura deberá ser propuesta al menos por:', o: ['50 Diputados', 'La décima parte de los Diputados', 'La cuarta parte de los Diputados', 'Un grupo parlamentario'], c: 1, e: 'Art. 113.2: deberá ser propuesta al menos por la décima parte de los Diputados y habrá de incluir un candidato a la Presidencia del Gobierno.', r: 'Art. 113.2 CE' },
    { q: 'La moción de censura no podrá ser votada hasta que transcurran desde su presentación:', o: ['48 horas', '3 días', '5 días', '10 días'], c: 2, e: 'Art. 113.3: no podrá ser votada hasta que transcurran cinco días desde su presentación. En los dos primeros días de dicho plazo podrán presentarse mociones alternativas.', r: 'Art. 113.3 CE' },
    { q: 'La moción de censura se aprueba por:', o: ['Mayoría simple del Congreso', 'Mayoría absoluta del Congreso', 'Mayoría de 3/5 del Congreso', 'Mayoría absoluta de ambas Cámaras'], c: 1, e: 'Art. 113.1: el Congreso puede exigir la responsabilidad política del Gobierno mediante la adopción por mayoría absoluta de la moción de censura.', r: 'Art. 113.1 CE' },
    { q: 'Según el artículo 103.1, la Administración actúa de acuerdo con los principios de:', o: ['Eficacia, jerarquía, descentralización, desconcentración y coordinación', 'Legalidad, publicidad, eficiencia y transparencia', 'Jerarquía, autonomía, competencia y solidaridad', 'Eficacia, economía, celeridad y legalidad'], c: 0, e: 'Art. 103.1: la Administración Pública sirve con objetividad los intereses generales y actúa de acuerdo con los principios de eficacia, jerarquía, descentralización, desconcentración y coordinación, con sometimiento pleno a la ley y al Derecho.', r: 'Art. 103.1 CE' },
    { q: 'Según el artículo 106.2, los particulares no tendrán derecho a indemnización por las lesiones causadas por el funcionamiento de los servicios públicos en caso de:', o: ['Caso fortuito', 'Fuerza mayor', 'Culpa leve de la Administración', 'Funcionamiento normal del servicio'], c: 1, e: 'Art. 106.2: tendrán derecho a ser indemnizados por toda lesión que sufran en sus bienes y derechos, salvo en los casos de fuerza mayor, siempre que sea consecuencia del funcionamiento de los servicios públicos.', r: 'Art. 106.2 CE' },
    { q: 'El supremo órgano consultivo del Gobierno es:', o: ['El Consejo de Ministros', 'El Consejo de Estado', 'El Consejo Económico y Social', 'La Comisión General de Secretarios de Estado y Subsecretarios'], c: 1, e: 'Art. 107: el Consejo de Estado es el supremo órgano consultivo del Gobierno. Su composición y competencia las regula una ley orgánica.', r: 'Art. 107 CE' },
    { q: 'El Gobierno en funciones NO puede:', o: ['Despachar los asuntos públicos ordinarios', 'Aprobar el Proyecto de Ley de Presupuestos Generales del Estado', 'Adoptar medidas urgentes por razones de interés general', 'Reunirse en Consejo de Ministros'], c: 1, e: 'Art. 21.5 Ley 50/1997: el Gobierno en funciones no podrá aprobar el Proyecto de Ley de Presupuestos Generales del Estado ni presentar proyectos de ley al Congreso o al Senado.', r: 'Art. 21.5 Ley 50/1997' },
    { q: 'El Presidente del Gobierno en funciones NO puede:', o: ['Presidir el Consejo de Ministros', 'Plantear la cuestión de confianza', 'Firmar Reales Decretos', 'Representar al Gobierno'], c: 1, e: 'Art. 21.4 Ley 50/1997: no podrá proponer al Rey la disolución de las Cámaras, plantear la cuestión de confianza ni proponer al Rey la convocatoria de un referéndum consultivo.', r: 'Art. 21.4 Ley 50/1997' },
    { q: 'Según la Ley 50/1997, las deliberaciones del Consejo de Ministros:', o: ['Son públicas', 'Son secretas', 'Se publican en el BOE', 'Se comunican al Congreso'], c: 1, e: 'Art. 5.3 Ley 50/1997: las deliberaciones del Consejo de Ministros serán secretas.', r: 'Art. 5.3 Ley 50/1997' },
    { q: '¿Cuál de estos requisitos NO exige la Ley 50/1997 para ser miembro del Gobierno?', o: ['Ser español', 'Ser mayor de edad', 'Ser Diputado o Senador', 'No estar inhabilitado para ejercer empleo o cargo público por sentencia judicial firme'], c: 2, e: 'Art. 11 Ley 50/1997: ser español, mayor de edad, disfrutar de los derechos de sufragio activo y pasivo y no estar inhabilitado. No se exige ser parlamentario.', r: 'Art. 11 Ley 50/1997' },
  ],
};
