// Tema 15. Ley Foral 2/1995, de 10 de marzo, de Haciendas Locales de Navarra (LFHL), excepto el título III
// (presupuesto y gasto público). Versión vigente a 19/11/2026 (BOE-A-1995-16401).

export default {
  esquema: `
<h3>Principios (título preliminar)</h3>
<ul>
  <li><b>Hacienda local</b>: conjunto de derechos y obligaciones de contenido económico de la entidad local y de sus organismos autónomos (art. 1).</li>
  <li>Persigue la <b>autonomía</b> y la <b>suficiencia financiera</b> (art. 2). Principios de gestión: <b>legalidad, eficacia y racionalidad</b>, en coordinación con la Hacienda de Navarra (art. 3).</li>
</ul>

<h3>Recursos de las entidades locales (art. 5)</h3>
<table class="tabla">
  <tr><th>Tipo</th><th>Cuáles</th></tr>
  <tr><td>No tributarios</td><td>Ingresos de propios o de derecho privado, aprovechamientos comunales, <b>precios públicos</b>, cuotas de urbanización, multas, otras prestaciones (auzolan, transporte) y demás ingresos de derecho público</td></tr>
  <tr><td>Tributos</td><td><b>Tasas</b>, <b>contribuciones especiales</b> e <b>impuestos</b></td></tr>
  <tr><td>Otros</td><td>Participación en tributos del Estado y de Navarra, subvenciones y operaciones de crédito</td></tr>
</table>
<p>Para cobrar sus ingresos de derecho público, las entidades locales tienen las mismas prerrogativas que la Hacienda Pública de Navarra.</p>

<h3>Disposiciones comunes</h3>
<ul>
  <li><b>Ordenanzas fiscales (arts. 12-13)</b>: hay que acordar la imposición de cada tributo y aprobar su ordenanza a la vez. <b>No hace falta ordenanza</b> para: multas, Contribución Territorial, IAE, impuesto de vehículos, ICIO y plusvalía (en esos se aplica directamente la ley foral). Contenido mínimo: hecho imponible, sujeto pasivo, exenciones, base, tipo o cuota, periodo impositivo y devengo, régimen de declaración e ingreso y fechas de aprobación y de aplicación.</li>
  <li><b>Extinción de créditos (art. 16)</b>: pago, <b>prescripción</b>, insolvencia probada y compensación.</li>
  <li><b>Prescripción: 4 años</b> (art. 17), para liquidar, para exigir el pago, para cobrar ingresos no tributarios y para sancionar. Se aplica <b>de oficio</b>.</li>
  <li>Las liquidaciones gozan de <b>presunción de legalidad</b> (art. 11).</li>
  <li><b>Recursos</b> contra los actos de gestión, inspección y recaudación: los de la Ley Foral 6/1990 (reposición, alzada ante el Tribunal Administrativo de Navarra o contencioso).</li>
  <li><b>Beneficios fiscales</b>: solo los previstos en esta u otra ley foral (art. 57).</li>
  <li><b>Pago (art. 88)</b>: deudas notificadas, en <b>30 días hábiles</b> desde la notificación; recibos periódicos, en 30 días hábiles desde el primer día del trimestre natural. Recaudación en periodo <b>voluntario</b> y <b>ejecutivo</b> (vía de apremio). Aplazamiento y fraccionamiento: discrecionales, a petición, con interés de demora.</li>
</ul>

<h3>Precios públicos (arts. 28-35)</h3>
<ul>
  <li>Contraprestaciones por servicios o actividades de competencia local que <b>no</b> reúnen las condiciones de las tasas (es decir, de solicitud voluntaria y prestados también por el sector privado).</li>
  <li>Deben cubrir <b>como mínimo el coste</b> del servicio, salvo razones sociales, benéficas, culturales o de interés público.</li>
  <li>Los fija el <b>Pleno</b> (delegable en la Junta de Gobierno Local).</li>
</ul>

<h3>Tasas (arts. 100-108)</h3>
<ul>
  <li><b>Hecho imponible</b>: la <b>utilización privativa o el aprovechamiento especial del dominio público</b>, o un <b>servicio o actividad en régimen de derecho público</b> que afecte de modo particular al sujeto pasivo y que sea de solicitud obligatoria o no lo preste el sector privado.</li>
  <li><b>No pueden cobrarse tasas ni precios públicos</b> por: agua en fuentes públicas, alumbrado público, vigilancia pública, protección civil, limpieza de la vía pública y enseñanza obligatoria.</li>
</ul>

<h3>Contribuciones especiales (arts. 109-120)</h3>
<ul>
  <li>Hecho imponible: obtener un <b>beneficio o un aumento de valor de los bienes</b> por obras públicas o por el establecimiento o ampliación de servicios públicos locales.</li>
  <li>Base imponible: como máximo el <b>90 %</b> del coste que soporta la entidad.</li>
  <li>Los propietarios afectados pueden constituir una <b>asociación administrativa de contribuyentes</b>.</li>
</ul>

<h3>Impuestos municipales (título II)</h3>
<table class="tabla">
  <tr><th>Impuesto</th><th>Qué grava</th><th>Dato clave</th></tr>
  <tr><td><b>Contribución Territorial</b></td><td>El valor de los bienes inmuebles (directo, real)</td><td>Tipo entre el <b>0,25 y el 0,50 %</b>, único en el municipio; devengo el 1 de enero; base = valor catastral</td></tr>
  <tr><td><b>IAE o Licencia Fiscal</b></td><td>El mero ejercicio de actividades empresariales, profesionales o artísticas (directo, real)</td><td>No son actividades empresariales las agrícolas ni las ganaderas dependientes</td></tr>
  <tr><td><b>Vehículos de tracción mecánica</b></td><td>La titularidad de vehículos aptos para circular (directo)</td><td>Periodo impositivo: el año natural</td></tr>
  <tr><td><b>ICIO</b></td><td>Construcciones, instalaciones y obras que exijan licencia, declaración responsable o comunicación previa (<b>indirecto</b>)</td><td>Tipo entre el <b>2 y el 5 %</b>, lo fija el Pleno; base = coste de ejecución material (sin IVA, tasas ni honorarios); devenga al <b>iniciar la obra</b>, aunque no haya licencia</td></tr>
  <tr><td><b>Plusvalía</b> (incremento de valor de terrenos urbanos)</td><td>El incremento de valor puesto de manifiesto al transmitir terrenos urbanos (directo)</td><td>Tipo entre el <b>8 y el 25 %</b></td></tr>
  <tr><td><b>Viviendas deshabitadas</b></td><td>La titularidad de viviendas inscritas en el Registro de Viviendas Deshabitadas</td><td>0,25-0,50 % el 1.er año; 0,50-1 % el 2.º; 1,5 % desde el 3.º</td></tr>
  <tr><td><b>Gastos suntuarios</b> (potestativo)</td><td>Apuestas cruzadas y cotos privados de caza y pesca</td><td>Máximos: 15 % y 30 %</td></tr>
</table>
<ul>
  <li><b>Obligatorios</b> en todos los ayuntamientos: Contribución Territorial, IAE, vehículos, ICIO, plusvalía y viviendas deshabitadas. <b>Potestativo</b>: gastos suntuarios (art. 132).</li>
  <li>ICIO: al conceder la licencia o presentar la declaración responsable se practica una <b>liquidación provisional</b> sobre el presupuesto; al terminar la obra, la <b>definitiva</b> sobre el coste real.</li>
</ul>
`,
  claves: [
    { f: 'Clases de tributos locales', b: 'Tasas, contribuciones especiales e impuestos', r: 'Art. 5 LFHL' },
    { f: 'Tributos que se exigen sin ordenanza fiscal', b: 'Multas, Contribución Territorial, IAE, vehículos, ICIO y plusvalía', r: 'Art. 12.1 LFHL' },
    { f: 'Plazo de prescripción de los derechos de la Hacienda local', b: '4 años; se aplica de oficio', r: 'Arts. 17 y 19 LFHL' },
    { f: 'Formas de extinción de los créditos de las entidades locales', b: 'Pago, prescripción, insolvencia probada y compensación', r: 'Art. 16 LFHL' },
    { f: 'Plazo de pago de las deudas tributarias notificadas', b: '30 días hábiles desde la notificación', r: 'Art. 88 LFHL' },
    { f: 'Servicios por los que no se pueden cobrar tasas ni precios públicos', b: 'Agua en fuentes públicas, alumbrado público, vigilancia pública, protección civil, limpieza viaria y enseñanza obligatoria', r: 'Arts. 30 y 101 LFHL' },
    { f: 'Cuantía mínima de los precios públicos', b: 'El coste del servicio, salvo razones sociales, benéficas, culturales o de interés público', r: 'Art. 32 LFHL' },
    { f: 'Quién fija los precios públicos', b: 'El Pleno (delegable en la Junta de Gobierno Local)', r: 'Art. 35 LFHL' },
    { f: 'Base máxima de las contribuciones especiales', b: '90 % del coste soportado por la entidad', r: 'Art. 112 LFHL' },
    { f: 'Tipo de la Contribución Territorial', b: 'Entre el 0,25 y el 0,50 %, único para todo el término', r: 'Art. 139 LFHL' },
    { f: 'Tipo del ICIO', b: 'Entre el 2 y el 5 %, lo fija el Pleno', r: 'Art. 170.3 LFHL' },
    { f: 'Devengo del ICIO', b: 'Al iniciarse la obra, aunque no se haya obtenido la licencia', r: 'Art. 170.4 LFHL' },
    { f: 'Tipos de la plusvalía', b: 'Mínimo 8 %, máximo 25 %', r: 'Art. 176 LFHL' },
    { f: 'Impuesto municipal potestativo', b: 'Gastos suntuarios', r: 'Art. 132.2 LFHL' },
  ],
  preguntas: [
    { q: 'Según la Ley Foral 2/1995, ¿cuál de los siguientes es un recurso tributario de las entidades locales de Navarra?', o: ['Los precios públicos', 'Las contribuciones especiales', 'Los aprovechamientos comunales', 'Las cuotas de urbanización'], c: 1, e: 'Art. 5.1.b LFHL: los tributos son tasas, contribuciones especiales e impuestos. Los precios públicos, los comunales y las cuotas de urbanización son recursos no tributarios.', r: 'Art. 5 LFHL' },
    { q: 'La regulación de los recursos de las Haciendas Locales tiene por finalidad garantizar los principios constitucionales de:', o: ['Legalidad y jerarquía', 'Autonomía y suficiencia financiera', 'Eficacia y coordinación', 'Igualdad y progresividad'], c: 1, e: 'Art. 2 LFHL.', r: 'Art. 2 LFHL' },
    { q: '¿Para cuál de los siguientes tributos NO es necesario aprobar ordenanza fiscal ni acuerdo de imposición?', o: ['Las tasas por recogida de basuras', 'El Impuesto sobre Construcciones, Instalaciones y Obras', 'Las contribuciones especiales', 'El Impuesto sobre Gastos Suntuarios'], c: 1, e: 'Art. 12.1 LFHL: no precisan ordenanza ni acuerdo las multas, la Contribución Territorial, el IAE, el de vehículos, el ICIO y la plusvalía. Sí hace falta ordenanza para fijar los elementos que la ley deja al Ayuntamiento, como el tipo.', r: 'Art. 12 LFHL' },
    { q: 'Los acuerdos de aprobación de las ordenanzas fiscales deben adoptarse:', o: ['Un mes antes de la imposición del tributo', 'Simultáneamente a los de imposición de los respectivos tributos', 'Después de la primera liquidación', 'Por el Alcalde'], c: 1, e: 'Art. 13.3 LFHL.', r: 'Art. 13.3 LFHL' },
    { q: 'Según el artículo 16 de la Ley Foral 2/1995, NO es una forma de extinción de los créditos a favor de las entidades locales:', o: ['El pago', 'La prescripción', 'La condonación por el Alcalde', 'La insolvencia probada'], c: 2, e: 'Art. 16 LFHL: pago o cumplimiento, prescripción, insolvencia probada y compensación.', r: 'Art. 16 LFHL' },
    { q: 'El derecho de una entidad local de Navarra a determinar la deuda tributaria mediante liquidación prescribe a los:', o: ['Dos años', 'Tres años', 'Cuatro años', 'Cinco años'], c: 2, e: 'Art. 17.1 LFHL: cuatro años desde el devengo. La prescripción se aplica de oficio (art. 19).', r: 'Art. 17 LFHL' },
    { q: 'La prescripción de las deudas a favor de las entidades locales:', o: ['Solo se aplica si la alega el deudor', 'Se aplica de oficio, sin necesidad de que la invoque el sujeto pasivo', 'Requiere acuerdo del Pleno', 'No se aplica a las tasas'], c: 1, e: 'Art. 19 LFHL.', r: 'Art. 19 LFHL' },
    { q: 'Las deudas tributarias notificadas deben pagarse en el plazo de:', o: ['Quince días naturales', 'Un mes', 'Treinta días hábiles desde la notificación', 'Dos meses'], c: 2, e: 'Art. 88.a LFHL.', r: 'Art. 88 LFHL' },
    { q: 'Transcurrido el periodo voluntario sin pagar, la recaudación se realiza:', o: ['Mediante una nueva notificación voluntaria', 'Coercitivamente por la vía de apremio, en periodo ejecutivo', 'Por el Gobierno de Navarra', 'Mediante compensación obligatoria'], c: 1, e: 'Art. 84 LFHL.', r: 'Art. 84 LFHL' },
    { q: 'Los actos de gestión, inspección y recaudación de los tributos locales se impugnan:', o: ['Solo ante la Hacienda Foral de Navarra, en vía económico-administrativa', 'Según la Ley Foral 6/1990, de la Administración Local de Navarra', 'Únicamente ante la jurisdicción civil, por ser deudas de dinero', 'Ante la Cámara de Comptos, que fiscaliza las haciendas locales'], c: 1, e: 'Art. 21 LFHL: remite al capítulo II del título IX de la Ley Foral 6/1990 (recursos de reposición, alzada ante el Tribunal Administrativo de Navarra y contencioso-administrativo).', r: 'Art. 21 LFHL' },
    { q: 'El importe de los precios públicos debe cubrir:', o: ['Como máximo el coste del servicio, sin poder superarlo', 'Como mínimo el coste del servicio, salvo razones sociales o de interés público', 'El 50 % del coste del servicio, y el resto el presupuesto', 'Lo que decida el Alcalde según la demanda del servicio'], c: 1, e: 'Art. 32 LFHL. Si se fijan por debajo del coste, la diferencia debe consignarse en el presupuesto.', r: 'Art. 32 LFHL' },
    { q: 'La competencia para establecer y modificar los precios públicos corresponde a:', o: ['El Alcalde, mediante resolución', 'El Pleno, que puede delegarla en la Junta de Gobierno', 'El Gobierno de Navarra, a propuesta del Ayuntamiento', 'El Interventor, según el coste del servicio'], c: 1, e: 'Art. 35.1 LFHL.', r: 'Art. 35 LFHL' },
    { q: '¿Por cuál de los siguientes servicios NO pueden las entidades locales exigir tasas?', o: ['La recogida de basuras a domicilio', 'El alumbrado de vías públicas', 'La expedición de documentos', 'El suministro de agua a domicilio'], c: 1, e: 'Art. 101.1 LFHL: no se pueden exigir tasas por agua en fuentes públicas, alumbrado de vías públicas, vigilancia pública, protección civil, limpieza de la vía pública y enseñanza obligatoria.', r: 'Art. 101 LFHL' },
    { q: 'Constituye hecho imponible de las tasas:', o: ['La titularidad de un inmueble', 'La utilización privativa o el aprovechamiento especial del dominio público local', 'El ejercicio de una actividad empresarial', 'El aumento de valor de un terreno urbano'], c: 1, e: 'Art. 100.2 LFHL: también la prestación de un servicio o actividad en régimen de derecho público que afecte de modo particular al sujeto pasivo.', r: 'Art. 100 LFHL' },
    { q: 'El hecho imponible de las contribuciones especiales es:', o: ['La utilización privativa o el aprovechamiento especial del dominio público', 'Obtener un beneficio o aumento de valor por obras o servicios públicos locales', 'La prestación de un servicio que el particular solicita voluntariamente', 'La titularidad de bienes inmuebles situados en el término municipal'], c: 1, e: 'Art. 109 LFHL.', r: 'Art. 109 LFHL' },
    { q: 'La base imponible de las contribuciones especiales estará constituida, como máximo, por:', o: ['El 50 % del coste de la obra', 'El 75 % del coste de la obra', 'El 90 % del coste que soporte la entidad local', 'El 100 % del coste'], c: 2, e: 'Art. 112.1 LFHL.', r: 'Art. 112 LFHL' },
    { q: '¿Cuál de los siguientes impuestos es potestativo para los ayuntamientos de Navarra?', o: ['La Contribución Territorial', 'El Impuesto sobre Actividades Económicas', 'El Impuesto sobre Gastos Suntuarios', 'El Impuesto sobre Construcciones, Instalaciones y Obras'], c: 2, e: 'Art. 132 LFHL: todos los ayuntamientos exigen Contribución Territorial, IAE, vehículos, ICIO, plusvalía y viviendas deshabitadas; el de gastos suntuarios es potestativo.', r: 'Art. 132 LFHL' },
    { q: 'La Contribución Territorial es:', o: ['Un tributo indirecto que grava las obras', 'Un tributo directo de carácter real que grava el valor de los bienes inmuebles', 'Una tasa por uso del suelo', 'Un precio público'], c: 1, e: 'Art. 133 LFHL. Es el equivalente navarro del IBI.', r: 'Art. 133 LFHL' },
    { q: 'El tipo de gravamen de la Contribución Territorial debe estar comprendido entre:', o: ['El 0,10 y el 0,30 %', 'El 0,25 y el 0,50 %', 'El 0,40 y el 1,10 %', 'El 2 y el 5 %'], c: 1, e: 'Art. 139.2 LFHL. El tipo es único para todo el término municipal.', r: 'Art. 139 LFHL' },
    { q: 'La Contribución Territorial se devenga:', o: ['El primer día del periodo impositivo (el año natural)', 'El 31 de diciembre de cada año', 'Al transmitirse la propiedad del inmueble', 'Al aprobarse el padrón del impuesto'], c: 0, e: 'Art. 141 LFHL. La cuota puede fraccionarse.', r: 'Art. 141 LFHL' },
    { q: 'El hecho imponible del Impuesto sobre Actividades Económicas es:', o: ['El mero ejercicio de actividades empresariales, profesionales o artísticas', 'La obtención de beneficios en una actividad empresarial o profesional', 'La apertura de un establecimiento comercial en el municipio', 'La contratación de trabajadores por cuenta ajena'], c: 0, e: 'Art. 146.1 LFHL. No se consideran empresariales las actividades agrícolas ni las ganaderas dependientes.', r: 'Art. 146 LFHL' },
    { q: 'El Impuesto sobre Construcciones, Instalaciones y Obras es:', o: ['Un tributo directo', 'Un tributo indirecto', 'Una tasa', 'Una contribución especial'], c: 1, e: 'Art. 167 LFHL: tributo indirecto que grava la realización de obras que exijan licencia, declaración responsable o comunicación previa, se haya obtenido o no la licencia.', r: 'Art. 167 LFHL' },
    { q: 'El tipo de gravamen del ICIO en Navarra está entre:', o: ['El 1 y el 3 %', 'El 2 y el 5 %', 'El 4 y el 6 %', 'El 0,25 y el 0,50 %'], c: 1, e: 'Art. 170.3 LFHL: entre el 2 y el 5 %, y corresponde al Pleno fijarlo dentro de esa banda.', r: 'Art. 170 LFHL' },
    { q: 'La base imponible del ICIO es:', o: ['El presupuesto total de la obra, con el IVA incluido', 'El coste de ejecución material, sin IVA, tasas, honorarios ni beneficio', 'El valor catastral del inmueble sobre el que se hace la obra', 'El precio de venta de la obra una vez terminada'], c: 1, e: 'Art. 170.1 LFHL.', r: 'Art. 170.1 LFHL' },
    { q: 'El ICIO se devenga:', o: ['Al concederse la licencia de obras', 'Al terminar la obra y presentar el certificado final', 'Al iniciarse la obra, aunque no se haya obtenido la licencia', 'El 1 de enero del año en que se haga la obra'], c: 2, e: 'Art. 170.4 LFHL. Al conceder la licencia se practica una liquidación provisional a cuenta (art. 171).', r: 'Art. 170.4 LFHL' },
    { q: 'En el Impuesto sobre el Incremento del Valor de los Terrenos de Naturaleza Urbana, la escala de gravamen la fija el Ayuntamiento entre:', o: ['El 2 y el 5 %', 'El 8 y el 25 %', 'El 10 y el 30 %', 'El 0,25 y el 0,50 %'], c: 1, e: 'Art. 176.2 LFHL.', r: 'Art. 176 LFHL' },
    { q: 'El Impuesto sobre Viviendas Deshabitadas grava:', o: ['Todas las viviendas vacías del municipio', 'La titularidad de viviendas que figuren en el Registro de Viviendas Deshabitadas', 'Las segundas residencias', 'Las viviendas en alquiler'], c: 1, e: 'Art. 184 LFHL. Los tipos aumentan con los años: 0,25-0,50 % el primero, 0,50-1 % el segundo y 1,5 % desde el tercero (art. 188).', r: 'Art. 184 LFHL' },
    { q: 'El Impuesto sobre Gastos Suntuarios grava, entre otros:', o: ['Los vehículos de lujo', 'El aprovechamiento de los cotos privados de caza y pesca', 'Las viviendas de lujo', 'Los espectáculos públicos'], c: 1, e: 'Art. 179 LFHL: grava las ganancias de apuestas cruzadas en espectáculos públicos y el aprovechamiento de cotos privados de caza y pesca.', r: 'Art. 179 LFHL' },
    { q: 'Según la Ley Foral 2/1995, en los tributos de las entidades locales de Navarra:', o: ['El Ayuntamiento puede conceder las exenciones que considere', 'Solo pueden reconocerse los beneficios fiscales previstos expresamente en esta u otra ley foral', 'Las bonificaciones las decide el Gobierno de Navarra caso por caso', 'No existen exenciones'], c: 1, e: 'Art. 57.1 LFHL.', r: 'Art. 57 LFHL' },
    { q: 'Para cobrar sus tributos e ingresos de derecho público, las entidades locales de Navarra tienen:', o: ['Las mismas prerrogativas que la Hacienda Pública de Navarra', 'Solo las acciones del derecho privado', 'Las prerrogativas que les delegue el Estado', 'Ninguna prerrogativa especial'], c: 0, e: 'Art. 5.2 LFHL.', r: 'Art. 5.2 LFHL' },
  ],
};
