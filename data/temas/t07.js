// Tema 7. La Ley 19/2013, de 9 de diciembre, de transparencia, acceso a la información pública y buen gobierno.
// Fuente: texto consolidado en el BOE (BOE-A-2013-12887).

export default {
  esquema: `
<h3>Estructura y objeto (art. 1)</h3>
<ul>
  <li>Objeto: ampliar y reforzar la <b>transparencia</b> de la actividad pública, regular y garantizar el <b>derecho de acceso</b> a la información y establecer las obligaciones de <b>buen gobierno</b>.</li>
  <li><b>Título I</b>: transparencia (publicidad activa y derecho de acceso). <b>Título II</b>: buen gobierno. <b>Título III</b>: Consejo de Transparencia y Buen Gobierno.</li>
</ul>

<h3>Publicidad activa (arts. 5 a 11)</h3>
<ul>
  <li>Información publicada de forma <b>periódica y actualizada</b>, en las sedes electrónicas o webs, de manera clara, estructurada y entendible.</li>
  <li>Información <b>institucional, organizativa y de planificación</b> (art. 6); de <b>relevancia jurídica</b> (art. 7); <b>económica, presupuestaria y estadística</b> (art. 8): contratos, convenios, subvenciones, presupuestos, retribuciones de altos cargos…</li>
  <li><b>Portal de la Transparencia</b> de la AGE (art. 10).</li>
</ul>

<h3>Derecho de acceso (arts. 12 a 24)</h3>
<ul>
  <li><b>Todas las personas</b> tienen derecho a acceder a la información pública (art. 12).</li>
  <li><b>Información pública</b>: contenidos o documentos que obren en poder de los sujetos obligados y hayan sido elaborados o adquiridos en el ejercicio de sus funciones (art. 13).</li>
  <li><b>Límites (art. 14)</b>: seguridad nacional, defensa, relaciones exteriores, seguridad pública, prevención de ilícitos, igualdad de las partes en los procesos judiciales, funciones de vigilancia e inspección, intereses económicos y comerciales, secreto profesional, protección del medio ambiente… Además, la <b>protección de datos personales</b> (art. 15).</li>
  <li>La solicitud <b>no necesita motivarse</b> (art. 17.3).</li>
  <li><b>Inadmisión (art. 18)</b>: información en curso de elaboración, de carácter auxiliar, que requiera reelaboración, órgano que no la tiene si se desconoce el competente, solicitudes manifiestamente repetitivas o abusivas.</li>
  <li>Si afecta a terceros: <b>15 días</b> para alegaciones (art. 19.3).</li>
  <li><b>Resolución en 1 mes</b>, ampliable <b>otro mes</b>. <b>Silencio desestimatorio</b> (art. 20).</li>
  <li>El acceso es <b>gratuito</b>, salvo la expedición de copias o la conversión a otro formato (art. 22.4).</li>
</ul>

<h3>Reclamación ante el Consejo de Transparencia (art. 24)</h3>
<ul>
  <li><b>Potestativa</b> y previa al recurso contencioso-administrativo.</li>
  <li>Plazo: <b>1 mes</b>. El Consejo resuelve en <b>3 meses</b>; si no, <b>silencio desestimatorio</b>.</li>
</ul>

<h3>Consejo de Transparencia y Buen Gobierno (arts. 33 a 40)</h3>
<ul>
  <li>Autoridad administrativa independiente. Fines: promover la transparencia, salvaguardar el derecho de acceso y garantizar el buen gobierno.</li>
  <li><b>Presidente</b>: mandato de <b>5 años, no renovable</b>. Antes del nombramiento comparece ante la comisión correspondiente del Congreso, que debe refrendarlo por <b>mayoría absoluta</b>.</li>
</ul>

<h3>Buen gobierno (Título II)</h3>
<ul>
  <li>Se aplica a los <b>altos cargos</b> (miembros del Gobierno, Secretarios de Estado y asimilados).</li>
  <li>Principios generales y de actuación; infracciones <b>muy graves, graves y leves</b> en materia de conflicto de intereses, gestión económico-presupuestaria y disciplinaria.</li>
</ul>
<p class="nota">Plazos del acceso: <b>15</b> días para terceros · <b>1 mes</b> (+1) para resolver · <b>1 mes</b> para reclamar · <b>3 meses</b> para que resuelva el Consejo. El silencio siempre es <b>negativo</b>.</p>
`,

  claves: [
    { f: 'Fecha de la Ley de Transparencia', b: 'Ley 19/2013, de 9 de diciembre', r: 'Ley 19/2013' },
    { f: 'Quién tiene derecho de acceso a la información pública', b: 'Todas las personas', r: 'Art. 12' },
    { f: '¿Hay que motivar la solicitud de acceso?', b: 'No, no es obligatorio', r: 'Art. 17.3' },
    { f: 'Plazo para resolver una solicitud de acceso', b: '1 mes, ampliable por otro mes', r: 'Art. 20.1' },
    { f: 'Sentido del silencio en el acceso a la información', b: 'Desestimatorio', r: 'Art. 20.4' },
    { f: 'Plazo de alegaciones de terceros afectados', b: '15 días', r: 'Art. 19.3' },
    { f: 'Plazo para reclamar ante el Consejo de Transparencia', b: '1 mes', r: 'Art. 24.2' },
    { f: 'Plazo del Consejo de Transparencia para resolver la reclamación', b: '3 meses (silencio desestimatorio)', r: 'Art. 24.4' },
    { f: 'Mandato del Presidente del Consejo de Transparencia', b: '5 años, no renovable', r: 'Art. 37' },
    { f: 'Coste del acceso a la información', b: 'Gratuito, salvo copias o cambio de formato', r: 'Art. 22.4' },
    { f: 'Títulos de la Ley 19/2013', b: 'I Transparencia, II Buen gobierno, III Consejo de Transparencia y Buen Gobierno', r: 'Ley 19/2013' },
  ],

  preguntas: [
    { q: 'La Ley 19/2013, de transparencia, acceso a la información pública y buen gobierno, es de fecha:', o: ['9 de diciembre de 2013', '1 de octubre de 2013', '26 de noviembre de 2013', '5 de diciembre de 2013'], c: 0, e: 'Ley 19/2013, de 9 de diciembre.', r: 'Ley 19/2013' },
    { q: 'Según el artículo 12 de la Ley 19/2013, tienen derecho a acceder a la información pública:', o: ['Solo los ciudadanos españoles', 'Todas las personas', 'Los interesados en un procedimiento', 'Los mayores de edad residentes en España'], c: 1, e: 'Art. 12: todas las personas tienen derecho a acceder a la información pública, en los términos del art. 105.b) de la Constitución.', r: 'Art. 12 Ley 19/2013' },
    { q: 'Respecto a la motivación de la solicitud de acceso a la información:', o: ['Es obligatoria', 'No es obligatorio motivarla', 'Solo es obligatoria si afecta a datos personales', 'Es obligatoria para las personas jurídicas'], c: 1, e: 'Art. 17.3: el solicitante no está obligado a motivar su solicitud. Podrá exponer los motivos, que se tendrán en cuenta al resolver, pero su ausencia no es por sí sola causa de rechazo.', r: 'Art. 17.3 Ley 19/2013' },
    { q: 'El plazo máximo para resolver y notificar una solicitud de acceso es de:', o: ['15 días', '1 mes, ampliable por otro mes', '3 meses', '2 meses'], c: 1, e: 'Art. 20.1: un mes desde la recepción de la solicitud por el órgano competente; puede ampliarse por otro mes si el volumen o la complejidad lo hacen necesario, notificándolo al solicitante.', r: 'Art. 20.1 Ley 19/2013' },
    { q: 'Si transcurre el plazo sin resolución expresa, la solicitud de acceso se entiende:', o: ['Estimada', 'Desestimada', 'Archivada', 'Remitida al Consejo de Transparencia'], c: 1, e: 'Art. 20.4: transcurrido el plazo máximo sin que se haya dictado y notificado resolución expresa, se entenderá que la solicitud ha sido desestimada.', r: 'Art. 20.4 Ley 19/2013' },
    { q: 'Cuando la información solicitada afecte a derechos o intereses de terceros, se les concede para alegaciones un plazo de:', o: ['5 días', '10 días', '15 días', '1 mes'], c: 2, e: 'Art. 19.3: se les concederá un plazo de quince días para que puedan realizar las alegaciones que estimen oportunas. El plazo para resolver queda suspendido mientras tanto.', r: 'Art. 19.3 Ley 19/2013' },
    { q: '¿Cuál de las siguientes es causa de inadmisión de una solicitud de acceso según el artículo 18?', o: ['Que el solicitante no motive la solicitud', 'Que se refiera a información en curso de elaboración o de publicación general', 'Que el solicitante sea extranjero', 'Que la información esté en formato electrónico'], c: 1, e: 'Art. 18.1: entre otras, se inadmiten las solicitudes que se refieran a información en curso de elaboración o de publicación general, información de carácter auxiliar, que requiera reelaboración, o las manifiestamente repetitivas o abusivas.', r: 'Art. 18.1 Ley 19/2013' },
    { q: 'El acceso a la información pública:', o: ['Está sujeto siempre a una tasa', 'Es gratuito, aunque la expedición de copias o la trasposición a otro formato puede dar lugar a exacciones', 'Es gratuito solo para personas físicas', 'Cuesta lo que fije cada Ministerio'], c: 1, e: 'Art. 22.4: el acceso a la información será gratuito. No obstante, la expedición de copias o la trasposición de la información a un formato diferente al original podrá dar lugar a la exigencia de exacciones.', r: 'Art. 22.4 Ley 19/2013' },
    { q: 'La reclamación ante el Consejo de Transparencia y Buen Gobierno:', o: ['Es obligatoria antes de acudir a los tribunales', 'Es potestativa y previa a la impugnación en vía contencioso-administrativa', 'Sustituye al recurso contencioso-administrativo', 'Solo cabe contra la inadmisión'], c: 1, e: 'Art. 24.1: frente a toda resolución expresa o presunta en materia de acceso podrá interponerse una reclamación ante el Consejo, con carácter potestativo y previo a su impugnación en vía contencioso-administrativa.', r: 'Art. 24.1 Ley 19/2013' },
    { q: 'El plazo para interponer la reclamación ante el Consejo de Transparencia y Buen Gobierno es de:', o: ['15 días', '1 mes', '2 meses', '3 meses'], c: 1, e: 'Art. 24.2: se interpondrá en el plazo de un mes a contar desde el día siguiente al de la notificación del acto impugnado o desde el día siguiente a aquel en que se produzcan los efectos del silencio.', r: 'Art. 24.2 Ley 19/2013' },
    { q: 'El plazo máximo para resolver la reclamación ante el Consejo de Transparencia es de:', o: ['1 mes', '2 meses', '3 meses', '6 meses'], c: 2, e: 'Art. 24.4: el plazo máximo para resolver y notificar será de tres meses, transcurrido el cual la reclamación se entenderá desestimada.', r: 'Art. 24.4 Ley 19/2013' },
    { q: 'El Presidente del Consejo de Transparencia y Buen Gobierno es nombrado por un período de:', o: ['4 años, renovable', '5 años, no renovable', '6 años, no renovable', '5 años, renovable una vez'], c: 1, e: 'Art. 37.1: será nombrado por un período no renovable de cinco años mediante Real Decreto, a propuesta del titular del Ministerio competente, entre personas de reconocido prestigio.', r: 'Art. 37.1 Ley 19/2013' },
    { q: 'Antes de su nombramiento, el candidato a Presidente del Consejo de Transparencia comparece ante la comisión correspondiente del Congreso, que deberá refrendarlo por:', o: ['Mayoría simple', 'Mayoría absoluta', 'Tres quintos', 'Dos tercios'], c: 1, e: 'Art. 37.1: la persona propuesta comparecerá previamente ante la Comisión correspondiente del Congreso, que deberá refrendar el nombramiento por mayoría absoluta.', r: 'Art. 37.1 Ley 19/2013' },
    { q: 'La publicidad activa obliga a publicar la información:', o: ['Solo cuando la pida un ciudadano', 'De forma periódica y actualizada', 'Una vez al año en el BOE', 'Solo en papel, en los tablones de anuncios'], c: 1, e: 'Art. 5.1: los sujetos obligados publicarán de forma periódica y actualizada la información cuyo conocimiento sea relevante para garantizar la transparencia de su actividad.', r: 'Art. 5.1 Ley 19/2013' },
    { q: 'El Título II de la Ley 19/2013 regula:', o: ['La publicidad activa', 'El derecho de acceso', 'El buen gobierno', 'El Consejo de Transparencia y Buen Gobierno'], c: 2, e: 'Título I: transparencia de la actividad pública; Título II: buen gobierno; Título III: Consejo de Transparencia y Buen Gobierno.', r: 'Ley 19/2013' },
    { q: 'La información relativa a contratos, convenios y subvenciones forma parte de la publicidad activa de carácter:', o: ['Institucional', 'De relevancia jurídica', 'Económica, presupuestaria y estadística', 'Organizativa'], c: 2, e: 'Art. 8: información económica, presupuestaria y estadística: contratos, convenios, subvenciones, presupuestos, cuentas anuales, retribuciones de altos cargos, etc.', r: 'Art. 8 Ley 19/2013' },
    { q: '¿Cuál de los siguientes NO es un límite del derecho de acceso del artículo 14?', o: ['La seguridad nacional', 'Las relaciones exteriores', 'La curiosidad del solicitante', 'La protección del medio ambiente'], c: 2, e: 'El art. 14 recoge límites como la seguridad nacional, la defensa, las relaciones exteriores, la seguridad pública o la protección del medio ambiente, entre otros. El interés o la curiosidad del solicitante no limita el acceso (ni siquiera hay que motivar).', r: 'Art. 14 Ley 19/2013' },
  ],
};
