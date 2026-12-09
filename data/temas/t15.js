// Tema 15. El presupuesto del Estado en España. Contenido, elaboración y estructura. Fases del ciclo presupuestario.
// Fuentes: CE (arts. 134 a 136), Ley 47/2003, de 26 de noviembre, General Presupuestaria (LGP), y LO 2/2012,
// de Estabilidad Presupuestaria y Sostenibilidad Financiera.

export default {
  esquema: `
<h3>La Constitución (art. 134)</h3>
<ul>
  <li>El <b>Gobierno elabora</b> los Presupuestos Generales del Estado y las <b>Cortes</b> los examinan, enmiendan y aprueban.</li>
  <li>Tienen carácter <b>anual</b> e incluyen la <b>totalidad de los gastos e ingresos</b> del sector público estatal y el importe de los beneficios fiscales.</li>
  <li>El Gobierno los presenta ante el <b>Congreso</b> al menos <b>3 meses antes</b> de que expiren los del año anterior. La LGP concreta: antes del <b>1 de octubre</b> (art. 37).</li>
  <li>Si no se aprueban antes del primer día del ejercicio, se <b>prorrogan automáticamente</b> los del año anterior.</li>
  <li>Las enmiendas que aumenten créditos o disminuyan ingresos requieren la <b>conformidad del Gobierno</b>.</li>
  <li>La Ley de Presupuestos <b>no puede crear tributos</b>; puede modificarlos si una ley tributaria sustantiva lo prevé.</li>
  <li><b>Art. 135</b> (reforma de 2011): estabilidad presupuestaria; el pago de la deuda pública tiene <b>prioridad absoluta</b>.</li>
</ul>

<h3>Principios presupuestarios</h3>
<ul>
  <li><b>Anualidad</b>: el ejercicio coincide con el <b>año natural</b> (art. 34 LGP).</li>
  <li><b>Universalidad</b>: todos los ingresos y gastos. <b>Unidad</b>: un solo documento.</li>
  <li><b>Especialidad</b>: <b>cualitativa</b> (créditos para la finalidad concreta), <b>cuantitativa</b> (créditos limitativos: no se puede gastar más) y <b>temporal</b>.</li>
  <li><b>Estabilidad presupuestaria</b> y <b>sostenibilidad financiera</b> (LO 2/2012), plurianualidad, transparencia, eficiencia.</li>
</ul>

<h3>Estructura (arts. 39 y 40 LGP)</h3>
<ul>
  <li><b>Orgánica</b>: quién gasta (secciones: Ministerios y otros órganos).</li>
  <li><b>Por programas</b>: para qué se gasta (políticas de gasto).</li>
  <li><b>Económica</b>: en qué se gasta. Capítulos de gasto:
    <ul>
      <li><b>1</b> Gastos de personal · <b>2</b> Gastos corrientes en bienes y servicios · <b>3</b> Gastos financieros · <b>4</b> Transferencias corrientes · <b>5</b> Fondo de contingencia</li>
      <li><b>6</b> Inversiones reales · <b>7</b> Transferencias de capital · <b>8</b> Activos financieros · <b>9</b> Pasivos financieros</li>
    </ul>
  </li>
  <li><b>Fondo de contingencia</b>: <b>2 %</b> del total de gastos para operaciones no financieras (sin contar lo que financia a CCAA y entidades locales), para necesidades inaplazables y no discrecionales (art. 50 LGP; la LO 2/2012, art. 31, obliga a todas las Administraciones a tener uno).</li>
</ul>

<h3>Ciclo presupuestario</h3>
<ul>
  <li><b>1. Elaboración</b>: el Gobierno fija el <b>límite de gasto no financiero</b> («techo de gasto»); el Ministerio de Hacienda coordina; el Consejo de Ministros aprueba el proyecto.</li>
  <li><b>2. Aprobación</b>: tramitación en las Cortes (enmiendas a la totalidad, ponencia, comisión, pleno, Senado).</li>
  <li><b>3. Ejecución</b>: fases del gasto (art. 73 LGP):
    <ul>
      <li><b>A</b> - <b>Aprobación</b> del gasto.</li>
      <li><b>D</b> - <b>Compromiso</b> (disposición) del gasto.</li>
      <li><b>O</b> - <b>Reconocimiento de la obligación</b>.</li>
      <li><b>P</b> - <b>Propuesta de pago</b>, seguida de la ordenación del pago y el pago material.</li>
    </ul>
  </li>
  <li><b>4. Control</b>:
    <ul>
      <li><b>Interno</b>: la <b>Intervención General de la Administración del Estado (IGAE)</b>, mediante la función interventora, el control financiero permanente y la auditoría pública.</li>
      <li><b>Externo</b>: el <b>Tribunal de Cuentas</b>, supremo órgano fiscalizador, que depende directamente de las <b>Cortes Generales</b> (art. 136 CE). También el control político del Parlamento.</li>
    </ul>
  </li>
</ul>

<h3>Modificaciones de crédito (LGP)</h3>
<ul>
  <li><b>Créditos extraordinarios</b> (no hay crédito) y <b>suplementos de crédito</b> (el crédito es insuficiente) · ampliaciones · transferencias · generaciones · incorporaciones.</li>
</ul>
<p class="nota">Fases del gasto: <b>A-D-O-P</b> = Aprobación, Disposición (compromiso), Obligación (reconocimiento), Pago (propuesta).</p>
`,

  claves: [
    { f: 'Quién elabora y quién aprueba los Presupuestos', b: 'Los elabora el Gobierno; los examinan, enmiendan y aprueban las Cortes Generales', r: 'Art. 134.1 CE' },
    { f: 'Plazo constitucional para presentar los Presupuestos', b: 'Al menos 3 meses antes de que expiren los del año anterior (LGP: antes del 1 de octubre)', r: 'Art. 134.3 CE' },
    { f: 'Qué pasa si los Presupuestos no se aprueban a tiempo', b: 'Se prorrogan automáticamente los del ejercicio anterior', r: 'Art. 134.4 CE' },
    { f: '¿Puede la Ley de Presupuestos crear tributos?', b: 'No; solo modificarlos si una ley tributaria sustantiva lo prevé', r: 'Art. 134.7 CE' },
    { f: 'Ley General Presupuestaria', b: 'Ley 47/2003, de 26 de noviembre', r: 'LGP' },
    { f: 'Duración del ejercicio presupuestario', b: 'El año natural', r: 'Art. 34 LGP' },
    { f: 'Clasificaciones de los gastos', b: 'Orgánica, por programas y económica', r: 'Art. 40 LGP' },
    { f: 'Capítulo 1 del presupuesto de gastos', b: 'Gastos de personal', r: 'Clasificación económica' },
    { f: 'Capítulo 6 del presupuesto de gastos', b: 'Inversiones reales', r: 'Clasificación económica' },
    { f: 'Dotación del Fondo de contingencia del Estado', b: '2 % del total de gastos para operaciones no financieras', r: 'Art. 50 LGP' },
    { f: 'Fases del procedimiento de gasto', b: 'Aprobación del gasto, compromiso, reconocimiento de la obligación, ordenación del pago y pago material', r: 'Art. 73 LGP' },
    { f: 'Órgano de control interno del gasto', b: 'La Intervención General de la Administración del Estado (IGAE)', r: 'LGP' },
    { f: 'Órgano de control externo', b: 'El Tribunal de Cuentas, dependiente de las Cortes Generales', r: 'Art. 136 CE' },
  ],

  preguntas: [
    { q: 'Según el artículo 134 de la Constitución, la elaboración de los Presupuestos Generales del Estado corresponde a:', o: ['Las Cortes Generales', 'El Gobierno', 'El Ministerio de Hacienda en exclusiva', 'El Tribunal de Cuentas'], c: 1, e: 'Art. 134.1: corresponde al Gobierno la elaboración de los Presupuestos Generales del Estado y a las Cortes Generales su examen, enmienda y aprobación.', r: 'Art. 134.1 CE' },
    { q: 'El Gobierno debe presentar los Presupuestos ante el Congreso al menos:', o: ['1 mes antes de la expiración de los del año anterior', '3 meses antes de la expiración de los del año anterior', '6 meses antes', 'Antes del 31 de diciembre'], c: 1, e: 'Art. 134.3: el Gobierno deberá presentar ante el Congreso los Presupuestos Generales del Estado al menos tres meses antes de la expiración de los del año anterior.', r: 'Art. 134.3 CE' },
    { q: 'Si la Ley de Presupuestos no se aprueba antes del primer día del ejercicio económico correspondiente:', o: ['El Gobierno gobierna sin presupuesto', 'Se consideran automáticamente prorrogados los Presupuestos del ejercicio anterior', 'Se convocan elecciones', 'Los aprueba el Gobierno por decreto-ley'], c: 1, e: 'Art. 134.4: se considerarán automáticamente prorrogados los Presupuestos del ejercicio anterior hasta la aprobación de los nuevos.', r: 'Art. 134.4 CE' },
    { q: 'Según el artículo 134.7 de la Constitución, la Ley de Presupuestos:', o: ['Puede crear tributos', 'No puede crear tributos', 'Puede crear tributos solo con mayoría absoluta', 'Puede crear tributos si son temporales'], c: 1, e: 'Art. 134.7: la Ley de Presupuestos no puede crear tributos. Podrá modificarlos cuando una ley tributaria sustantiva así lo prevea.', r: 'Art. 134.7 CE' },
    { q: 'Toda proposición o enmienda que suponga aumento de los créditos o disminución de los ingresos presupuestarios requerirá:', o: ['La conformidad del Gobierno para su tramitación', 'La mayoría absoluta del Congreso', 'El informe del Tribunal de Cuentas', 'La aprobación del Senado'], c: 0, e: 'Art. 134.6: toda proposición o enmienda que suponga aumento de los créditos o disminución de los ingresos presupuestarios requerirá la conformidad del Gobierno para su tramitación.', r: 'Art. 134.6 CE' },
    { q: 'La Ley General Presupuestaria vigente es la:', o: ['Ley 47/2003, de 26 de noviembre', 'Ley 40/2015, de 1 de octubre', 'Ley 58/2003, de 17 de diciembre', 'LO 2/2012, de 27 de abril'], c: 0, e: 'Ley 47/2003, de 26 de noviembre, General Presupuestaria. La Ley 58/2003 es la General Tributaria; la LO 2/2012, la de Estabilidad Presupuestaria.', r: 'LGP' },
    { q: 'Según la LGP, el ejercicio presupuestario:', o: ['Va del 1 de julio al 30 de junio', 'Coincide con el año natural', 'Dura lo que la legislatura', 'Lo fija cada año la Ley de Presupuestos'], c: 1, e: 'Art. 34 LGP: el ejercicio presupuestario coincidirá con el año natural.', r: 'Art. 34 LGP' },
    { q: 'La clasificación que agrupa los créditos según la naturaleza económica del gasto (personal, inversiones…) es la:', o: ['Orgánica', 'Por programas', 'Económica', 'Territorial'], c: 2, e: 'La clasificación orgánica responde a «quién gasta»; la de programas, a «para qué»; la económica, a «en qué» (capítulos 1 a 9).', r: 'Art. 40 LGP' },
    { q: 'En la clasificación económica del gasto, el capítulo 1 corresponde a:', o: ['Gastos de personal', 'Gastos corrientes en bienes y servicios', 'Gastos financieros', 'Inversiones reales'], c: 0, e: 'Capítulo 1: gastos de personal; 2: gastos corrientes en bienes y servicios; 3: gastos financieros; 4: transferencias corrientes; 5: fondo de contingencia; 6: inversiones reales; 7: transferencias de capital; 8: activos financieros; 9: pasivos financieros.', r: 'Clasificación económica' },
    { q: 'En la clasificación económica del gasto, las inversiones reales corresponden al capítulo:', o: ['4', '6', '7', '8'], c: 1, e: 'Capítulo 6: inversiones reales. El capítulo 7 son las transferencias de capital.', r: 'Clasificación económica' },
    { q: 'El capítulo 5 del presupuesto de gastos del Estado corresponde a:', o: ['Transferencias corrientes', 'Fondo de contingencia', 'Activos financieros', 'Pasivos financieros'], c: 1, e: 'El capítulo 5 recoge el Fondo de contingencia, destinado a atender necesidades imprevistas y no discrecionales.', r: 'Art. 50 LGP' },
    { q: 'El Fondo de contingencia del Estado tiene una dotación del:', o: ['1 % del total de gastos para operaciones no financieras', '2 % del total de gastos para operaciones no financieras', '3 % del total del presupuesto', '5 % de los ingresos'], c: 1, e: 'Art. 50.1 LGP: el presupuesto del Estado incluirá una sección «Fondo de Contingencia de ejecución presupuestaria» por importe del dos por ciento del total de gastos para operaciones no financieras, excluidos los destinados a financiar a CCAA y entidades locales.', r: 'Art. 50 LGP' },
    { q: 'La primera fase del procedimiento de gestión del gasto es:', o: ['El compromiso del gasto', 'La aprobación del gasto', 'El reconocimiento de la obligación', 'La propuesta de pago'], c: 1, e: 'Art. 73 LGP: aprobación del gasto (A), compromiso del gasto (D), reconocimiento de la obligación (O) y propuesta de pago (P).', r: 'Art. 73 LGP' },
    { q: 'La fase del gasto en la que se acuerda, tras los trámites oportunos, la realización de gastos previamente aprobados por un importe determinado, vinculando a la Administración con un tercero, es:', o: ['La aprobación', 'El compromiso o disposición', 'El reconocimiento de la obligación', 'El pago material'], c: 1, e: 'Art. 73 LGP: el compromiso de gasto es el acto por el que se acuerda la realización de gastos previamente aprobados por un importe determinado o determinable, que vincula a la Hacienda Pública frente a un tercero.', r: 'Art. 73 LGP' },
    { q: 'El control interno de la gestión económico-financiera del sector público estatal corresponde a:', o: ['El Tribunal de Cuentas', 'La Intervención General de la Administración del Estado', 'El Tribunal Supremo', 'La Autoridad Independiente de Responsabilidad Fiscal'], c: 1, e: 'La IGAE ejerce el control interno mediante la función interventora, el control financiero permanente y la auditoría pública.', r: 'Art. 140 LGP' },
    { q: 'El supremo órgano fiscalizador de las cuentas y de la gestión económica del Estado es:', o: ['La Intervención General', 'El Tribunal de Cuentas', 'El Ministerio de Hacienda', 'El Banco de España'], c: 1, e: 'Art. 136.1 CE: el Tribunal de Cuentas es el supremo órgano fiscalizador de las cuentas y de la gestión económica del Estado, así como del sector público. Dependerá directamente de las Cortes Generales.', r: 'Art. 136.1 CE' },
    { q: 'El Tribunal de Cuentas depende directamente de:', o: ['El Gobierno', 'El Ministerio de Hacienda', 'Las Cortes Generales', 'El Consejo General del Poder Judicial'], c: 2, e: 'Art. 136.1 CE: dependerá directamente de las Cortes Generales y ejercerá sus funciones por delegación de ellas.', r: 'Art. 136.1 CE' },
    { q: 'La modificación presupuestaria que procede cuando hay que realizar un gasto para el que NO existe crédito en el presupuesto es:', o: ['El suplemento de crédito', 'El crédito extraordinario', 'La transferencia de crédito', 'La generación de crédito'], c: 1, e: 'Art. 55 LGP: crédito extraordinario cuando no existe crédito; suplemento de crédito cuando el existente es insuficiente y no puede ampliarse.', r: 'Art. 55 LGP' },
  ],
};
