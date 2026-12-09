// Tema 8. Ley Orgánica 3/2007, de 22 de marzo, para la igualdad efectiva de mujeres y hombres (LOI):
// título I, el principio de igualdad y la tutela contra la discriminación (arts. 3-13). Vigente a 19/11/2026.

export default {
  esquema: `
<h3>Título preliminar (contexto)</h3>
<ul>
  <li><b>Objeto</b> (art. 1): hacer efectivo el derecho de <b>igualdad de trato y de oportunidades</b> entre mujeres y hombres, eliminando la discriminación de la mujer en todos los ámbitos.</li>
  <li><b>Ámbito</b> (art. 2): <b>toda persona</b> física o jurídica que esté o actúe en territorio español, cualquiera que sea su nacionalidad, domicilio o residencia.</li>
</ul>

<h3>Título I: el principio de igualdad y la tutela contra la discriminación</h3>
<table class="tabla">
  <tr><th>Art.</th><th>Contenido</th></tr>
  <tr><td>3</td><td><b>Igualdad de trato</b>: ausencia de toda discriminación, directa o indirecta, por razón de sexo, especialmente la derivada de la <b>maternidad</b>, las <b>obligaciones familiares</b> y el <b>estado civil</b></td></tr>
  <tr><td>4</td><td>La igualdad es un <b>principio informador del ordenamiento jurídico</b>: se aplica al interpretar y aplicar todas las normas</td></tr>
  <tr><td>5</td><td>Igualdad en el <b>empleo</b>, público y privado: acceso, formación, promoción, condiciones de trabajo (también las retributivas y el despido) y afiliación a organizaciones. No es discriminación una diferencia de trato basada en una característica del sexo que sea un <b>requisito profesional esencial y determinante</b>, con un objetivo legítimo y proporcionado</td></tr>
  <tr><td>6</td><td><b>Discriminación directa</b>: tratar a alguien, por su sexo, de forma menos favorable que a otra persona en situación comparable. <b>Indirecta</b>: una disposición, criterio o práctica <b>aparentemente neutros</b> que pone en desventaja a las personas de un sexo, salvo justificación objetiva. La <b>orden de discriminar</b> también es discriminación</td></tr>
  <tr><td>7</td><td><b>Acoso sexual</b>: comportamiento verbal o físico <b>de naturaleza sexual</b> que atenta contra la dignidad. <b>Acoso por razón de sexo</b>: comportamiento realizado <b>en función del sexo</b> de una persona que atenta contra su dignidad y crea un entorno intimidatorio, degradante u ofensivo. Ambos son siempre discriminatorios, y también lo es condicionar un derecho a aceptarlos</td></tr>
  <tr><td>8</td><td>Todo trato desfavorable relacionado con el <b>embarazo o la maternidad</b> es <b>discriminación directa</b></td></tr>
  <tr><td>9</td><td><b>Indemnidad frente a represalias</b>: es discriminación cualquier trato adverso por haber presentado una queja, denuncia, demanda o recurso contra la discriminación</td></tr>
  <tr><td>10</td><td>Los actos y cláusulas discriminatorios son <b>nulos y sin efecto</b>, y dan lugar a reparaciones o indemnizaciones reales, efectivas y proporcionadas, y a sanciones</td></tr>
  <tr><td>11</td><td><b>Acciones positivas</b>: medidas específicas a favor de las mujeres, aplicables <b>mientras subsista</b> la desigualdad, razonables y proporcionadas. También pueden adoptarlas los particulares</td></tr>
  <tr><td>12</td><td><b>Tutela judicial</b>: cualquier persona puede acudir a los tribunales (art. 53.2 CE), <b>incluso después de terminada la relación</b>. En los litigios por acoso, <b>solo la persona acosada</b> está legitimada</td></tr>
  <tr><td>13</td><td><b>Inversión de la carga de la prueba</b>: la parte demandada debe probar que no hubo discriminación y que sus medidas fueron proporcionadas. <b>No se aplica en los procesos penales</b></td></tr>
</table>
`,
  claves: [
    { f: 'Principio de igualdad de trato entre mujeres y hombres', b: 'Ausencia de toda discriminación, directa o indirecta, por razón de sexo, especialmente por maternidad, obligaciones familiares y estado civil', r: 'Art. 3 LOI' },
    { f: 'Discriminación directa e indirecta', b: 'Directa: trato menos favorable por razón de sexo en situación comparable. Indirecta: disposición, criterio o práctica aparentemente neutros que perjudica a un sexo', r: 'Art. 6 LOI' },
    { f: 'Acoso sexual y acoso por razón de sexo', b: 'Sexual: conducta de naturaleza sexual que atenta contra la dignidad. Por razón de sexo: conducta en función del sexo de la persona que atenta contra su dignidad', r: 'Art. 7 LOI' },
    { f: 'Trato desfavorable por embarazo o maternidad', b: 'Es discriminación directa por razón de sexo', r: 'Art. 8 LOI' },
    { f: 'Consecuencia de los actos y cláusulas discriminatorios', b: 'Son nulos y sin efecto, con reparación o indemnización y, en su caso, sanción', r: 'Art. 10 LOI' },
    { f: 'Quién está legitimado en los litigios por acoso sexual', b: 'Solo la persona acosada', r: 'Art. 12.3 LOI' },
    { f: 'Inversión de la carga de la prueba en discriminación por sexo', b: 'La parte demandada prueba que no hubo discriminación; no se aplica en los procesos penales', r: 'Art. 13 LOI' },
  ],
  preguntas: [
    { q: 'Las obligaciones de la Ley Orgánica 3/2007 se aplican a:', o: ['Solo a las personas de nacionalidad española, residan donde residan', 'Toda persona física o jurídica que esté o actúe en territorio español', 'Solo a las Administraciones Públicas y a sus entes dependientes', 'Solo a las empresas de más de cincuenta personas trabajadoras'], c: 1, e: 'Art. 2.2 LOI.', r: 'Art. 2 LOI' },
    { q: 'Según el artículo 3 de la Ley Orgánica 3/2007, el principio de igualdad de trato supone la ausencia de discriminación por razón de sexo, especialmente la derivada de:', o: ['La edad, la nacionalidad y el lugar de residencia', 'La maternidad, las obligaciones familiares y el estado civil', 'La religión, la ideología y las creencias personales', 'La discapacidad, la enfermedad y la situación laboral'], c: 1, e: 'Art. 3 LOI.', r: 'Art. 3 LOI' },
    { q: 'Según la Ley Orgánica 3/2007, la igualdad de trato y de oportunidades entre mujeres y hombres es:', o: ['Un derecho meramente programático que debe desarrollar cada comunidad autónoma', 'Un principio informador del ordenamiento que se aplica al interpretar las normas', 'Una recomendación dirigida a las empresas con más de cincuenta trabajadores', 'Un principio aplicable solo a la selección y promoción en el empleo público'], c: 1, e: 'Art. 4 LOI.', r: 'Art. 4 LOI' },
    { q: 'Según la Ley Orgánica 3/2007, NO constituye discriminación en el acceso al empleo una diferencia de trato basada en una característica relacionada con el sexo cuando:', o: ['Así lo prefiera la empresa por razones de organización interna', 'Sea un requisito profesional esencial y determinante, legítimo y proporcionado', 'Lo acuerde el comité de empresa o lo prevea el convenio colectivo', 'Se trate de un puesto directivo o de especial responsabilidad'], c: 1, e: 'Art. 5 LOI.', r: 'Art. 5 LOI' },
    { q: 'La situación en que una disposición, criterio o práctica aparentemente neutros pone a personas de un sexo en desventaja particular respecto de las del otro se denomina:', o: ['Discriminación directa', 'Discriminación indirecta', 'Acoso por razón de sexo', 'Acción positiva'], c: 1, e: 'Art. 6.2 LOI. No lo es si puede justificarse objetivamente por una finalidad legítima con medios necesarios y adecuados.', r: 'Art. 6 LOI' },
    { q: 'Según la Ley Orgánica 3/2007, toda orden de discriminar, directa o indirectamente, por razón de sexo:', o: ['Solo es sancionable si se ejecuta', 'Se considera en cualquier caso discriminatoria', 'Es una infracción leve', 'No es discriminatoria si no se cumple'], c: 1, e: 'Art. 6.3 LOI.', r: 'Art. 6 LOI' },
    { q: 'Cualquier comportamiento, verbal o físico, de naturaleza sexual que atente contra la dignidad de una persona constituye, según la Ley Orgánica 3/2007:', o: ['Acoso por razón de sexo', 'Acoso sexual', 'Discriminación indirecta', 'Acoso laboral'], c: 1, e: 'Art. 7.1 LOI. El acoso por razón de sexo es el comportamiento realizado en función del sexo de la persona (art. 7.2).', r: 'Art. 7 LOI' },
    { q: 'Condicionar un derecho a la aceptación de una situación de acoso sexual se considera:', o: ['Una infracción administrativa leve', 'Un acto de discriminación por razón de sexo', 'Lícito si no hay daño', 'Solo un delito penal'], c: 1, e: 'Art. 7.4 LOI.', r: 'Art. 7 LOI' },
    { q: 'Todo trato desfavorable a las mujeres relacionado con el embarazo o la maternidad constituye:', o: ['Discriminación indirecta por razón de sexo', 'Discriminación directa por razón de sexo', 'Acoso por razón de sexo', 'Una acción positiva'], c: 1, e: 'Art. 8 LOI.', r: 'Art. 8 LOI' },
    { q: 'Un trato adverso a una persona como consecuencia de haber presentado una denuncia para exigir la igualdad de trato se considera, según la Ley Orgánica 3/2007:', o: ['Una sanción disciplinaria legítima', 'Discriminación por razón de sexo (indemnidad frente a represalias)', 'Un despido procedente', 'Acoso laboral no discriminatorio'], c: 1, e: 'Art. 9 LOI.', r: 'Art. 9 LOI' },
    { q: 'Los actos y cláusulas de los negocios jurídicos que constituyan o causen discriminación por razón de sexo:', o: ['Son anulables a petición de parte', 'Se considerarán nulos y sin efecto', 'Son válidos hasta que un juez los anule', 'Solo dan lugar a una multa'], c: 1, e: 'Art. 10 LOI.', r: 'Art. 10 LOI' },
    { q: 'Según el artículo 11 de la Ley Orgánica 3/2007, las acciones positivas son aplicables:', o: ['De forma permanente', 'En tanto subsistan las situaciones de desigualdad de hecho', 'Durante diez años', 'Solo en el empleo público'], c: 1, e: 'Art. 11.1 LOI. Deben ser razonables y proporcionadas; también pueden adoptarlas los particulares (art. 11.2).', r: 'Art. 11 LOI' },
    { q: 'La tutela judicial del derecho a la igualdad entre mujeres y hombres puede recabarse:', o: ['Solo mientras dure la relación en la que se produjo la discriminación', 'Incluso tras la terminación de la relación en la que supuestamente se ha producido la discriminación', 'Solo ante el Tribunal Constitucional', 'Solo en el plazo de un mes'], c: 1, e: 'Art. 12.1 LOI.', r: 'Art. 12 LOI' },
    { q: 'En los litigios sobre acoso sexual y acoso por razón de sexo, está legitimada:', o: ['Cualquier persona', 'Únicamente la persona acosada', 'Los sindicatos en todo caso', 'El Ministerio Fiscal en exclusiva'], c: 1, e: 'Art. 12.3 LOI.', r: 'Art. 12 LOI' },
    { q: 'En los procedimientos basados en actuaciones discriminatorias por razón de sexo, corresponde probar la ausencia de discriminación:', o: ['A la parte demandante', 'A la parte demandada', 'Al juez de oficio', 'Al Ministerio Fiscal'], c: 1, e: 'Art. 13.1 LOI.', r: 'Art. 13 LOI' },
    { q: 'La inversión de la carga de la prueba prevista en el artículo 13 de la Ley Orgánica 3/2007 NO se aplica a:', o: ['Los procesos civiles', 'Los procesos sociales', 'Los procesos contencioso-administrativos', 'Los procesos penales'], c: 3, e: 'Art. 13.2 LOI.', r: 'Art. 13 LOI' },
  ],
  reutiliza: ['t16-p0'],
  reutilizaClaves: ['t16-k0'],
};
