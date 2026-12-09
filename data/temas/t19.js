// Tema 19 (Bloque II, tema 3). Concepto de documento, registro y archivo. Funciones del registro y del archivo.
// Clases de archivo y criterios de ordenación.
// Fuentes (texto consolidado del BOE a 9/12/2026): Ley 39/2015 (arts. 16, 17, 26, 27 y 31), RD 203/2021 y
// RD 1708/2011 (Sistema Español de Archivos). Los criterios de ordenación son conceptos de archivística general.

export default {
  esquema: `
<h3>El documento</h3>
<ul>
  <li><b>Documento de archivo</b> (art. 2.2.b RD 1708/2011): ejemplar <b>en cualquier soporte</b>, testimonio de las actividades y funciones de personas físicas o jurídicas, públicas o privadas.</li>
  <li><b>Documentos públicos administrativos</b> (art. 26 Ley 39/2015): los válidamente emitidos por los órganos de las Administraciones. Se emiten <b>por escrito y por medios electrónicos</b>, salvo que su naturaleza exija otra forma.</li>
  <li>Para ser válido, el documento electrónico debe tener: información en un soporte electrónico con formato identificable, <b>datos de identificación</b>, <b>referencia temporal</b> de su emisión, <b>metadatos mínimos</b> y las <b>firmas electrónicas</b> que correspondan (art. 26.2).</li>
  <li>No necesitan firma los documentos <b>meramente informativos</b> ni los que no forman parte de un expediente, aunque siempre hay que identificar su origen (art. 26.3).</li>
  <li><b>Copias auténticas</b> (art. 27): las expide un <b>funcionario habilitado</b> o una actuación automatizada. Las de documentos privados solo surten efectos administrativos. Valen en todas las Administraciones.</li>
</ul>

<h3>El registro (art. 16 Ley 39/2015)</h3>
<ul>
  <li>Cada Administración tiene un <b>Registro Electrónico General</b> donde se asienta <b>todo documento presentado o recibido</b>; también puede anotarse la salida de documentos oficiales.</li>
  <li>Los asientos siguen el <b>orden temporal</b> de entrada o salida. Cada asiento recoge: número, epígrafe, <b>fecha y hora</b>, interesado, órgano remitente y destinatario, y referencia al contenido.</li>
  <li>Se emite automáticamente un <b>recibo</b>: copia autenticada con fecha, hora y número de entrada.</li>
  <li><b>Dónde presentar documentos</b> (art. 16.4): registros electrónicos de cualquier Administración, <b>oficinas de Correos</b>, <b>representaciones diplomáticas y consulares</b>, <b>oficinas de asistencia en materia de registros</b> y donde digan otras normas.</li>
  <li>Lo presentado en papel se <b>digitaliza</b> en la oficina de asistencia y se <b>devuelve el original</b> al interesado, salvo excepciones (art. 16.5).</li>
  <li>El registro electrónico funciona <b>todos los días del año, las 24 horas</b>. Lo presentado en día inhábil cuenta como presentado <b>en la primera hora del primer día hábil siguiente</b> (art. 31.2).</li>
  <li>Las <b>oficinas de asistencia en materia de registros</b> son <b>órganos administrativos</b>: digitalizan, anotan en el registro y ayudan a identificarse y firmar (art. 40 RD 203/2021).</li>
</ul>

<h3>El archivo</h3>
<ul>
  <li>Cada Administración mantiene un <b>archivo electrónico único</b> con los documentos de los <b>procedimientos finalizados</b> (art. 17 Ley 39/2015).</li>
  <li>Formatos que garanticen <b>autenticidad, integridad y conservación</b>, con medidas del <b>Esquema Nacional de Seguridad</b>. Eliminar documentos exige autorización.</li>
  <li><b>Clases de archivo según el ciclo vital</b> (art. 8 RD 1708/2011): <b>de oficina o de gestión</b> → <b>central</b> (de cada ministerio) → <b>intermedio</b> → <b>histórico</b>.</li>
  <li><b>Oficina o gestión</b>: documentos en tramitación o de consulta continua. <b>Central</b>: tramitación terminada; coordina los de gestión. <b>Intermedio</b>: el de la AGE es el <b>Archivo General de la Administración</b>. <b>Histórico</b>: el de la AGE es el <b>Archivo Histórico Nacional</b>.</li>
  <li>Las eliminaciones y la conservación permanente requieren dictamen de la <b>Comisión Superior Calificadora de Documentos Administrativos</b>.</li>
</ul>

<h3>Criterios de ordenación</h3>
<ul>
  <li><b>Alfabético</b>: por nombres de personas, entidades o lugares, o por materias.</li>
  <li><b>Numérico</b>: por el número de expediente u otro número.</li>
  <li><b>Cronológico</b>: por fechas (año, mes y día).</li>
  <li><b>Alfanumérico</b>: combina letras y números. <b>Geográfico</b>: por lugares. <b>Por materias</b>: por asuntos.</li>
</ul>
`,
  claves: [
    { f: 'Documento de archivo', b: 'Ejemplar en cualquier soporte, testimonio de las actividades y funciones de personas físicas o jurídicas', r: 'Art. 2.2.b RD 1708/2011' },
    { f: 'Documentos públicos administrativos', b: 'Los válidamente emitidos por los órganos de las Administraciones Públicas', r: 'Art. 26.1 Ley 39/2015' },
    { f: 'Requisitos de validez del documento electrónico administrativo', b: 'Soporte y formato identificable, datos de identificación, referencia temporal, metadatos mínimos y firmas electrónicas', r: 'Art. 26.2 Ley 39/2015' },
    { f: 'Documentos electrónicos que no necesitan firma', b: 'Los meramente informativos y los que no forman parte de un expediente (identificando su origen)', r: 'Art. 26.3 Ley 39/2015' },
    { f: 'Efectos de las copias auténticas de documentos privados', b: 'Únicamente efectos administrativos', r: 'Art. 27.1 Ley 39/2015' },
    { f: 'Registro de cada Administración', b: 'Registro Electrónico General', r: 'Art. 16.1 Ley 39/2015' },
    { f: 'Lugares de presentación de documentos', b: 'Registros electrónicos de cualquier Administración, Correos, embajadas y consulados, oficinas de asistencia en materia de registros y los que fijen otras normas', r: 'Art. 16.4 Ley 39/2015' },
    { f: 'Qué pasa con el original en papel presentado en una oficina', b: 'Se digitaliza y se devuelve al interesado (salvo excepciones)', r: 'Art. 16.5 Ley 39/2015' },
    { f: 'Horario del registro electrónico', b: 'Todos los días del año, 24 horas', r: 'Art. 31.2.a Ley 39/2015' },
    { f: 'Presentación en día inhábil', b: 'Se entiende hecha en la primera hora del primer día hábil siguiente', r: 'Art. 31.2.b Ley 39/2015' },
    { f: 'Archivo de los procedimientos finalizados', b: 'Archivo electrónico único de cada Administración', r: 'Art. 17.1 Ley 39/2015' },
    { f: 'Clases de archivo según el ciclo vital', b: 'De oficina o gestión, central, intermedio e histórico', r: 'Art. 8 RD 1708/2011' },
    { f: 'Archivo intermedio de la AGE', b: 'El Archivo General de la Administración', r: 'Art. 11 RD 1708/2011' },
    { f: 'Archivo histórico de la AGE', b: 'El Archivo Histórico Nacional', r: 'Art. 12.2 RD 1708/2011' },
  ],
  preguntas: [
    { q: 'Según la Ley 39/2015, son documentos públicos administrativos:', o: ['Todos los que presentan los ciudadanos en el registro', 'Los válidamente emitidos por los órganos de las Administraciones Públicas', 'Solo los firmados por un Ministro', 'Los publicados en el BOE'], c: 1, e: 'Art. 26.1 Ley 39/2015: se entiende por documentos públicos administrativos los válidamente emitidos por los órganos de las Administraciones Públicas.', r: 'Art. 26.1 Ley 39/2015' },
    { q: 'Las Administraciones emitirán los documentos administrativos, como regla general:', o: ['En papel con firma manuscrita', 'Por escrito, a través de medios electrónicos', 'De forma verbal', 'En el formato que elija el interesado'], c: 1, e: 'Art. 26.1: emitirán los documentos administrativos por escrito, a través de medios electrónicos, a menos que su naturaleza exija otra forma más adecuada.', r: 'Art. 26.1 Ley 39/2015' },
    { q: '¿Cuál de los siguientes NO es un requisito de validez del documento electrónico administrativo según el art. 26.2?', o: ['Incorporar una referencia temporal del momento de su emisión', 'Incorporar los metadatos mínimos exigidos', 'Estar impreso y sellado', 'Disponer de datos de identificación que permitan su individualización'], c: 2, e: 'Art. 26.2: soporte electrónico con formato identificable, datos de identificación, referencia temporal, metadatos mínimos y firmas electrónicas. No exige que esté impreso.', r: 'Art. 26.2 Ley 39/2015' },
    { q: 'No requieren firma electrónica los documentos electrónicos emitidos por las Administraciones que:', o: ['Se publiquen con carácter meramente informativo', 'Sean resoluciones', 'Se notifiquen a los interesados', 'Contengan datos personales'], c: 0, e: 'Art. 26.3: no requerirán firma los que se publiquen con carácter meramente informativo, ni los que no formen parte de un expediente; en todo caso hay que identificar su origen.', r: 'Art. 26.3 Ley 39/2015' },
    { q: 'Las copias auténticas de documentos privados realizadas por la Administración surten efectos:', o: ['Plenos, en cualquier ámbito', 'Únicamente administrativos', 'Solo ante los tribunales', 'Solo en la Administración que las expidió'], c: 1, e: 'Art. 27.1 Ley 39/2015: las copias auténticas de documentos privados surten únicamente efectos administrativos.', r: 'Art. 27.1 Ley 39/2015' },
    { q: 'Según el art. 16 de la Ley 39/2015, cada Administración dispondrá de:', o: ['Un Registro General en papel', 'Un Registro Electrónico General', 'Un registro por cada órgano', 'Un registro auxiliar por provincia'], c: 1, e: 'Art. 16.1: cada Administración dispondrá de un Registro Electrónico General, en el que se hará el asiento de todo documento presentado o recibido.', r: 'Art. 16.1 Ley 39/2015' },
    { q: 'Los asientos del registro se anotan:', o: ['Por orden alfabético del interesado', 'Respetando el orden temporal de recepción o salida de los documentos', 'Por materias', 'Según la importancia del asunto'], c: 1, e: 'Art. 16.2: se anotarán respetando el orden temporal de recepción o salida de los documentos, e indicarán la fecha del día en que se produzcan.', r: 'Art. 16.2 Ley 39/2015' },
    { q: '¿Dónde NO pueden presentarse documentos dirigidos a las Administraciones según el art. 16.4 de la Ley 39/2015?', o: ['En las oficinas de Correos', 'En las oficinas consulares de España en el extranjero', 'En una oficina bancaria', 'En las oficinas de asistencia en materia de registros'], c: 2, e: 'Art. 16.4: registros electrónicos, Correos, representaciones diplomáticas y consulares, oficinas de asistencia en materia de registros y cualquier otro que establezcan las disposiciones vigentes. Las oficinas bancarias no figuran.', r: 'Art. 16.4 Ley 39/2015' },
    { q: 'Los documentos presentados en papel en una oficina de asistencia en materia de registros:', o: ['Se archivan en papel en la oficina', 'Se digitalizan y se devuelven los originales al interesado, salvo excepciones', 'Se remiten por correo al órgano destinatario', 'Se destruyen tras su registro'], c: 1, e: 'Art. 16.5: deberán ser digitalizados por la oficina para incorporarlos al expediente electrónico, devolviéndose los originales al interesado, salvo que la norma determine su custodia.', r: 'Art. 16.5 Ley 39/2015' },
    { q: 'El registro electrónico permite presentar documentos:', o: ['En horario de oficina', 'Los días hábiles de 9 a 14 horas', 'Todos los días del año durante las 24 horas', 'Solo de lunes a viernes'], c: 2, e: 'Art. 31.2.a Ley 39/2015: permitirá la presentación de documentos todos los días del año durante las veinticuatro horas.', r: 'Art. 31.2.a Ley 39/2015' },
    { q: 'A efectos de plazos en días hábiles, un documento presentado en el registro electrónico un domingo se entiende presentado:', o: ['Ese mismo domingo', 'En la primera hora del primer día hábil siguiente', 'Al final del primer día hábil siguiente', 'No se admite'], c: 1, e: 'Art. 31.2.b: la presentación en un día inhábil se entenderá realizada en la primera hora del primer día hábil siguiente, salvo que una norma permita expresamente la recepción en día inhábil.', r: 'Art. 31.2.b Ley 39/2015' },
    { q: 'Según el RD 203/2021, las Oficinas de asistencia en materia de registros de la AGE tienen naturaleza de:', o: ['Órgano administrativo', 'Organismo autónomo', 'Unidad sin entidad propia', 'Entidad pública empresarial'], c: 0, e: 'Art. 40.1 RD 203/2021: tienen naturaleza de órgano administrativo de acuerdo con el artículo 5 de la Ley 40/2015.', r: 'Art. 40.1 RD 203/2021' },
    { q: 'Los documentos electrónicos de los procedimientos finalizados se conservan en:', o: ['El archivo de cada unidad, sin requisitos', 'Un archivo electrónico único de cada Administración', 'El Registro Electrónico General', 'El Archivo Histórico Nacional'], c: 1, e: 'Art. 17.1 Ley 39/2015: cada Administración deberá mantener un archivo electrónico único de los documentos electrónicos que correspondan a procedimientos finalizados.', r: 'Art. 17.1 Ley 39/2015' },
    { q: 'Según el RD 1708/2011, los archivos de la AGE, atendiendo al ciclo vital de los documentos, se clasifican en:', o: ['Activos y pasivos', 'De oficina o gestión, centrales, intermedio e históricos', 'Públicos y privados', 'Físicos y electrónicos'], c: 1, e: 'Art. 8 RD 1708/2011: archivos de oficina o de gestión, archivos generales o centrales, archivo intermedio y archivos históricos.', r: 'Art. 8 RD 1708/2011' },
    { q: 'El archivo que custodia los documentos en fase de tramitación o sometidos a continua consulta es el:', o: ['Archivo de oficina o de gestión', 'Archivo central', 'Archivo intermedio', 'Archivo histórico'], c: 0, e: 'Art. 9 RD 1708/2011: los archivos de oficina o de gestión custodian los documentos en fase de tramitación o sometidos a continua utilización y consulta administrativa.', r: 'Art. 9 RD 1708/2011' },
    { q: 'Concluida su tramitación, los documentos del archivo de oficina se transfieren al:', o: ['Archivo histórico', 'Archivo central del departamento', 'Archivo intermedio directamente', 'Registro Electrónico General'], c: 1, e: 'Art. 9 RD 1708/2011: una vez concluida su tramitación serán objeto de transferencia al archivo central del Departamento respectivo.', r: 'Art. 9 RD 1708/2011' },
    { q: 'El archivo intermedio de la Administración General del Estado es:', o: ['El Archivo Histórico Nacional', 'El Archivo General de la Administración', 'El Archivo de la Corona de Aragón', 'El archivo central de cada ministerio'], c: 1, e: 'Art. 11 RD 1708/2011: el Archivo General de la Administración es el archivo intermedio de la AGE.', r: 'Art. 11 RD 1708/2011' },
    { q: 'Ejerce las funciones de archivo histórico de la Administración General del Estado:', o: ['El Archivo General de la Administración', 'El Archivo Histórico Nacional', 'El Archivo General de Simancas', 'La Biblioteca Nacional'], c: 1, e: 'Art. 12.2 RD 1708/2011: el Archivo Histórico Nacional ejerce las funciones de archivo histórico de la AGE.', r: 'Art. 12.2 RD 1708/2011' },
    { q: 'Las propuestas de eliminación de documentos de la AGE requieren dictamen de:', o: ['El Consejo de Estado', 'La Comisión Superior Calificadora de Documentos Administrativos', 'La Agencia Española de Protección de Datos', 'El Defensor del Pueblo'], c: 1, e: 'Art. 15.1 RD 1708/2011: las propuestas de eliminación o de conservación permanente se presentan para el dictamen preceptivo de la Comisión Superior Calificadora de Documentos Administrativos.', r: 'Art. 15.1 RD 1708/2011' },
    { q: 'Ordenar los expedientes por año, mes y día corresponde al criterio:', o: ['Alfabético', 'Numérico', 'Cronológico', 'Geográfico'], c: 2, e: 'La ordenación cronológica sigue las fechas de los documentos: año, mes y día.', r: 'Archivística' },
    { q: 'Ordenar la documentación por los apellidos de los interesados es un criterio:', o: ['Alfabético onomástico', 'Cronológico', 'Numérico', 'Por materias'], c: 0, e: 'La ordenación alfabética puede ser onomástica (por nombres de personas), toponímica (por lugares) o por materias.', r: 'Archivística' },
  ],
};
