// Tema 11. Procedimiento administrativo común y régimen jurídico del sector público. Recursos.
// Fuentes: Ley 39/2015, de 1 de octubre, del Procedimiento Administrativo Común de las Administraciones Públicas (LPACAP);
// Ley 40/2015, de 1 de octubre, de Régimen Jurídico del Sector Público (LRJSP);
// Ley 29/1998, de 13 de julio, reguladora de la Jurisdicción Contencioso-administrativa (LJCA).

export default {
  esquema: `
<h3>Las dos leyes de 2015</h3>
<ul>
  <li><b>Ley 39/2015</b>: relación «hacia fuera» (Administración ↔ ciudadanos): procedimiento, actos, recursos.</li>
  <li><b>Ley 40/2015</b>: funcionamiento «hacia dentro»: órganos, competencia, abstención y recusación, responsabilidad, sector público.</li>
</ul>

<h3>Interesados y plazos (Ley 39/2015)</h3>
<ul>
  <li><b>Interesados (art. 4)</b>: quienes promueven el procedimiento como titulares de derechos o intereses legítimos, quienes tienen derechos que pueden resultar afectados y quienes tienen intereses legítimos que pueden resultar afectados si se personan antes de la resolución definitiva.</li>
  <li><b>Días hábiles (art. 30)</b>: se excluyen <b>sábados, domingos y festivos</b>. Los plazos en meses o años se cuentan <b>de fecha a fecha</b>.</li>
  <li><b>Ampliación (art. 32)</b>: como máximo, la <b>mitad</b> del plazo inicial.</li>
  <li><b>Plazo máximo para resolver (art. 21)</b>: el que fije la norma, que no puede exceder de <b>6 meses</b> salvo que una ley o el Derecho de la UE digan otra cosa. Si la norma no lo fija: <b>3 meses</b>.</li>
  <li><b>Silencio (art. 24)</b>: en los procedimientos iniciados a solicitud del interesado, regla general <b>estimatorio</b>. Es <b>desestimatorio</b>, entre otros, en el derecho de petición, el dominio público, el medio ambiente, la responsabilidad patrimonial y la impugnación de actos.</li>
</ul>

<h3>Fases del procedimiento</h3>
<ul>
  <li><b>Iniciación</b>: de oficio o a solicitud. <b>Subsanación</b>: <b>10 días</b> (art. 68), ampliable hasta 5 más.</li>
  <li><b>Ordenación</b>: impulso de oficio, celeridad, cumplimiento de trámites.</li>
  <li><b>Instrucción</b>: alegaciones, prueba, <b>informes</b> (<b>10 días</b>, art. 80), <b>audiencia</b> (entre <b>10 y 15 días</b>, art. 82) e <b>información pública</b> (no menos de <b>20 días</b>, art. 83).</li>
  <li><b>Finalización</b>: resolución, desistimiento, renuncia, caducidad o imposibilidad material de continuar.</li>
  <li><b>Notificación (art. 40)</b>: en el plazo de <b>10 días</b> desde que se dicta el acto. La notificación electrónica se entiende <b>rechazada</b> si pasan <b>10 días naturales</b> sin acceder a ella (art. 43).</li>
</ul>

<h3>Invalidez de los actos</h3>
<ul>
  <li><b>Nulidad de pleno derecho (art. 47)</b>: lesionan derechos susceptibles de amparo; órgano manifiestamente incompetente por razón de la materia o del territorio; contenido imposible; constitutivos de infracción penal; dictados prescindiendo total y absolutamente del procedimiento…</li>
  <li><b>Anulabilidad (art. 48)</b>: cualquier infracción del ordenamiento, incluso la <b>desviación de poder</b>.</li>
</ul>

<h3>Revisión en vía administrativa</h3>
<ul>
  <li><b>Revisión de oficio de actos nulos (art. 106)</b>: en cualquier momento, previo <b>dictamen favorable del Consejo de Estado</b> u órgano consultivo autonómico.</li>
  <li><b>Declaración de lesividad de actos anulables (art. 107)</b>: dentro de los <b>4 años</b> desde que se dictaron; después hay que impugnarlos ante los tribunales.</li>
  <li><b>Revocación (art. 109)</b>: de actos <b>desfavorables o de gravamen</b>, mientras no haya prescrito.</li>
</ul>

<h3>Recursos administrativos (arts. 112 a 126)</h3>
<ul>
  <li><b>Alzada</b>: contra actos que <b>no ponen fin a la vía administrativa</b>; ante el órgano superior. Plazo: <b>1 mes</b> (acto expreso). Resolución: <b>3 meses</b>.</li>
  <li><b>Potestativo de reposición</b>: contra actos que <b>ponen fin a la vía administrativa</b>; ante el mismo órgano que los dictó. Plazo: <b>1 mes</b>. Resolución: <b>1 mes</b>.</li>
  <li><b>Extraordinario de revisión</b>: contra actos <b>firmes</b>, por causas tasadas. Plazo: <b>4 años</b> (error de hecho) o <b>3 meses</b> (resto de causas). Resolución: <b>3 meses</b>.</li>
  <li>Contra las <b>disposiciones de carácter general</b> no cabe recurso en vía administrativa (art. 112.3).</li>
</ul>

<h3>Recurso contencioso-administrativo (Ley 29/1998)</h3>
<ul>
  <li><b>Actividad impugnable (art. 25)</b>: disposiciones generales, actos expresos y presuntos que pongan fin a la vía administrativa, <b>inactividad</b> y <b>vía de hecho</b>.</li>
  <li><b>Plazo (art. 46)</b>: <b>2 meses</b> desde el día siguiente a la publicación o notificación del acto expreso.</li>
  <li><b>Partes</b>: capacidad procesal (art. 18), legitimación (art. 19), representación y defensa por procurador y abogado, con excepciones (art. 23).</li>
</ul>

<h3>Ley 40/2015: claves</h3>
<ul>
  <li><b>Competencia</b>: es irrenunciable. Técnicas: <b>delegación</b> (art. 9), <b>avocación</b> (art. 10), <b>encomienda de gestión</b> (art. 11), <b>delegación de firma</b> (art. 12) y <b>suplencia</b> (art. 13).</li>
  <li><b>Abstención (art. 23)</b>: interés personal, parentesco de consanguinidad hasta el <b>4º grado</b> o de afinidad hasta el <b>2º</b>, amistad íntima o enemistad manifiesta, haber intervenido como perito o testigo, relación de servicio.</li>
  <li><b>Recusación (art. 24)</b>: la plantean los interesados por las mismas causas.</li>
  <li><b>Responsabilidad patrimonial</b>: el derecho a reclamar prescribe al <b>año</b> (art. 67 Ley 39/2015).</li>
</ul>
<p class="nota">Recursos: <b>A</b>lzada → <b>A</b>cto que <b>no</b> agota la vía · 1 mes / 3 meses. <b>R</b>eposición → <b>R</b>epite el mismo órgano · 1 mes / 1 mes. Contencioso → 2 meses.</p>
`,

  claves: [
    { f: 'Días que se excluyen al contar días hábiles', b: 'Sábados, domingos y festivos', r: 'Art. 30.2 Ley 39/2015' },
    { f: 'Plazo máximo para resolver si la norma no lo fija', b: '3 meses', r: 'Art. 21.3 Ley 39/2015' },
    { f: 'Límite del plazo máximo para resolver fijado por norma reglamentaria', b: '6 meses, salvo ley o Derecho de la UE', r: 'Art. 21.2 Ley 39/2015' },
    { f: 'Plazo de subsanación de una solicitud', b: '10 días', r: 'Art. 68.1 Ley 39/2015' },
    { f: 'Plazo del trámite de audiencia', b: 'No inferior a 10 días ni superior a 15', r: 'Art. 82.2 Ley 39/2015' },
    { f: 'Plazo mínimo de información pública', b: '20 días', r: 'Art. 83.2 Ley 39/2015' },
    { f: 'Plazo para cursar una notificación', b: '10 días desde que se dicta el acto', r: 'Art. 40.2 Ley 39/2015' },
    { f: 'Recurso de alzada: plazos', b: 'Interposición 1 mes (acto expreso); resolución 3 meses', r: 'Arts. 121-122 Ley 39/2015' },
    { f: 'Recurso de reposición: plazos', b: 'Interposición 1 mes; resolución 1 mes', r: 'Art. 124 Ley 39/2015' },
    { f: 'Recurso extraordinario de revisión: plazos de interposición', b: '4 años (error de hecho) o 3 meses (resto de causas)', r: 'Art. 125.2 Ley 39/2015' },
    { f: 'Plazo para la declaración de lesividad', b: '4 años desde que se dictó el acto', r: 'Art. 107.2 Ley 39/2015' },
    { f: 'Plazo del recurso contencioso contra un acto expreso', b: '2 meses', r: 'Art. 46.1 Ley 29/1998' },
    { f: 'Prescripción del derecho a reclamar por responsabilidad patrimonial', b: '1 año', r: 'Art. 67.1 Ley 39/2015' },
    { f: 'Parentesco que obliga a abstenerse', b: 'Consanguinidad hasta el 4º grado o afinidad hasta el 2º', r: 'Art. 23.2.b Ley 40/2015' },
  ],

  preguntas: [
    { q: 'Según la Ley 39/2015, cuando los plazos se señalen por días, se entiende que son hábiles, excluyéndose del cómputo:', o: ['Solo los domingos y festivos', 'Los sábados, domingos y festivos', 'Los sábados y domingos, pero no los festivos', 'Ningún día'], c: 1, e: 'Art. 30.2: siempre que por ley o en el Derecho de la UE no se exprese otro cómputo, los plazos señalados por días son hábiles, excluyéndose los sábados, los domingos y los declarados festivos.', r: 'Art. 30.2 Ley 39/2015' },
    { q: 'Si los plazos se fijan en meses o años, se computan:', o: ['Por días hábiles', 'Por días naturales', 'De fecha a fecha', 'Desde el primer día del mes siguiente'], c: 2, e: 'Art. 30.4: si el plazo se fija en meses o años, se computará a partir del día siguiente a la notificación o publicación, y concluirá el mismo día en que se produjo la notificación en el mes o año de vencimiento.', r: 'Art. 30.4 Ley 39/2015' },
    { q: 'Cuando las normas reguladoras de un procedimiento no fijen el plazo máximo para resolver, este será de:', o: ['1 mes', '3 meses', '6 meses', '1 año'], c: 1, e: 'Art. 21.3: cuando las normas reguladoras no fijen el plazo máximo, este será de tres meses.', r: 'Art. 21.3 Ley 39/2015' },
    { q: 'El plazo máximo para resolver fijado por la norma reguladora del procedimiento no podrá exceder de:', o: ['3 meses, salvo ley', '6 meses, salvo que una ley o el Derecho de la UE establezcan uno mayor', '1 año', '2 meses'], c: 1, e: 'Art. 21.2: el plazo máximo no podrá exceder de seis meses salvo que una norma con rango de ley establezca uno mayor o así venga previsto en el Derecho de la Unión Europea.', r: 'Art. 21.2 Ley 39/2015' },
    { q: 'En los procedimientos iniciados a solicitud del interesado, el silencio administrativo tiene, como regla general, sentido:', o: ['Desestimatorio', 'Estimatorio', 'Neutro', 'Caducidad'], c: 1, e: 'Art. 24.1: el vencimiento del plazo sin resolución expresa legitima al interesado para entenderla estimada por silencio, salvo los supuestos en que una ley o el Derecho de la UE establezcan lo contrario.', r: 'Art. 24.1 Ley 39/2015' },
    { q: 'En los procedimientos de ejercicio del derecho de petición, el silencio tiene efecto:', o: ['Estimatorio', 'Desestimatorio', 'De caducidad', 'Suspensivo'], c: 1, e: 'Art. 24.1: el silencio es desestimatorio, entre otros, en los procedimientos de ejercicio del derecho de petición, en los de transferencia de facultades sobre el dominio público, en los que impliquen el ejercicio de actividades que puedan dañar el medio ambiente y en los de responsabilidad patrimonial.', r: 'Art. 24.1 Ley 39/2015' },
    { q: 'Si la solicitud de iniciación no reúne los requisitos exigidos, se requerirá al interesado para que la subsane en un plazo de:', o: ['5 días', '10 días', '15 días', '1 mes'], c: 1, e: 'Art. 68.1: se requerirá al interesado para que, en un plazo de diez días, subsane la falta o acompañe los documentos preceptivos, con indicación de que, si no lo hiciera, se le tendrá por desistido.', r: 'Art. 68.1 Ley 39/2015' },
    { q: 'En el trámite de audiencia, los interesados disponen de un plazo:', o: ['No inferior a 5 días ni superior a 10', 'No inferior a 10 días ni superior a 15', 'De 20 días', 'De 1 mes'], c: 1, e: 'Art. 82.2: los interesados, en un plazo no inferior a diez días ni superior a quince, podrán alegar y presentar los documentos y justificaciones que estimen pertinentes.', r: 'Art. 82.2 Ley 39/2015' },
    { q: 'El plazo de información pública no podrá ser inferior a:', o: ['10 días', '15 días', '20 días', '1 mes'], c: 2, e: 'Art. 83.2: el anuncio en el diario oficial señalará el lugar de exhibición y el plazo para formular alegaciones, que en ningún caso podrá ser inferior a veinte días.', r: 'Art. 83.2 Ley 39/2015' },
    { q: 'Salvo disposición en contrario, los informes serán emitidos en el plazo de:', o: ['5 días', '10 días', '15 días', '1 mes'], c: 1, e: 'Art. 80.2: los informes serán emitidos a través de medios electrónicos en el plazo de diez días, salvo que una disposición o el cumplimiento del resto de los plazos del procedimiento permita o exija otro plazo.', r: 'Art. 80.2 Ley 39/2015' },
    { q: 'Toda notificación deberá ser cursada dentro del plazo de:', o: ['5 días desde que el acto haya sido dictado', '10 días desde que el acto haya sido dictado', '15 días desde que el acto haya sido dictado', '1 mes'], c: 1, e: 'Art. 40.2: toda notificación deberá ser cursada dentro del plazo de diez días a partir de la fecha en que el acto haya sido dictado.', r: 'Art. 40.2 Ley 39/2015' },
    { q: 'La notificación por medios electrónicos se entenderá rechazada cuando hayan transcurrido sin acceder a su contenido:', o: ['5 días hábiles', '10 días naturales', '15 días hábiles', '1 mes'], c: 1, e: 'Art. 43.2: se entenderá rechazada cuando hayan transcurrido diez días naturales desde la puesta a disposición de la notificación sin que se acceda a su contenido.', r: 'Art. 43.2 Ley 39/2015' },
    { q: 'La ampliación de los plazos del procedimiento no podrá exceder de:', o: ['La mitad de los plazos establecidos', 'El doble de los plazos establecidos', '1 mes', '10 días'], c: 0, e: 'Art. 32.1: la Administración podrá conceder una ampliación de los plazos establecidos, que no exceda de la mitad de los mismos, si las circunstancias lo aconsejan y con ello no se perjudican derechos de tercero.', r: 'Art. 32.1 Ley 39/2015' },
    { q: '¿Cuál de los siguientes es un supuesto de nulidad de pleno derecho?', o: ['Los actos que incurran en desviación de poder', 'Los dictados por órgano manifiestamente incompetente por razón de la materia o del territorio', 'Los realizados fuera del tiempo establecido', 'Los que tengan un defecto de forma que no cause indefensión'], c: 1, e: 'Art. 47.1.b: son nulos de pleno derecho los actos dictados por órgano manifiestamente incompetente por razón de la materia o del territorio. La desviación de poder es causa de anulabilidad (art. 48).', r: 'Art. 47.1 Ley 39/2015' },
    { q: 'La desviación de poder es causa de:', o: ['Nulidad de pleno derecho', 'Anulabilidad', 'Inexistencia', 'Irregularidad no invalidante'], c: 1, e: 'Art. 48.1: son anulables los actos que incurran en cualquier infracción del ordenamiento jurídico, incluso la desviación de poder.', r: 'Art. 48.1 Ley 39/2015' },
    { q: 'La revisión de oficio de los actos nulos de pleno derecho requiere:', o: ['Declaración de lesividad', 'Dictamen favorable del Consejo de Estado u órgano consultivo equivalente de la CA', 'Sentencia judicial previa', 'Recurso del interesado en plazo'], c: 1, e: 'Art. 106.1: las Administraciones declararán de oficio la nulidad de los actos, en cualquier momento, previo dictamen favorable del Consejo de Estado u órgano consultivo equivalente de la Comunidad Autónoma, si lo hubiere.', r: 'Art. 106.1 Ley 39/2015' },
    { q: 'La declaración de lesividad de actos anulables favorables para los interesados no podrá adoptarse una vez transcurridos desde que se dictó el acto:', o: ['1 año', '2 años', '4 años', '5 años'], c: 2, e: 'Art. 107.2: la declaración de lesividad no podrá adoptarse una vez transcurridos cuatro años desde que se dictó el acto administrativo.', r: 'Art. 107.2 Ley 39/2015' },
    { q: 'El recurso de alzada procede contra:', o: ['Los actos que ponen fin a la vía administrativa', 'Las resoluciones y actos que no pongan fin a la vía administrativa', 'Las disposiciones de carácter general', 'Los actos firmes'], c: 1, e: 'Art. 121.1: las resoluciones y actos que no pongan fin a la vía administrativa podrán ser recurridos en alzada ante el órgano superior jerárquico del que los dictó.', r: 'Art. 121.1 Ley 39/2015' },
    { q: 'El plazo para interponer el recurso de alzada contra un acto expreso es de:', o: ['10 días', '15 días', '1 mes', '2 meses'], c: 2, e: 'Art. 122.1: el plazo para la interposición del recurso de alzada será de un mes, si el acto fuera expreso.', r: 'Art. 122.1 Ley 39/2015' },
    { q: 'El plazo máximo para dictar y notificar la resolución del recurso de alzada es de:', o: ['1 mes', '2 meses', '3 meses', '6 meses'], c: 2, e: 'Art. 122.2: el plazo máximo para dictar y notificar la resolución será de tres meses. Transcurrido sin resolución, se entenderá desestimado, salvo en el supuesto del art. 24.1, tercer párrafo.', r: 'Art. 122.2 Ley 39/2015' },
    { q: 'El recurso potestativo de reposición se interpone:', o: ['Ante el órgano superior jerárquico', 'Ante el mismo órgano que dictó el acto', 'Ante el Consejo de Estado', 'Ante el Juzgado de lo Contencioso-administrativo'], c: 1, e: 'Art. 123.1: los actos que pongan fin a la vía administrativa podrán ser recurridos potestativamente en reposición ante el mismo órgano que los hubiera dictado o ser impugnados directamente ante el orden contencioso-administrativo.', r: 'Art. 123.1 Ley 39/2015' },
    { q: 'El plazo máximo para dictar y notificar la resolución del recurso de reposición es de:', o: ['15 días', '1 mes', '2 meses', '3 meses'], c: 1, e: 'Art. 124.2: el plazo máximo para dictar y notificar la resolución del recurso será de un mes.', r: 'Art. 124.2 Ley 39/2015' },
    { q: 'El recurso extraordinario de revisión, cuando se basa en un error de hecho que resulte de los propios documentos del expediente, debe interponerse en el plazo de:', o: ['3 meses', '1 año', '4 años desde la notificación de la resolución impugnada', '2 meses'], c: 2, e: 'Art. 125.2: cuando se trate de la causa a) del apartado 1, dentro de los cuatro años siguientes a la fecha de la notificación de la resolución impugnada. En los demás casos, el plazo es de tres meses.', r: 'Art. 125.2 Ley 39/2015' },
    { q: 'Contra las disposiciones administrativas de carácter general:', o: ['Cabe recurso de alzada', 'Cabe recurso de reposición', 'No cabe recurso en vía administrativa', 'Cabe recurso extraordinario de revisión'], c: 2, e: 'Art. 112.3: contra las disposiciones administrativas de carácter general no cabrá recurso en vía administrativa.', r: 'Art. 112.3 Ley 39/2015' },
    { q: 'El plazo para interponer el recurso contencioso-administrativo contra un acto expreso es de:', o: ['1 mes', '2 meses', '3 meses', '6 meses'], c: 1, e: 'Art. 46.1 LJCA: el plazo será de dos meses contados desde el día siguiente al de la publicación de la disposición impugnada o al de la notificación o publicación del acto que ponga fin a la vía administrativa, si fuera expreso.', r: 'Art. 46.1 Ley 29/1998' },
    { q: 'Según la Ley 29/1998, NO es actividad administrativa impugnable ante la jurisdicción contencioso-administrativa:', o: ['La inactividad de la Administración', 'Las actuaciones materiales constitutivas de vía de hecho', 'Las disposiciones de carácter general', 'Las sentencias de los juzgados civiles'], c: 3, e: 'Art. 25 LJCA: el recurso es admisible contra disposiciones de carácter general, actos expresos y presuntos, inactividad y vía de hecho. Las sentencias civiles se recurren dentro del orden civil.', r: 'Art. 25 Ley 29/1998' },
    { q: 'Es motivo de abstención según la Ley 40/2015 tener parentesco de consanguinidad con un interesado dentro del:', o: ['Segundo grado', 'Tercer grado', 'Cuarto grado', 'Sexto grado'], c: 2, e: 'Art. 23.2.b: tener parentesco de consanguinidad dentro del cuarto grado o de afinidad dentro del segundo con cualquiera de los interesados.', r: 'Art. 23.2.b Ley 40/2015' },
    { q: 'El derecho a reclamar en los procedimientos de responsabilidad patrimonial prescribe:', o: ['A los 6 meses', 'Al año de producido el hecho o acto que motive la indemnización o se manifieste su efecto lesivo', 'A los 2 años', 'A los 4 años'], c: 1, e: 'Art. 67.1 Ley 39/2015: el derecho a reclamar prescribirá al año de producido el hecho o el acto que motive la indemnización o se manifieste su efecto lesivo.', r: 'Art. 67.1 Ley 39/2015' },
    { q: '¿Cuál de las siguientes técnicas supone que un órgano superior asume el conocimiento de un asunto cuya resolución corresponde a un órgano dependiente?', o: ['Delegación de competencias', 'Avocación', 'Encomienda de gestión', 'Suplencia'], c: 1, e: 'Art. 10.1 Ley 40/2015: los órganos superiores podrán avocar para sí el conocimiento de uno o varios asuntos cuya resolución corresponda ordinariamente, o por delegación, a sus órganos administrativos dependientes.', r: 'Art. 10 Ley 40/2015' },
    { q: '¿Cuál de las siguientes competencias NO puede delegarse según el artículo 9 de la Ley 40/2015?', o: ['La firma de resoluciones', 'La adopción de disposiciones de carácter general', 'La tramitación de expedientes', 'La gestión de personal'], c: 1, e: 'Art. 9.2: no pueden delegarse, entre otras, las competencias relativas a los asuntos que se refieran a relaciones con la Jefatura del Estado, Presidencia del Gobierno, Cortes Generales…; la adopción de disposiciones de carácter general; la resolución de recursos en los órganos que hayan dictado los actos recurridos.', r: 'Art. 9.2 Ley 40/2015' },
  ],
};
