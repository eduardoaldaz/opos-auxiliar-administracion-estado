// Segundo ejercicio de la oposición de Fustiñana (base 6.5): práctico, hasta 30 puntos (mínimo 15).
// Elaborar documentos administrativos y/o responder preguntas cortas con los datos que da el tribunal.
// Se valoran la gramática, la presentación y que se recojan bien los datos.
//
// Cada supuesto: id (no cambiar: guarda el progreso), titulo, tipo, temas, enunciado (html),
// solucion (html), notas (html, opcional), criterios (autocorrección) y revisar (comprobación automática:
// «re» es una expresión regular que se busca en el texto en minúsculas y SIN tildes).
// Todos los nombres de personas, asociaciones y empresas son inventados.

const PIE_RECURSOS = `<p>Contra esta resolución, que pone fin a la vía administrativa, puede interponerse optativamente uno de los siguientes recursos:</p>
<p>a) Recurso de reposición ante el mismo órgano autor del acto, en el plazo de un mes a partir del día siguiente al de su notificación.</p>
<p>b) Recurso contencioso-administrativo ante el órgano competente de la jurisdicción contencioso-administrativa, en el plazo de dos meses contados desde el día siguiente al de su notificación.</p>
<p>c) Recurso de alzada ante el Tribunal Administrativo de Navarra, dentro del mes siguiente a la fecha de su notificación.</p>`;

const RECURSOS_REVISAR = [
  { txt: 'Recurso de reposición (1 mes)', re: 'reposicion' },
  { txt: 'Recurso contencioso-administrativo (2 meses)', re: 'contencioso' },
  { txt: 'Recurso de alzada ante el Tribunal Administrativo de Navarra (1 mes)', re: 'tribunal administrativo de navarra' },
];

export const INFO = {
  resumen: 'El segundo ejercicio vale hasta 30 puntos y hay que sacar 15. Consiste en redactar documentos administrativos o contestar preguntas cortas con los datos que da el tribunal. Se valoran la ortografía, la presentación y que uses bien todos los datos. Escribe tu versión, compruébala y compárala con la solución modelo.',
  guia: `
<table class="tabla">
  <tr><th>Documento</th><th>Para qué</th><th>Partes</th></tr>
  <tr><td><b>Resolución o decreto de Alcaldía</b></td><td>El Alcalde decide algo (licencias, contratos, convocatorias…)</td><td>Encabezado («RESOLUCIÓN DE ALCALDÍA n.º…»), antecedentes (los hechos y el expediente), fundamentos de derecho (las normas y la competencia), <b>RESUELVO</b> con los puntos numerados (el último: notificar o publicar), pie de recursos, lugar, fecha y firma</td></tr>
  <tr><td><b>Certificado</b></td><td>La Secretaría da fe de un dato (padrón, acuerdo del Pleno…)</td><td>«D./D.ª…, Secretario/a del Ayuntamiento de Fustiñana, <b>CERTIFICO</b>: Que…», cierre «Y para que conste… expido el presente, de orden y con el visto bueno del Sr./Sra. Alcalde/sa…», lugar, fecha, firma y «Vº Bº»</td></tr>
  <tr><td><b>Notificación</b></td><td>Comunicar una resolución al interesado</td><td>Destinatario, texto íntegro de la resolución, si pone fin o no a la vía administrativa, recursos (órgano y plazo), lugar, fecha y firma</td></tr>
  <tr><td><b>Anuncio</b></td><td>Publicar en el Boletín Oficial de Navarra y en el tablón</td><td>Título del acto, quién y cuándo lo aprobó, plazo y lugar para examinar el expediente y reclamar, qué pasa si no hay reclamaciones, lugar, fecha y firma del Alcalde</td></tr>
  <tr><td><b>Requerimiento</b></td><td>Pedir al interesado que complete o corrija algo</td><td>Qué falta, plazo (10 días hábiles para subsanar una solicitud), advertencia de lo que pasa si no lo hace</td></tr>
  <tr><td><b>Convocatoria</b></td><td>Citar a los concejales a una sesión</td><td>Órgano, tipo de sesión, fecha, hora, lugar, orden del día numerado y documentación a su disposición</td></tr>
</table>
<p><b>Consejos para el examen:</b> lee el enunciado dos veces y subraya cada dato (nombres, fechas, importes, parcelas): el tribunal valora que aparezcan todos y sin errores. Cuida las mayúsculas de cargos y órganos (Alcalde, Pleno, Secretaría), las tildes y los párrafos. Si un dato no viene, no lo inventes: deja una referencia genérica («n.º…», «a … de … de 2027»).</p>
<p>En Navarra, contra los actos municipales que ponen fin a la vía administrativa caben tres recursos a elección del interesado: <b>reposición</b> (1 mes), <b>contencioso-administrativo</b> (2 meses) y <b>alzada ante el Tribunal Administrativo de Navarra</b> (1 mes). Los actos de trámite (requerimientos, aprobaciones iniciales) no llevan pie de recursos.</p>
`,
};

export const SUPUESTOS = [
  {
    id: 'fus-sp1',
    titulo: 'Licencia de obras para reformar una cocina',
    tipo: 'Resolución de Alcaldía',
    temas: [2, 4, 11, 15],
    enunciado: `
<p>El 12 de enero de 2027, D.ª Lucía Garde Arrieta, con DNI 12345678-Z y domicilio en la calle Mayor 14 de Fustiñana, solicita licencia para reformar la cocina y el baño de su vivienda de la calle Mayor 14 (parcela 210 del polígono 3). Aporta un presupuesto de ejecución material de 18.400 euros.</p>
<p>El 25 de enero de 2027, la arquitecta asesora municipal informa favorablemente: las obras se ajustan al Plan General Municipal. Condiciones: los escombros se llevarán a un gestor autorizado y no se ocupará la vía pública sin permiso.</p>
<p>Las ordenanzas fiscales fijan un tipo del ICIO del 4 % y una tasa por licencia urbanística del 0,5 % del presupuesto.</p>
<p><b>Redacta la resolución de Alcaldía que concede la licencia.</b></p>`,
    solucion: `
<p><b>RESOLUCIÓN DE ALCALDÍA N.º …/2027</b></p>
<p><b>Asunto:</b> licencia de obras para reforma de cocina y baño en la calle Mayor 14 (polígono 3, parcela 210).</p>
<p><b>ANTECEDENTES</b></p>
<p>1. El 12 de enero de 2027, D.ª Lucía Garde Arrieta, con DNI 12345678-Z, solicita licencia de obras para reformar la cocina y el baño de su vivienda de la calle Mayor 14 de Fustiñana (polígono 3, parcela 210), con un presupuesto de ejecución material de 18.400 euros.</p>
<p>2. El 25 de enero de 2027, la arquitecta asesora municipal informa favorablemente la solicitud, por ajustarse al Plan General Municipal, con las condiciones que se recogen en la parte dispositiva.</p>
<p><b>FUNDAMENTOS DE DERECHO</b></p>
<p>1. El artículo 194 del Decreto Foral Legislativo 1/2017, Texto Refundido de la Ley Foral de Ordenación del Territorio y Urbanismo, regula el procedimiento de concesión de las licencias urbanísticas.</p>
<p>2. La competencia corresponde a la Alcaldía, de acuerdo con el artículo 21.1.q) de la Ley 7/1985, Reguladora de las Bases del Régimen Local.</p>
<p>3. La Ley Foral 2/1995, de Haciendas Locales de Navarra, y las ordenanzas fiscales municipales regulan el Impuesto sobre Construcciones, Instalaciones y Obras y la tasa por licencia urbanística.</p>
<p>En virtud de lo expuesto, <b>RESUELVO:</b></p>
<p>Primero. Conceder a D.ª Lucía Garde Arrieta licencia de obras para la reforma de cocina y baño en la calle Mayor 14 (polígono 3, parcela 210), salvo el derecho de propiedad y sin perjuicio de tercero, con las siguientes condiciones:</p>
<p>a) Los escombros se trasladarán a un gestor autorizado.</p>
<p>b) No podrá ocuparse la vía pública sin la autorización municipal correspondiente.</p>
<p>Segundo. Aprobar las siguientes liquidaciones, sobre un presupuesto de ejecución material de 18.400 euros:</p>
<p>– Impuesto sobre Construcciones, Instalaciones y Obras (4 %): 736,00 euros.</p>
<p>– Tasa por licencia urbanística (0,5 %): 92,00 euros.</p>
<p>Total: 828,00 euros.</p>
<p>Tercero. Notificar esta resolución a la interesada, con indicación de los recursos que procedan, y dar traslado de ella a Intervención a los efectos oportunos.</p>
${PIE_RECURSOS}
<p>Fustiñana, a … de … de 2027.</p>
<p>EL ALCALDE, &nbsp;&nbsp;&nbsp;&nbsp; Ante mí, LA SECRETARIA,</p>`,
    notas: `<p>El cálculo importa: el tribunal comprueba que uses bien los datos. 18.400 × 4 % = 736 €; 18.400 × 0,5 % = 92 €. La licencia se concede «salvo el derecho de propiedad y sin perjuicio de tercero» porque solo controla que la obra se ajuste a la norma urbanística, no quién es el propietario. El plazo máximo para resolver una licencia es de 2 meses desde que la documentación está completa (art. 194.7 del Texto Refundido).</p>`,
    criterios: [
      'Encabezado con «Resolución de Alcaldía» y número',
      'Antecedentes con la fecha de la solicitud, la interesada con su DNI, la dirección y la parcela',
      'Recoge el informe técnico favorable',
      'Fundamentos: norma urbanística y competencia del Alcalde',
      'RESUELVO con los puntos numerados',
      'Incluye las dos condiciones de la licencia',
      'Calcula bien el ICIO (736 €) y la tasa (92 €)',
      'Ordena notificar a la interesada',
      'Pie de recursos completo, con los tres recursos y sus plazos',
      'Lugar, fecha y firma',
      'Sin faltas de ortografía y con párrafos claros',
    ],
    revisar: [
      { txt: 'Título «Resolución»', re: 'resolucion' },
      { txt: 'Nombre de la interesada', re: 'lucia garde' },
      { txt: 'Fecha de la solicitud (12 de enero)', re: '12 de enero|12/0?1' },
      { txt: 'Presupuesto de 18.400 euros', re: '18[.]?400' },
      { txt: 'Informe técnico favorable', re: 'inform' },
      { txt: 'Parte dispositiva (resuelvo/dispongo)', re: 'resuelvo|dispongo|decreto' },
      { txt: 'ICIO: 736 euros', re: '736' },
      { txt: 'Tasa: 92 euros', re: '\\b92\\b' },
      { txt: 'Condición de los escombros', re: 'escombro' },
      { txt: 'Orden de notificar', re: 'notific' },
      ...RECURSOS_REVISAR,
    ],
  },
  {
    id: 'fus-sp2',
    titulo: 'Notificar la denegación de una licencia de actividad',
    tipo: 'Notificación',
    temas: [2, 5, 13],
    enunciado: `
<p>Por Resolución de Alcaldía n.º 45/2027, de 3 de febrero, se deniega a Talleres Ribera, S.L. (CIF B31000000), con domicilio en el polígono industrial Las Labradas, nave 7, de Fustiñana, la licencia de actividad clasificada para un taller de chapa y pintura.</p>
<p>Motivo: el informe técnico municipal de 28 de enero de 2027 indica que la nave está en una zona del Plan General donde no se admite ese uso.</p>
<p>La empresa está obligada a relacionarse con la Administración por medios electrónicos.</p>
<p><b>Redacta la notificación de la resolución.</b></p>`,
    solucion: `
<p><b>NOTIFICACIÓN</b></p>
<p>Destinatario: Talleres Ribera, S.L. (CIF B31000000). Polígono industrial Las Labradas, nave 7. Fustiñana (Navarra).</p>
<p>Por la presente le notifico que el Alcalde del Ayuntamiento de Fustiñana ha dictado la Resolución n.º 45/2027, de 3 de febrero, cuyo texto íntegro es el siguiente:</p>
<p>«Visto el expediente de licencia de actividad clasificada para un taller de chapa y pintura en el polígono industrial Las Labradas, nave 7, solicitada por Talleres Ribera, S.L., y el informe técnico municipal de 28 de enero de 2027, según el cual la nave se ubica en una zona del Plan General Municipal en la que no se admite el uso solicitado;</p>
<p>de acuerdo con la Ley Foral 17/2020, de Actividades con Incidencia Ambiental, y en uso de las atribuciones del artículo 21 de la Ley 7/1985, Reguladora de las Bases del Régimen Local, RESUELVO:</p>
<p>Primero. Denegar a Talleres Ribera, S.L. la licencia de actividad clasificada para un taller de chapa y pintura en el polígono industrial Las Labradas, nave 7, por no admitir el Plan General Municipal ese uso en dicha zona.</p>
<p>Segundo. Notificar esta resolución a la interesada.»</p>
${PIE_RECURSOS}
<p>La notificación se practica por medios electrónicos, por estar la entidad obligada a relacionarse con la Administración por esta vía (artículo 14.2 de la Ley 39/2015).</p>
<p>Fustiñana, a … de febrero de 2027.</p>
<p>LA SECRETARIA,</p>`,
    notas: `<p>Según el artículo 40.2 de la Ley 39/2015, la notificación debe contener el <b>texto íntegro</b> de la resolución, si pone fin o no a la vía administrativa, los recursos, el órgano ante el que se interponen y el plazo. Se cursa en 10 días desde que se dicta el acto. Una sociedad limitada es persona jurídica, así que la notificación es electrónica; si no accede en 10 días naturales, se entiende rechazada.</p>`,
    criterios: [
      'Identifica al destinatario con el CIF y el domicilio',
      'Cita el número y la fecha de la resolución',
      'Reproduce el texto íntegro (o al menos los motivos y la parte dispositiva)',
      'Explica el motivo de la denegación (el uso no se admite en esa zona)',
      'Indica que pone fin a la vía administrativa',
      'Recursos con el órgano y el plazo',
      'Menciona la notificación electrónica de la persona jurídica',
      'Lugar, fecha y firma',
    ],
    revisar: [
      { txt: 'Destinatario: Talleres Ribera', re: 'talleres ribera' },
      { txt: 'Número de resolución 45/2027', re: '45' },
      { txt: 'Fecha 3 de febrero', re: '3 de febrero|03/02|3/2' },
      { txt: 'Deniega la licencia', re: 'deneg' },
      { txt: 'Motivo: Plan General / uso no admitido', re: 'plan general|uso' },
      { txt: 'Fin de la vía administrativa', re: 'via administrativa' },
      { txt: 'Medios electrónicos', re: 'electronic' },
      ...RECURSOS_REVISAR,
    ],
  },
  {
    id: 'fus-sp3',
    titulo: 'Certificado de empadronamiento',
    tipo: 'Certificado',
    temas: [12],
    enunciado: `
<p>D. Iñaki Sola Pérez, con DNI 87654321-X, pide un certificado de empadronamiento para presentarlo en el Servicio Navarro de Empleo.</p>
<p>Consta en el padrón: domicilio en la avenida de la Ribera 3, 2.º B, de Fustiñana, con alta el 4 de mayo de 2019 por cambio de residencia desde Tudela. En el mismo domicilio está empadronada su hija Nerea Sola Díaz, nacida el 2 de septiembre de 2015.</p>
<p>La Secretaria del Ayuntamiento es D.ª Marta Echeverría Luri y el Alcalde, D. Javier Arana Sanz (nombres inventados).</p>
<p><b>Redacta el certificado. Después, contesta: ¿qué diferencia hay entre un certificado y un volante de empadronamiento?</b></p>`,
    solucion: `
<p><b>CERTIFICADO DE EMPADRONAMIENTO</b></p>
<p>D.ª Marta Echeverría Luri, Secretaria del Ayuntamiento de Fustiñana (Navarra),</p>
<p><b>CERTIFICO:</b></p>
<p>Que, según los datos del Padrón Municipal de Habitantes de este municipio, D. Iñaki Sola Pérez, con DNI 87654321-X, figura inscrito en el domicilio de la avenida de la Ribera 3, 2.º B, de Fustiñana, con fecha de alta el 4 de mayo de 2019, por cambio de residencia desde Tudela.</p>
<p>Que en el mismo domicilio figura inscrita Nerea Sola Díaz, nacida el 2 de septiembre de 2015.</p>
<p>Y para que conste y surta efectos ante el Servicio Navarro de Empleo, expido el presente certificado, de orden y con el visto bueno del Sr. Alcalde, en Fustiñana, a … de … de 2027.</p>
<p>Vº Bº EL ALCALDE, &nbsp;&nbsp;&nbsp;&nbsp; LA SECRETARIA,</p>
<p>Fdo.: Javier Arana Sanz &nbsp;&nbsp;&nbsp;&nbsp; Fdo.: Marta Echeverría Luri</p>
<p><b>Pregunta:</b> la certificación del padrón es un <b>documento público y fehaciente</b> a todos los efectos administrativos y la expide la Secretaría (arts. 53 y 61 del Reglamento de Población). El <b>volante</b> es un documento <b>meramente informativo</b>, sin las formalidades de la certificación.</p>`,
    notas: `<p>Los datos del padrón son la prueba de la residencia en el municipio y del domicilio habitual (art. 16 de la Ley 7/1985). Solo se certifican datos que constan en el padrón. Cuida el formato: «CERTIFICO:» en mayúsculas, el cierre «Y para que conste…» y el visto bueno del Alcalde.</p>`,
    criterios: [
      'Lo firma la Secretaria (cargo y nombre)',
      'Usa la fórmula «CERTIFICO: Que…»',
      'Nombre, DNI, domicilio completo y fecha de alta',
      'Incluye a la hija empadronada en el mismo domicilio',
      'Indica la finalidad (Servicio Navarro de Empleo)',
      'Cierre «Y para que conste…» con lugar y fecha',
      'Visto bueno del Alcalde',
      'Contesta bien la diferencia entre certificado y volante',
    ],
    revisar: [
      { txt: 'Fórmula «Certifico»', re: 'certifico' },
      { txt: 'Firma la Secretaria', re: 'secretari' },
      { txt: 'Nombre del vecino', re: 'inaki sola' },
      { txt: 'DNI 87654321-X', re: '87654321' },
      { txt: 'Domicilio: avenida de la Ribera 3', re: 'ribera' },
      { txt: 'Fecha de alta: 4 de mayo de 2019', re: '4 de mayo|04/05/2019|4/5/2019' },
      { txt: 'Hija: Nerea', re: 'nerea' },
      { txt: 'Finalidad: Servicio Navarro de Empleo', re: 'servicio navarro de empleo' },
      { txt: 'Cierre «para que conste»', re: 'para que conste' },
      { txt: 'Visto bueno del Alcalde', re: 'visto bueno|v.? ?b' },
      { txt: 'El volante es informativo', re: 'informativ' },
    ],
  },
  {
    id: 'fus-sp4',
    titulo: 'Certificar un acuerdo del Pleno',
    tipo: 'Certificado',
    temas: [4, 5],
    enunciado: `
<p>En la sesión ordinaria del 25 de febrero de 2027, el Pleno del Ayuntamiento de Fustiñana aprobó inicialmente la Ordenanza reguladora del uso de las instalaciones deportivas municipales.</p>
<p>Votación: 8 votos a favor y 3 abstenciones. La corporación tiene 11 concejales.</p>
<p>El acuerdo dispone: 1.º, aprobar inicialmente la ordenanza; 2.º, someterla a información pública durante 30 días, previo anuncio en el Boletín Oficial de Navarra y en el tablón de anuncios; 3.º, si no hay reclamaciones, entender aprobada definitivamente la ordenanza y publicar su texto íntegro.</p>
<p>El acta de esa sesión todavía no se ha aprobado.</p>
<p><b>Redacta el certificado del acuerdo, que firmará la Secretaria.</b></p>`,
    solucion: `
<p><b>CERTIFICADO</b></p>
<p>D.ª …, Secretaria del Ayuntamiento de Fustiñana (Navarra),</p>
<p><b>CERTIFICO:</b></p>
<p>Que el Pleno del Ayuntamiento de Fustiñana, en sesión ordinaria celebrada el 25 de febrero de 2027, con 8 votos a favor y 3 abstenciones de los 11 miembros que legalmente lo componen, adoptó el siguiente acuerdo, que se transcribe a reserva de los términos que resulten de la aprobación del acta:</p>
<p>«Primero. Aprobar inicialmente la Ordenanza reguladora del uso de las instalaciones deportivas municipales.</p>
<p>Segundo. Someter el expediente a información pública durante treinta días, previo anuncio en el Boletín Oficial de Navarra y en el tablón de anuncios del Ayuntamiento, para que los vecinos e interesados puedan examinarlo y formular reclamaciones, reparos u observaciones.</p>
<p>Tercero. Si no se formulan reclamaciones, reparos u observaciones, la ordenanza se entenderá aprobada definitivamente y se publicará su texto íntegro en el Boletín Oficial de Navarra.»</p>
<p>Y para que conste y surta los efectos oportunos, expido el presente certificado, de orden y con el visto bueno del Sr./Sra. Alcalde/sa, en Fustiñana, a … de … de 2027.</p>
<p>Vº Bº EL/LA ALCALDE/SA, &nbsp;&nbsp;&nbsp;&nbsp; LA SECRETARIA,</p>`,
    notas: `<p>Cuando el acta aún no está aprobada, el certificado se expide «a reserva de los términos que resulten de la aprobación del acta» (art. 206 del Reglamento de Organización y Funcionamiento de las Entidades Locales). En Navarra, las ordenanzas se aprueban según el artículo 325 de la Ley Foral 6/1990: aprobación inicial, información pública de 30 días como mínimo y aprobación definitiva. Si no hay reclamaciones, el acuerdo inicial pasa a ser definitivo, pero debe publicarse el texto íntegro para que produzca efectos.</p>`,
    criterios: [
      'Fórmula «CERTIFICO: Que…» y cargo de quien certifica',
      'Órgano, tipo de sesión y fecha (Pleno, ordinaria, 25 de febrero de 2027)',
      'Resultado de la votación',
      'Incluye la reserva sobre la aprobación del acta',
      'Transcribe los tres puntos del acuerdo',
      'Información pública de 30 días en el BON y el tablón',
      'Explica el efecto si no hay reclamaciones',
      'Cierre, fecha y visto bueno del Alcalde',
    ],
    revisar: [
      { txt: 'Fórmula «Certifico»', re: 'certifico' },
      { txt: 'Pleno', re: 'pleno' },
      { txt: 'Sesión ordinaria', re: 'ordinaria' },
      { txt: 'Fecha: 25 de febrero de 2027', re: '25 de febrero|25/0?2' },
      { txt: 'Votación: 8 a favor', re: '\\b(8|ocho)\\b' },
      { txt: 'Abstenciones', re: 'abstencion' },
      { txt: 'Reserva sobre el acta', re: 'reserva|aprobacion del acta' },
      { txt: 'Aprobación inicial', re: 'inicial' },
      { txt: 'Treinta días de información pública', re: '30|treinta' },
      { txt: 'Boletín Oficial de Navarra', re: 'boletin oficial de navarra|\\bbon\\b' },
      { txt: 'Visto bueno del Alcalde', re: 'visto bueno|v.? ?b' },
    ],
  },
  {
    id: 'fus-sp5',
    titulo: 'Anuncio de aprobación inicial de una ordenanza',
    tipo: 'Anuncio',
    temas: [5],
    enunciado: `
<p>Con los datos del supuesto anterior (aprobación inicial por el Pleno, el 25 de febrero de 2027, de la Ordenanza reguladora del uso de las instalaciones deportivas municipales), <b>redacta el anuncio que se enviará al Boletín Oficial de Navarra.</b></p>
<p>Contesta además: ¿cómo se cuenta el plazo de información pública y desde cuándo?</p>`,
    solucion: `
<p><b>FUSTIÑANA</b></p>
<p><b>Aprobación inicial de la Ordenanza reguladora del uso de las instalaciones deportivas municipales</b></p>
<p>El Pleno del Ayuntamiento de Fustiñana, en sesión celebrada el 25 de febrero de 2027, aprobó inicialmente la Ordenanza reguladora del uso de las instalaciones deportivas municipales.</p>
<p>De conformidad con lo dispuesto en el artículo 325.1.b) de la Ley Foral 6/1990, de 2 de julio, de la Administración Local de Navarra, el expediente se somete a información pública durante treinta días, contados a partir del día siguiente al de la publicación de este anuncio en el Boletín Oficial de Navarra, para que los vecinos e interesados puedan examinarlo en la Secretaría municipal y formular las reclamaciones, reparos u observaciones que estimen oportunos.</p>
<p>Si no se formulan reclamaciones, reparos u observaciones, la ordenanza quedará aprobada definitivamente, y se publicará su texto íntegro en el Boletín Oficial de Navarra.</p>
<p>Fustiñana, … de … de 2027. El Alcalde, …</p>
<p><b>Pregunta:</b> el plazo de 30 días está señalado por días, así que se cuentan los <b>hábiles</b> (sin sábados, domingos ni festivos), según el artículo 30 de la Ley 39/2015. Empieza a contar el día siguiente al de la publicación en el Boletín Oficial de Navarra. El anuncio también se expone en el tablón de anuncios.</p>`,
    notas: `<p>Los anuncios del BON empiezan por el nombre de la entidad en mayúsculas y un título que resume el acto. No llevan pie de recursos, porque la aprobación inicial es un acto de trámite: el expediente aún no ha terminado.</p>`,
    criterios: [
      'Encabezado con la entidad y un título claro',
      'Órgano y fecha de la aprobación inicial',
      'Cita la norma (art. 325 de la Ley Foral 6/1990)',
      'Plazo de 30 días y desde cuándo se cuenta',
      'Dónde se examina el expediente',
      'Efecto si no hay reclamaciones',
      'Fecha y firma del Alcalde',
      'Contesta bien cómo se cuenta el plazo (días hábiles)',
    ],
    revisar: [
      { txt: 'Nombre del Ayuntamiento', re: 'fustinana' },
      { txt: 'Aprobación inicial', re: 'inicial' },
      { txt: 'Nombre de la ordenanza', re: 'instalaciones deportivas' },
      { txt: 'Fecha del Pleno', re: '25 de febrero|25/0?2' },
      { txt: 'Treinta días', re: '30|treinta' },
      { txt: 'Desde el día siguiente a la publicación', re: 'siguiente' },
      { txt: 'Reclamaciones, reparos u observaciones', re: 'reclamacion' },
      { txt: 'Aprobación definitiva si no hay reclamaciones', re: 'definitiv' },
      { txt: 'Días hábiles', re: 'habiles' },
    ],
  },
  {
    id: 'fus-sp6',
    titulo: 'Exposición pública del presupuesto',
    tipo: 'Anuncio',
    temas: [5, 15],
    enunciado: `
<p>El Pleno del Ayuntamiento de Fustiñana, en sesión extraordinaria del 14 de diciembre de 2026, aprobó inicialmente el Presupuesto General Único para 2027 y sus bases de ejecución.</p>
<p><b>Redacta el anuncio para el Boletín Oficial de Navarra.</b> Contesta además: si nadie reclama, ¿qué ocurre? Y si hay reclamaciones, ¿quién las resuelve?</p>`,
    solucion: `
<p><b>FUSTIÑANA</b></p>
<p><b>Aprobación inicial del Presupuesto General Único para 2027</b></p>
<p>El Pleno del Ayuntamiento de Fustiñana, en sesión celebrada el 14 de diciembre de 2026, aprobó inicialmente el Presupuesto General Único para el ejercicio 2027 y sus bases de ejecución.</p>
<p>De conformidad con el artículo 276 de la Ley Foral 6/1990, de 2 de julio, de la Administración Local de Navarra, y el artículo 202 de la Ley Foral 2/1995, de 10 de marzo, de Haciendas Locales de Navarra, el expediente se expone en la Secretaría municipal durante quince días hábiles, a contar desde el día siguiente al de la publicación de este anuncio en el Boletín Oficial de Navarra, para que los vecinos o interesados puedan examinarlo y formular las reclamaciones que estimen pertinentes.</p>
<p>Si no se formulan reclamaciones, el presupuesto se entenderá aprobado definitivamente una vez transcurrido el período de exposición pública.</p>
<p>Fustiñana, … de diciembre de 2026. El Alcalde, …</p>
<p><b>Preguntas:</b> si nadie reclama, el presupuesto queda aprobado definitivamente, sin nuevo acuerdo, al terminar la exposición pública. Si hay reclamaciones, el <b>Pleno</b> debe adoptar un acuerdo expreso que las resuelva y apruebe definitivamente el presupuesto. La aprobación definitiva debe hacerse antes del 31 de diciembre del año anterior al que se refiere.</p>`,
    notas: `<p>Fíjate en la diferencia de plazos: el <b>presupuesto</b> se expone durante <b>15 días hábiles</b> y las <b>ordenanzas</b> durante <b>30 días</b>. Es una confusión típica en el examen.</p>`,
    criterios: [
      'Encabezado y título claros',
      'Órgano, sesión y fecha de la aprobación inicial',
      'Cita la norma aplicable',
      'Exposición pública de 15 días hábiles en la Secretaría',
      'Explica que, sin reclamaciones, queda aprobado definitivamente',
      'Contesta que el Pleno resuelve las reclamaciones',
      'Fecha y firma',
    ],
    revisar: [
      { txt: 'Presupuesto 2027', re: 'presupuesto' },
      { txt: 'Fecha del Pleno: 14 de diciembre de 2026', re: '14 de diciembre|14/12' },
      { txt: 'Quince días hábiles', re: '(15|quince) dias habiles' },
      { txt: 'Secretaría', re: 'secretaria' },
      { txt: 'Reclamaciones', re: 'reclamacion' },
      { txt: 'Aprobación definitiva', re: 'definitiv' },
      { txt: 'El Pleno resuelve las reclamaciones', re: 'pleno' },
    ],
  },
  {
    id: 'fus-sp7',
    titulo: 'Requerir que se complete una solicitud de subvención',
    tipo: 'Requerimiento',
    temas: [2, 16],
    enunciado: `
<p>La Asociación Cultural El Sasillo (CIF G31111111) presenta el 2 de marzo de 2027, por la sede electrónica, una solicitud a la convocatoria de subvenciones para actividades culturales de 2027.</p>
<p>Las bases exigen acompañar: memoria de la actividad, presupuesto de ingresos y gastos, certificados de estar al corriente con Hacienda y con la Seguridad Social, y declaración responsable de no estar incursa en las prohibiciones del artículo 13 de la Ley 38/2003.</p>
<p>La asociación no ha presentado el presupuesto ni el certificado de la Seguridad Social.</p>
<p><b>Redacta el requerimiento de subsanación.</b></p>`,
    solucion: `
<p><b>REQUERIMIENTO DE SUBSANACIÓN</b></p>
<p>Destinatario: Asociación Cultural El Sasillo (CIF G31111111).</p>
<p>Asunto: solicitud de subvención para actividades culturales de 2027, presentada el 2 de marzo de 2027.</p>
<p>Examinada su solicitud, se ha comprobado que no se acompaña la siguiente documentación, exigida por las bases de la convocatoria:</p>
<p>1. Presupuesto de ingresos y gastos de la actividad.</p>
<p>2. Certificado de estar al corriente en el cumplimiento de las obligaciones con la Seguridad Social.</p>
<p>De acuerdo con el artículo 23.5 de la Ley 38/2003, General de Subvenciones, y el artículo 68.1 de la Ley 39/2015, del Procedimiento Administrativo Común de las Administraciones Públicas, se le requiere para que, en el plazo improrrogable de <b>diez días hábiles</b> a contar desde el día siguiente al de la recepción de esta notificación, subsane la falta o acompañe los documentos indicados.</p>
<p>Si no lo hace en ese plazo, se le tendrá por desistida de su solicitud, previa resolución que se dictará en los términos del artículo 21 de la Ley 39/2015.</p>
<p>La documentación debe presentarse por medios electrónicos, por estar la entidad obligada a ello (art. 14.2 de la Ley 39/2015).</p>
<p>Fustiñana, a … de marzo de 2027.</p>
<p>EL ALCALDE,</p>`,
    notas: `<p>Este requerimiento es un acto de trámite, así que no lleva pie de recursos. En subvenciones el plazo de 10 días es <b>improrrogable</b> (art. 23.5 de la Ley 38/2003), y la Ley 39/2015 tampoco permite ampliarlo en los procedimientos de concurrencia competitiva (art. 68.2). Una asociación es persona jurídica: debe relacionarse por medios electrónicos.</p>`,
    criterios: [
      'Identifica a la asociación y la solicitud (fecha y convocatoria)',
      'Enumera exactamente los dos documentos que faltan',
      'Cita el artículo 23.5 de la Ley 38/2003 o el 68 de la Ley 39/2015',
      'Plazo de 10 días hábiles desde el día siguiente a la notificación',
      'Advierte de que, si no subsana, se le tendrá por desistida',
      'Presentación electrónica',
      'No pone pie de recursos (es un acto de trámite)',
      'Fecha y firma',
    ],
    revisar: [
      { txt: 'Asociación Cultural El Sasillo', re: 'sasillo' },
      { txt: 'Fecha de la solicitud: 2 de marzo', re: '2 de marzo|02/03|2/3' },
      { txt: 'Falta el presupuesto', re: 'presupuesto' },
      { txt: 'Falta el certificado de la Seguridad Social', re: 'seguridad social' },
      { txt: 'Base legal (art. 68 Ley 39/2015 o 23 Ley 38/2003)', re: '68|23' },
      { txt: 'Diez días hábiles', re: '(10|diez) dias' },
      { txt: 'Advertencia de desistimiento', re: 'desist' },
    ],
  },
  {
    id: 'fus-sp8',
    titulo: 'Convocar una sesión ordinaria del Pleno',
    tipo: 'Resolución de Alcaldía',
    temas: [4, 5],
    enunciado: `
<p>El Alcalde quiere convocar la sesión ordinaria del Pleno del segundo trimestre de 2027 para el jueves 29 de abril de 2027, a las 19:00 horas, en el salón de sesiones de la Casa Consistorial. Firmará la convocatoria el lunes 26 de abril.</p>
<p>Asuntos:</p>
<ul>
  <li>Aprobación del acta de la sesión anterior, de 25 de febrero de 2027.</li>
  <li>Modificación presupuestaria n.º 1/2027.</li>
  <li>Adjudicación del aprovechamiento de los pastos comunales.</li>
  <li>Moción del grupo municipal Fustiñana Unida sobre el transporte comarcal.</li>
  <li>Dación de cuenta de las resoluciones de Alcaldía.</li>
  <li>Ruegos y preguntas.</li>
</ul>
<p><b>Redacta la resolución de convocatoria.</b> Contesta: ¿con qué antelación mínima debe convocarse? ¿Cada cuánto debe haber sesión ordinaria en Fustiñana, que tiene unos 2.500 habitantes?</p>`,
    solucion: `
<p><b>RESOLUCIÓN DE ALCALDÍA N.º …/2027, DE CONVOCATORIA DEL PLENO</b></p>
<p>De conformidad con los artículos 77 y 78 de la Ley Foral 6/1990, de la Administración Local de Navarra, y el artículo 46 de la Ley 7/1985, Reguladora de las Bases del Régimen Local, <b>RESUELVO:</b></p>
<p>Primero. Convocar <b>sesión ordinaria</b> del Pleno del Ayuntamiento de Fustiñana, que se celebrará el jueves <b>29 de abril de 2027, a las 19:00 horas</b>, en el salón de sesiones de la Casa Consistorial, con el siguiente</p>
<p><b>ORDEN DEL DÍA</b></p>
<p>1. Aprobación, si procede, del acta de la sesión anterior, de 25 de febrero de 2027.</p>
<p>2. Aprobación, si procede, de la modificación presupuestaria n.º 1/2027.</p>
<p>3. Adjudicación del aprovechamiento de los pastos comunales.</p>
<p>4. Moción del grupo municipal Fustiñana Unida sobre el transporte comarcal.</p>
<p>5. Dación de cuenta de las resoluciones de Alcaldía.</p>
<p>6. Ruegos y preguntas.</p>
<p>Segundo. Notificar esta convocatoria a los concejales y comunicarles que la documentación íntegra de los asuntos está a su disposición en la Secretaría desde hoy.</p>
<p>Tercero. Publicar la convocatoria y el orden del día en el tablón de anuncios.</p>
<p>Fustiñana, a 26 de abril de 2027.</p>
<p>EL ALCALDE, &nbsp;&nbsp;&nbsp;&nbsp; Ante mí, LA SECRETARIA,</p>
<p><b>Preguntas:</b> el Pleno se convoca con al menos <b>dos días hábiles</b> de antelación, salvo las sesiones extraordinarias urgentes, cuya urgencia debe ratificar el propio Pleno (art. 78 de la Ley Foral 6/1990). En los municipios de hasta 5.000 habitantes debe haber sesión ordinaria <b>cada tres meses</b> como mínimo (art. 77 de la Ley Foral 6/1990 y art. 46.2.a de la Ley 7/1985).</p>`,
    notas: `<p>«Ruegos y preguntas» solo va en las sesiones ordinarias. Si se convoca el lunes 26 de abril para el jueves 29, quedan dos días hábiles completos en medio. La convocatoria debe llevar fecha, hora, lugar y orden del día, y la documentación debe estar a disposición de los concejales desde el mismo día de la convocatoria (art. 78.2 de la Ley Foral 6/1990).</p>`,
    criterios: [
      'Tipo de sesión (ordinaria) y órgano',
      'Fecha, hora y lugar completos',
      'Orden del día numerado con los seis puntos',
      'Usa «si procede» en las aprobaciones',
      'Documentación a disposición en la Secretaría',
      'Antelación mínima de 2 días hábiles',
      'Periodicidad trimestral en municipios de hasta 5.000 habitantes',
      'Fecha de la convocatoria y firma',
    ],
    revisar: [
      { txt: 'Sesión ordinaria', re: 'ordinaria' },
      { txt: 'Fecha: 29 de abril de 2027', re: '29 de abril|29/0?4' },
      { txt: 'Hora: 19:00', re: '19' },
      { txt: 'Lugar: salón de sesiones / Casa Consistorial', re: 'salon de sesiones|casa consistorial' },
      { txt: 'Orden del día', re: 'orden del dia' },
      { txt: 'Modificación presupuestaria', re: 'modificacion presupuestaria' },
      { txt: 'Pastos comunales', re: 'pastos' },
      { txt: 'Ruegos y preguntas', re: 'ruegos' },
      { txt: 'Dos días hábiles', re: '(2|dos) dias habiles' },
      { txt: 'Cada tres meses', re: '(3|tres) meses|trimestr' },
    ],
  },
  {
    id: 'fus-sp9',
    titulo: 'Responder una solicitud de acceso a la información',
    tipo: 'Resolución de Alcaldía',
    temas: [6, 7],
    enunciado: `
<p>El 8 de marzo de 2027, D. Pablo Ezquerro Gil solicita copia de las facturas pagadas en 2026 por las fiestas patronales de Fustiñana.</p>
<p>Entre las facturas hay tres de músicos que son personas físicas. En ellas aparecen su DNI, su domicilio y su número de cuenta bancaria.</p>
<p><b>Redacta la resolución que responde a la solicitud.</b> Contesta: ¿en qué plazo debe resolverse? ¿Qué pasa si no se resuelve a tiempo?</p>`,
    solucion: `
<p><b>RESOLUCIÓN DE ALCALDÍA N.º …/2027</b></p>
<p><b>ANTECEDENTES</b></p>
<p>El 8 de marzo de 2027, D. Pablo Ezquerro Gil solicita copia de las facturas pagadas en 2026 por las fiestas patronales. Tres de las facturas corresponden a personas físicas e incluyen su DNI, domicilio y cuenta bancaria.</p>
<p><b>FUNDAMENTOS DE DERECHO</b></p>
<p>1. La Ley Foral 5/2018, de Transparencia, acceso a la información pública y buen gobierno, reconoce a todas las personas el derecho de acceso a la información pública, sin necesidad de motivar la solicitud. La información sobre el gasto público es de interés general.</p>
<p>2. Los datos identificativos y bancarios de las personas físicas son datos personales protegidos por el Reglamento (UE) 2016/679 y la Ley Orgánica 3/2018. Conocerlos no es necesario para la transparencia sobre el gasto, por lo que procede un acceso parcial, ocultando esos datos.</p>
<p><b>RESUELVO:</b></p>
<p>Primero. Estimar parcialmente la solicitud de D. Pablo Ezquerro Gil y facilitarle copia de las facturas pagadas en 2026 por las fiestas patronales.</p>
<p>Segundo. En las tres facturas emitidas por personas físicas se omitirán el DNI, el domicilio y el número de cuenta bancaria, y se mantendrán el concepto, la fecha y el importe.</p>
<p>Tercero. Facilitar la información por medios electrónicos, salvo que el solicitante haya pedido otro medio, y notificarle esta resolución.</p>
<p>Contra esta resolución puede interponerse, con carácter potestativo, reclamación ante el Consejo de Transparencia de Navarra en el plazo de un mes, o recurso contencioso-administrativo ante el órgano competente de esa jurisdicción en el plazo de dos meses, contados ambos desde el día siguiente al de su notificación.</p>
<p>Fustiñana, a … de … de 2027. EL ALCALDE.</p>
<p><b>Preguntas:</b> debe resolverse en <b>un mes</b> desde que la solicitud entra en el registro, ampliable un mes más si el volumen o la complejidad lo justifican, avisando al solicitante en los 10 primeros días (art. 41 de la Ley Foral 5/2018). Si no se resuelve a tiempo, la solicitud se entiende <b>estimada</b> (silencio positivo), salvo la información cuya denegación imponga una norma con rango de ley.</p>`,
    notas: `<p>La solución equilibra la transparencia y la protección de datos: dar acceso parcial ocultando los datos personales es mejor que denegarlo todo. En materia de acceso a la información, la reclamación ante el <b>Consejo de Transparencia de Navarra</b> sustituye a los recursos administrativos (art. 45 de la Ley Foral 5/2018). Recuerda que en la ley navarra el silencio es positivo, al contrario que en la ley estatal.</p>`,
    criterios: [
      'Identifica al solicitante, la fecha y lo que pide',
      'Cita la Ley Foral 5/2018',
      'Detecta los datos personales de los músicos',
      'Estima parcialmente y oculta el DNI, el domicilio y la cuenta',
      'Mantiene la información del gasto (concepto e importe)',
      'Recursos: reclamación ante el Consejo de Transparencia de Navarra o contencioso',
      'Plazo de 1 mes (ampliable a otro)',
      'Silencio positivo',
    ],
    revisar: [
      { txt: 'Solicitante: Pablo Ezquerro', re: 'ezquerro' },
      { txt: 'Fecha: 8 de marzo', re: '8 de marzo|08/03|8/3' },
      { txt: 'Ley Foral 5/2018', re: '5/2018|transparencia' },
      { txt: 'Estimación parcial / acceso parcial', re: 'parcial' },
      { txt: 'Protección de datos personales', re: 'datos personales|proteccion de datos' },
      { txt: 'Oculta el DNI', re: 'dni' },
      { txt: 'Oculta la cuenta bancaria', re: 'cuenta|bancari' },
      { txt: 'Reclamación ante el Consejo de Transparencia de Navarra', re: 'consejo de transparencia' },
      { txt: 'Recurso contencioso-administrativo', re: 'contencioso' },
      { txt: 'Plazo de un mes', re: '(un|1) mes' },
      { txt: 'Silencio estimatorio', re: 'estimad|positivo' },
    ],
  },
  {
    id: 'fus-sp10',
    titulo: 'Preguntas cortas: un contrato de menor cuantía',
    tipo: 'Preguntas cortas',
    temas: [14, 15],
    enunciado: `
<p>El Ayuntamiento quiere encargar el pintado de las aulas del colegio público durante el verano de 2027. Presupuesto recibido: 9.800 euros más IVA (21 %). El trabajo dura tres semanas y no se repite.</p>
<p><b>Contesta brevemente:</b></p>
<ol>
  <li>¿Puede tramitarse como contrato de menor cuantía? Razónalo con los límites de la ley foral.</li>
  <li>¿Qué trámites exige el contrato de menor cuantía?</li>
  <li>¿Cuál es el importe total con IVA?</li>
  <li>¿Cómo se publican las adjudicaciones de menor cuantía?</li>
  <li>Si la factura llega en noviembre de 2027, ¿a qué presupuesto se imputa el gasto?</li>
</ol>`,
    solucion: `
<p><b>1.</b> Sí. Los límites de la menor cuantía son <b>15.000 euros</b> de valor estimado para suministros y servicios y <b>40.000 euros</b> para obras (art. 81.1 de la Ley Foral 2/2018). El valor estimado <b>se calcula sin IVA</b>: 9.800 euros. Tanto si el pintado se trata como servicio de mantenimiento como si se trata como obra de conservación, queda por debajo del límite.</p>
<p><b>2.</b> Solo exige la <b>reserva de crédito</b> previa, si la normativa presupuestaria lo requiere, y la presentación de la <b>factura</b> (art. 81.2 de la Ley Foral 2/2018).</p>
<p><b>3.</b> 9.800 × 1,21 = <b>11.858 euros</b> (9.800 de base y 2.058 de IVA).</p>
<p><b>4.</b> En el Portal de Contratación de Navarra, <b>trimestralmente y de forma agregada</b> por empresa o profesional.</p>
<p><b>5.</b> Al presupuesto de <b>2027</b>: el gasto se ejecuta y se reconoce dentro del ejercicio, que coincide con el año natural.</p>`,
    notas: `<p>La trampa habitual es comparar el límite con el importe con IVA. El valor estimado siempre se calcula <b>sin IVA</b>. Tampoco se puede dividir un contrato para no superar el límite (fraccionamiento).</p>`,
    criterios: [
      'Da los límites: 15.000 € para servicios y suministros, 40.000 € para obras',
      'Compara el límite con el importe SIN IVA',
      'Concluye que sí puede ser de menor cuantía',
      'Trámites: reserva de crédito y factura',
      'Calcula bien el total: 11.858 €',
      'Publicación trimestral y agregada en el Portal de Contratación',
      'Imputa el gasto al presupuesto de 2027',
    ],
    revisar: [
      { txt: 'Límite de 15.000 euros', re: '15[.]?000' },
      { txt: 'Límite de 40.000 euros para obras', re: '40[.]?000' },
      { txt: 'Sin IVA', re: 'sin iva|iva excluido|excluido el iva|sin el iva' },
      { txt: 'Reserva de crédito', re: 'reserva de credito' },
      { txt: 'Factura', re: 'factura' },
      { txt: 'Total: 11.858 euros', re: '11[.]?858' },
      { txt: 'Publicación trimestral', re: 'trimestral' },
      { txt: 'Portal de Contratación', re: 'portal de contratacion' },
      { txt: 'Presupuesto de 2027', re: '2027' },
    ],
  },
  {
    id: 'fus-sp11',
    titulo: 'Preguntas cortas: casos de padrón en la ventanilla',
    tipo: 'Preguntas cortas',
    temas: [12, 7],
    enunciado: `
<p>Atiendes la ventanilla del Ayuntamiento. <b>Contesta brevemente qué haces en cada caso y por qué:</b></p>
<ol>
  <li>Un vecino que vivía en Cortes se muda a Fustiñana y pregunta si primero tiene que darse de baja en Cortes.</li>
  <li>Una madre separada, que tiene la guarda y custodia de su hijo de 10 años, quiere empadronarlo con ella. El padre vive en Tudela.</li>
  <li>Una persona sin hogar que vive habitualmente en el municipio quiere empadronarse.</li>
  <li>Una ciudadana extranjera pregunta si empadronarse le sirve como permiso de residencia.</li>
  <li>Un vecino pide el domicilio de otro vecino, porque le debe dinero.</li>
</ol>`,
    solucion: `
<p><b>1.</b> No. Basta con que solicite el <b>alta en Fustiñana</b>, el municipio de destino. Fustiñana lo comunica al INE, que avisa a Cortes, y allí se le da de baja sin más trámite (art. 70 del Reglamento de Población).</p>
<p><b>2.</b> Los menores no emancipados tienen la vecindad de los padres que tengan su <b>guarda y custodia</b>. La madre debe acreditarla (con el convenio regulador o la resolución judicial) e identificar al menor (DNI o libro de familia). Se empadrona al menor en el domicilio de la madre.</p>
<p><b>3.</b> Sí puede empadronarse: el padrón debe reflejar a todas las personas que viven en el municipio, aunque no tengan domicilio. La inscripción solo puede hacerse <b>tras ponerlo en conocimiento de los servicios sociales</b> competentes.</p>
<p><b>4.</b> No. La inscripción en el padrón <b>no prueba la residencia legal</b> en España ni da derechos que no reconozca la legislación de extranjería. Aun así, empadronarse es obligatorio para todo el que viva en el municipio.</p>
<p><b>5.</b> No se le facilita. Los datos del padrón solo se ceden a otras Administraciones que los necesiten para sus competencias, cuando el domicilio sea un dato relevante (art. 16.3 de la Ley 7/1985). Fuera de esos casos son <b>confidenciales</b> y están protegidos por la normativa de protección de datos. Para reclamar la deuda tendría que acudir al juzgado, que sí puede pedir el dato.</p>`,
    criterios: [
      'Caso 1: solo alta en el destino; baja automática a través del INE',
      'Caso 2: vecindad del progenitor con la guarda y custodia, acreditándola',
      'Caso 3: se empadrona, informando antes a los servicios sociales',
      'Caso 4: el padrón no prueba la residencia legal',
      'Caso 5: no se da el dato (protección de datos y cesiones limitadas)',
      'Respuestas breves, razonadas y bien escritas',
    ],
    revisar: [
      { txt: 'Caso 1: alta en el destino', re: 'alta' },
      { txt: 'Caso 1: interviene el INE', re: '\\bine\\b|instituto nacional de estadistica' },
      { txt: 'Caso 2: guarda y custodia', re: 'custodia' },
      { txt: 'Caso 3: servicios sociales', re: 'servicios sociales' },
      { txt: 'Caso 4: no prueba la residencia legal', re: 'residencia legal' },
      { txt: 'Caso 5: protección de datos o confidencialidad', re: 'proteccion de datos|confidencial|datos personales' },
    ],
  },
];
