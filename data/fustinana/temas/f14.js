// Tema 14. Ley Foral 2/2018, de 13 de abril, de Contratos Públicos (LFCP): definición de los contratos,
// publicidad y procedimientos de adjudicación, y actuaciones preparatorias. Vigente a 19/11/2026.

export default {
  esquema: `
<h3>Principios (art. 2)</h3>
<p>Igualdad de trato, no discriminación, reconocimiento mutuo, proporcionalidad, transparencia e integridad, además de eficacia y eficiencia. Se incorporan de forma <b>transversal y preceptiva</b> criterios sociales y medioambientales relacionados con el objeto.</p>

<h3>Tipos de contrato (arts. 28-33)</h3>
<table class="tabla">
  <tr><th>Contrato</th><th>Objeto</th></tr>
  <tr><td><b>Obras</b></td><td>Ejecutar (o proyectar y ejecutar) una obra: resultado de trabajos de construcción o ingeniería civil con función económica o técnica propia</td></tr>
  <tr><td><b>Suministros</b></td><td>Compra, arrendamiento (financiero o no) o venta a plazos de productos. Incluye equipos y programas informáticos, salvo los programas <b>a medida</b> (servicios)</td></tr>
  <tr><td><b>Servicios</b></td><td>Lo que no es obra ni suministro: prestación de un servicio por un precio. Nunca servicios que impliquen <b>ejercicio de autoridad</b></td></tr>
  <tr><td><b>Concesión de obras</b></td><td>Como el de obras, pero se paga con el <b>derecho a explotar</b> la obra (con o sin precio); el concesionario asume el <b>riesgo operacional</b></td></tr>
  <tr><td><b>Concesión de servicios</b></td><td>Igual, referido a un servicio</td></tr>
  <tr><td><b>Mixto</b></td><td>Prestaciones de varios tipos: se atiende a la <b>prestación principal</b></td></tr>
</table>

<h3>Reglas básicas</h3>
<ul>
  <li><b>Valor estimado</b> (art. 42): importe total <b>sin IVA</b>, incluidas prórrogas, primas y modificaciones previstas. Prohibido elegir el método para eludir la publicidad (fraccionar).</li>
  <li><b>Duración</b> (art. 45): suministros y servicios, máximo <b>5 años</b> con prórrogas; acuerdo marco, 4 años; prórroga forzosa por imprevistos, hasta 9 meses.</li>
  <li><b>Plazos</b>: en días <b>naturales</b>, salvo que se diga otra cosa (art. 47).</li>
  <li><b>Garantías</b> (art. 70): provisional, excepcional y hasta el <b>2 %</b> del presupuesto de licitación; definitiva, hasta el <b>4 %</b> del importe de adjudicación.</li>
  <li><b>Mesa de contratación</b> (art. 50): órgano colegiado independiente; secretaría a cargo de una persona licenciada o graduada en Derecho.</li>
  <li><b>Criterios de adjudicación</b> (art. 64): mejor <b>relación calidad-precio</b>, vinculados al objeto, precisos y objetivos.</li>
  <li><b>Oferta anormalmente baja</b> (art. 98): antes de rechazarla, se da <b>5 días</b> para justificarla.</li>
</ul>

<h3>Procedimientos de adjudicación (art. 71)</h3>
<table class="tabla">
  <tr><th>Procedimiento</th><th>Cómo funciona</th></tr>
  <tr><td><b>Abierto</b></td><td>Cualquier empresa interesada presenta oferta</td></tr>
  <tr><td><b>Restringido</b></td><td>Cualquiera solicita participar; solo los seleccionados (mínimo <b>5</b>) son invitados a ofertar</td></tr>
  <tr><td><b>Negociado</b></td><td>Se negocian las condiciones con empresas seleccionadas (mínimo <b>3</b>)</td></tr>
  <tr><td>Negociado sin convocatoria</td><td>Solo en los supuestos tasados</td></tr>
  <tr><td>Diálogo competitivo · Asociación para la innovación · Concurso de proyectos</td><td>Contratos complejos, innovación, proyectos</td></tr>
  <tr><td><b>Simplificado</b></td><td>Se pide oferta a, si es posible, <b>5</b> empresas. Solo servicios y suministros &lt; <b>60.000 €</b> y obras &lt; <b>200.000 €</b>. Plazo mínimo de ofertas: <b>5 días</b></td></tr>
  <tr><td><b>Menor cuantía</b></td><td>Servicios y suministros ≤ <b>15.000 €</b>; obras ≤ <b>40.000 €</b>. Solo reserva de crédito (si procede) y factura</td></tr>
</table>
<p>El abierto y el restringido se pueden usar libremente; los demás son <b>excepcionales</b> y requieren motivación.</p>

<h3>Publicidad</h3>
<ul>
  <li>Todo se publica en el <b>Portal de Contratación de Navarra</b> (excepto negociado sin convocatoria, simplificado y menor cuantía).</li>
  <li>Contratos de valor igual o superior al <b>umbral europeo</b>: además, anuncio en el <b>Diario Oficial de la Unión Europea</b>.</li>
  <li><b>Plazos mínimos bajo umbral</b> (art. 94): abierto, <b>15 días</b> desde la publicación; restringido y negociado, 10 días para solicitudes y 10 para ofertas; simplificado, 5 días.</li>
  <li><b>Plazos sobre umbral</b> (art. 91): con carácter general, <b>30 días</b>.</li>
  <li>Adjudicaciones: en el Portal en <b>5 días</b> tras acabar la suspensión; las de menor cuantía, trimestralmente y agrupadas por empresa.</li>
</ul>

<h3>Adjudicación y perfección</h3>
<ul>
  <li>Adjudicar en el plazo máximo de <b>1 mes</b> desde la apertura de la oferta económica (art. 100); si no, las empresas pueden retirar su oferta sin penalidad.</li>
  <li>El contrato <b>se perfecciona con la adjudicación</b> (art. 101).</li>
  <li><b>Suspensión</b> de la eficacia: <b>10 días</b> naturales si se notifica electrónicamente; 15 si no.</li>
</ul>

<h3>Actuaciones preparatorias (arts. 137-140)</h3>
<ul>
  <li>Expedientes: <b>ordinario</b>, <b>anticipado</b> y de <b>emergencia</b>.</li>
  <li><b>Ordinario</b>: lo lleva la <b>unidad gestora</b>. Empieza con su <b>informe razonado</b> (necesidad, objeto, valor estimado, procedimiento, criterios…). Incluye los pliegos, la reserva de crédito (en simplificado y negociado sin convocatoria), el informe jurídico y la fiscalización de la Intervención. Termina con la <b>resolución motivada</b> que aprueba el expediente, abre la licitación y autoriza el gasto. Los contratos de menor cuantía no requieren expediente.</li>
  <li><b>Anticipado</b>: se puede llegar a adjudicar aunque la ejecución empiece el año siguiente, condicionado a que haya crédito.</li>
  <li><b>Emergencia</b> (catástrofes, grave peligro, seguridad pública): se ordena ejecutar lo necesario sin expediente ni requisitos formales, <b>ni siquiera crédito previo</b>; después se aprueba el gasto y se publica en el Portal.</li>
</ul>
`,
  claves: [
    { f: 'Diferencia entre contrato de servicios y concesión de servicios', b: 'En la concesión se paga con el derecho a explotar el servicio y el concesionario asume el riesgo operacional', r: 'Arts. 30 y 32 LFCP' },
    { f: 'Programas informáticos a medida: ¿qué contrato?', b: 'Servicios (el resto de programas y equipos son suministros)', r: 'Art. 29.2.a LFCP' },
    { f: 'Límites del contrato de menor cuantía', b: 'Hasta 15.000 € en servicios y suministros; hasta 40.000 € en obras (valor estimado sin IVA)', r: 'Art. 81 LFCP' },
    { f: 'Límites del procedimiento simplificado', b: 'Servicios y suministros por debajo de 60.000 €; obras por debajo de 200.000 €', r: 'Art. 80 LFCP' },
    { f: 'Procedimientos de uso libre', b: 'Abierto y restringido; los demás son excepcionales y deben motivarse', r: 'Art. 71.2 LFCP' },
    { f: 'Mínimo de empresas invitadas en el restringido / el negociado', b: '5 en el restringido; 3 en el negociado', r: 'Arts. 73 y 74 LFCP' },
    { f: 'Plazo mínimo de ofertas en un abierto por debajo del umbral europeo', b: '15 días desde la publicación del anuncio en el Portal', r: 'Art. 94 LFCP' },
    { f: 'Cómputo de plazos en la Ley Foral de Contratos', b: 'Días naturales, salvo que se diga otra cosa', r: 'Art. 47 LFCP' },
    { f: 'Garantía provisional y definitiva', b: 'Provisional: excepcional, hasta el 2 % del presupuesto de licitación. Definitiva: hasta el 4 % del importe de adjudicación', r: 'Art. 70 LFCP' },
    { f: 'Momento en que se perfecciona el contrato', b: 'Con la adjudicación', r: 'Art. 101 LFCP' },
    { f: 'Plazo de suspensión de la eficacia de la adjudicación', b: '10 días naturales si se notifica por medios electrónicos; 15 si no', r: 'Art. 101 LFCP' },
    { f: 'Plazo máximo para adjudicar', b: '1 mes desde la apertura de la oferta económica, salvo otro plazo en los pliegos', r: 'Art. 100 LFCP' },
    { f: 'Duración máxima de los contratos de suministros y servicios', b: '5 años, incluidas las prórrogas', r: 'Art. 45 LFCP' },
    { f: 'Clases de expediente de contratación', b: 'Ordinario, anticipado y de emergencia', r: 'Art. 137 LFCP' },
    { f: 'Con qué documento empieza el expediente ordinario', b: 'Informe razonado de la unidad gestora del contrato', r: 'Art. 138.3 LFCP' },
  ],
  preguntas: [
    { q: 'Según la Ley Foral 2/2018, el contrato cuyo objeto es la compra, el arrendamiento o la venta a plazos de productos es un contrato de:', o: ['Obras', 'Suministros', 'Servicios', 'Concesión de servicios'], c: 1, e: 'Art. 29.1 LFCP.', r: 'Art. 29 LFCP' },
    { q: 'La adquisición de un programa informático desarrollado a medida para un ayuntamiento es un contrato de:', o: ['Suministros', 'Servicios', 'Obras', 'Contrato mixto'], c: 1, e: 'Art. 29.2.a LFCP: los equipos y programas son suministros, excepto los programas desarrollados a medida, que son servicios.', r: 'Art. 29.2 LFCP' },
    { q: 'NO pueden ser objeto de un contrato de servicios:', o: ['Los servicios de limpieza', 'Los servicios que impliquen ejercicio de la autoridad inherente a los poderes públicos', 'Los servicios prestados al público en general', 'Los servicios pagados por precio unitario'], c: 1, e: 'Art. 30.3 LFCP.', r: 'Art. 30.3 LFCP' },
    { q: 'En el contrato de concesión de servicios, la retribución del concesionario consiste:', o: ['Siempre en un precio fijo pagado por la Administración', 'En el derecho a explotar el servicio, asumiendo el riesgo operacional', 'En una subvención anual que cubre todas las pérdidas', 'En la cesión gratuita de bienes comunales al concesionario'], c: 1, e: 'Art. 32 LFCP.', r: 'Art. 32 LFCP' },
    { q: 'En un contrato mixto de obras y servicios, para determinar las normas de adjudicación se atiende a:', o: ['La prestación de mayor duración', 'El carácter de la prestación principal', 'La elección del contratista', 'Siempre a las normas del contrato de obras'], c: 1, e: 'Art. 33.1.a LFCP.', r: 'Art. 33 LFCP' },
    { q: 'El valor estimado de los contratos se calcula:', o: ['Con el IVA incluido y sin tener en cuenta las prórrogas', 'Sin IVA, incluyendo las prórrogas y modificaciones previstas', 'Solo sobre la primera anualidad, con el IVA incluido', 'Sin IVA y sin incluir las prórrogas ni las modificaciones'], c: 1, e: 'Art. 42 LFCP. No puede elegirse el método de cálculo para eludir la publicidad o el procedimiento que corresponda.', r: 'Art. 42 LFCP' },
    { q: 'La duración máxima de los contratos de suministros y servicios, incluidas las prórrogas, es con carácter general de:', o: ['Dos años', 'Cuatro años', 'Cinco años', 'Diez años'], c: 2, e: 'Art. 45.2 LFCP. Los acuerdos marco no pueden superar cuatro años.', r: 'Art. 45 LFCP' },
    { q: 'Salvo que se disponga otra cosa, los plazos de la Ley Foral de Contratos Públicos son:', o: ['Días hábiles', 'Días naturales', 'Meses', 'Semanas'], c: 1, e: 'Art. 47.1 LFCP.', r: 'Art. 47 LFCP' },
    { q: 'La garantía definitiva, si el pliego la exige, no puede exceder:', o: ['Del 2 % del presupuesto de licitación', 'Del 4 % del importe de adjudicación', 'Del 5 % del importe de adjudicación', 'Del 10 % del valor estimado'], c: 1, e: 'Art. 70.2 LFCP. La provisional es excepcional y no puede superar el 2 % del presupuesto de licitación.', r: 'Art. 70 LFCP' },
    { q: 'En la Mesa de Contratación, las funciones de secretaría las ejerce:', o: ['El Interventor', 'Una persona licenciada o graduada en Derecho', 'El Alcalde', 'Cualquier funcionario designado al azar'], c: 1, e: 'Art. 50.1 LFCP.', r: 'Art. 50 LFCP' },
    { q: 'Según la Ley Foral 2/2018, los contratos se adjudican a la oferta con:', o: ['El precio más bajo en todo caso', 'La mejor relación calidad-precio', 'Mayor plazo de garantía', 'Mayor experiencia de la empresa'], c: 1, e: 'Art. 64.1 LFCP. Los criterios deben estar vinculados al objeto, ser precisos y objetivos y garantizar la competencia.', r: 'Art. 64 LFCP' },
    { q: '¿Qué procedimientos puede utilizar el órgano de contratación indistintamente, sin justificar su elección?', o: ['El abierto y el restringido', 'El negociado y el simplificado', 'El simplificado y el de menor cuantía', 'Todos los previstos en la ley'], c: 0, e: 'Art. 71.2 LFCP: los demás procedimientos son excepcionales y deben motivarse.', r: 'Art. 71.2 LFCP' },
    { q: 'El procedimiento en el que cualquier empresa o profesional interesado puede presentar su oferta es el:', o: ['Restringido', 'Abierto', 'Negociado', 'Simplificado'], c: 1, e: 'Art. 72 LFCP.', r: 'Art. 72 LFCP' },
    { q: 'En el procedimiento restringido, el número mínimo de empresas a invitar no puede ser inferior a:', o: ['Tres', 'Cuatro', 'Cinco', 'Diez'], c: 2, e: 'Art. 73.2 LFCP. En el negociado, los candidatos admitidos a negociar nunca serán menos de tres (art. 74.2).', r: 'Art. 73 LFCP' },
    { q: 'El procedimiento simplificado solo puede utilizarse en contratos de servicios y suministros de valor estimado inferior a:', o: ['15.000 €', '40.000 €', '60.000 €', '200.000 €'], c: 2, e: 'Art. 80.1 LFCP: servicios y suministros por debajo de 60.000 € y obras por debajo de 200.000 €.', r: 'Art. 80 LFCP' },
    { q: 'En el procedimiento simplificado, el órgano de contratación solicitará ofertas, siempre que sea posible, al menos a:', o: ['Dos empresas', 'Tres empresas', 'Cinco empresas', 'Diez empresas'], c: 2, e: 'Art. 80.2 LFCP. Si no es posible, debe justificarlo.', r: 'Art. 80.2 LFCP' },
    { q: 'Se consideran contratos de menor cuantía los de obras cuyo valor estimado no exceda de:', o: ['15.000 €', '40.000 €', '60.000 €', '200.000 €'], c: 1, e: 'Art. 81.1 LFCP: 40.000 € en obras y 15.000 € en suministros o servicios.', r: 'Art. 81 LFCP' },
    { q: 'Para tramitar un contrato de menor cuantía solo se exige:', o: ['Expediente completo con informe jurídico', 'La reserva de crédito previa, si es necesaria, y la presentación de la factura', 'Anuncio en el Portal de Contratación', 'Mesa de contratación'], c: 1, e: 'Art. 81.2 LFCP.', r: 'Art. 81.2 LFCP' },
    { q: 'Las licitaciones por debajo del umbral europeo mediante procedimiento abierto se anuncian en:', o: ['El Boletín Oficial de Navarra', 'El Portal de Contratación de Navarra', 'El tablón de anuncios municipal únicamente', 'El Diario Oficial de la Unión Europea'], c: 1, e: 'Art. 93.1 LFCP. Los anuncios por otros medios son meramente informativos.', r: 'Art. 93 LFCP' },
    { q: 'En un procedimiento abierto de valor estimado inferior al umbral europeo, el plazo mínimo de presentación de ofertas es de:', o: ['Cinco días', 'Diez días', 'Quince días', 'Treinta días'], c: 2, e: 'Art. 94.1.a LFCP: quince días desde la publicación del anuncio de licitación.', r: 'Art. 94 LFCP' },
    { q: 'En el procedimiento simplificado, el plazo mínimo para presentar ofertas es de:', o: ['Cinco días', 'Diez días', 'Quince días', 'Veinte días'], c: 0, e: 'Art. 94.1.e LFCP.', r: 'Art. 94 LFCP' },
    { q: 'Los contratos de valor estimado igual o superior al umbral europeo deben anunciarse además en:', o: ['El Boletín Oficial del Estado', 'El Diario Oficial de la Unión Europea', 'La prensa nacional', 'El Boletín Oficial de Navarra'], c: 1, e: 'Art. 89 LFCP.', r: 'Art. 89 LFCP' },
    { q: 'Cuando una oferta se considere anormalmente baja, antes de rechazarla se dará a la empresa un plazo para justificarla de:', o: ['Tres días', 'Cinco días', 'Diez días', 'Quince días'], c: 1, e: 'Art. 98.1 LFCP.', r: 'Art. 98 LFCP' },
    { q: 'El órgano de contratación debe adjudicar el contrato, salvo otro plazo en los pliegos, en el plazo máximo de:', o: ['Diez días desde el fin del plazo de ofertas', 'Un mes desde el acto de apertura de la oferta económica', 'Dos meses desde el anuncio', 'Tres meses desde la apertura de ofertas'], c: 1, e: 'Art. 100.1 LFCP. Si no adjudica en plazo, las empresas pueden retirar su proposición sin penalidad.', r: 'Art. 100 LFCP' },
    { q: 'Los contratos públicos se perfeccionan:', o: ['Con la formalización en documento administrativo', 'Mediante la adjudicación', 'Con el inicio de la ejecución', 'Con el pago de la garantía definitiva'], c: 1, e: 'Art. 101.1 LFCP.', r: 'Art. 101 LFCP' },
    { q: 'Si la adjudicación se notifica por medios electrónicos, su eficacia queda suspendida durante:', o: ['Cinco días naturales', 'Diez días naturales', 'Quince días hábiles', 'Un mes'], c: 1, e: 'Art. 101.2 LFCP: diez días naturales si se notifica electrónicamente; quince si se hace por otros medios.', r: 'Art. 101.2 LFCP' },
    { q: 'Las adjudicaciones realizadas mediante el régimen de menor cuantía se publican en el Portal de Contratación:', o: ['Una a una, en el plazo de cinco días desde la adjudicación', 'Trimestralmente y de forma agregada por empresa o profesional', 'Anualmente, mediante un anuncio en el Boletín Oficial de Navarra', 'No se publican nunca, porque no requieren expediente'], c: 1, e: 'Art. 102.3 LFCP.', r: 'Art. 102 LFCP' },
    { q: 'Los expedientes de contratación pueden ser de tramitación:', o: ['Ordinaria, urgente y abreviada', 'Ordinaria, anticipada y de emergencia', 'Simple, compleja y de emergencia', 'Normal y especial'], c: 1, e: 'Art. 137 LFCP.', r: 'Art. 137 LFCP' },
    { q: 'El expediente de contratación de tramitación ordinaria se inicia mediante:', o: ['Una propuesta del contratista', 'Un informe razonado de la unidad gestora del contrato', 'Un acuerdo del Pleno', 'Un anuncio en el Portal'], c: 1, e: 'Art. 138.3 LFCP: expone la necesidad, la idoneidad del objeto, el valor estimado, la adecuación al mercado y el procedimiento elegido, entre otros.', r: 'Art. 138 LFCP' },
    { q: '¿A qué contratos NO precede la tramitación de un expediente de contratación?', o: ['A los de obras', 'A los de menor cuantía', 'A los del procedimiento simplificado', 'A los de concesión'], c: 1, e: 'Art. 138.1 LFCP.', r: 'Art. 138.1 LFCP' },
    { q: 'La resolución que aprueba el expediente de contratación y dispone la apertura del procedimiento de adjudicación comprende también:', o: ['La adjudicación', 'La autorización del gasto', 'La formalización del contrato', 'La recepción de la obra'], c: 1, e: 'Art. 138.4 LFCP.', r: 'Art. 138.4 LFCP' },
    { q: 'En la tramitación de emergencia, el órgano de contratación puede ordenar la ejecución de lo necesario:', o: ['Solo si existe crédito suficiente y previa fiscalización', 'Sin expediente ni requisitos formales, incluso sin crédito suficiente', 'Previo informe favorable del Pleno y de la Intervención', 'Mediante un procedimiento abierto con plazo de cinco días'], c: 1, e: 'Art. 140.1.a LFCP. Después se aprueba el gasto, con justificación y fiscalización, y se publica en el Portal.', r: 'Art. 140 LFCP' },
    { q: 'El expediente de tramitación anticipada permite:', o: ['Adjudicar el contrato sin necesidad de aprobar pliegos', 'Tramitar y adjudicar aunque la ejecución empiece el año siguiente', 'Evitar la fiscalización previa de la Intervención', 'Contratar sin publicidad cuando el plazo apremia'], c: 1, e: 'Art. 139.1 LFCP. La adjudicación queda condicionada a la existencia de crédito adecuado y suficiente.', r: 'Art. 139 LFCP' },
  ],
};
