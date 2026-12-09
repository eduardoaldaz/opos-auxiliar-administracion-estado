// Tema 20 (Bloque II, tema 4). Administración electrónica y servicios al ciudadano. La información administrativa.
// Páginas web públicas. Servicios telemáticos. Oficinas integradas. Ventanilla única empresarial. Punto de Acceso General.
// Fuentes (texto consolidado del BOE a 9/12/2026): Ley 39/2015 (arts. 12-14), Ley 40/2015 (arts. 38-39),
// RD 203/2021 (Reglamento de actuación y funcionamiento del sector público por medios electrónicos),
// RD 208/1996 (art. 10) y Ley 14/2013 de apoyo a los emprendedores (art. 13).

export default {
  esquema: `
<h3>Derecho y obligación de relacionarse electrónicamente (art. 14 Ley 39/2015)</h3>
<ul>
  <li>Las <b>personas físicas</b> pueden <b>elegir</b> en todo momento si se relacionan electrónicamente o no, y cambiar de opción, salvo que estén obligadas.</li>
  <li><b>Obligados</b> (art. 14.2): <b>personas jurídicas</b>; <b>entidades sin personalidad jurídica</b>; profesionales con <b>colegiación obligatoria</b> (en esa actividad, incluidos notarios y registradores); <b>representantes</b> de un obligado; y <b>empleados públicos</b> en los trámites por su condición de tales.</li>
  <li>La Administración debe <b>asistir</b> a quien no está obligado y lo pida, sobre todo en identificación y firma, registro y copias auténticas. Si no tiene medios, puede firmar por él un <b>funcionario habilitado</b>, con su consentimiento expreso (art. 12 Ley 39/2015; art. 30 RD 203/2021).</li>
</ul>

<h3>Portal y sede electrónica</h3>
<ul>
  <li><b>Portal de internet</b> (art. 39 Ley 40/2015): punto de acceso electrónico de una Administración que da acceso a la <b>información publicada</b> y, en su caso, a la sede electrónica.</li>
  <li><b>Sede electrónica</b> (art. 38 Ley 40/2015): <b>dirección electrónica</b> cuya titularidad es de una Administración u organismo. Su titular responde de la <b>integridad, veracidad y actualización</b> de la información y servicios.</li>
  <li>Las sedes se identifican con <b>certificados cualificados de autenticación de sitio web</b> (art. 18 RD 203/2021). Su creación se publica en el boletín oficial y en el directorio del PAGe (art. 10).</li>
  <li>Pueden crearse <b>sedes electrónicas asociadas</b>, que son sede a todos los efectos (art. 10.1 RD 203/2021).</li>
</ul>

<h3>Punto de Acceso General electrónico (PAGe)</h3>
<ul>
  <li>Derecho de las personas a comunicarse con la Administración a través de un PAG electrónico (art. 13.a Ley 39/2015).</li>
  <li>Cada Administración tiene su <b>PAGe</b>: da acceso a los servicios, trámites e información de todos sus órganos y organismos, y tiene una <b>sede electrónica</b> desde la que se llega a todas sus sedes (art. 7 RD 203/2021). El de la AGE es <b>administracion.gob.es</b>.</li>
  <li><b>Carpeta Ciudadana</b> (art. 8 RD 203/2021): el <b>área personalizada</b> del PAGe de la AGE. Permite seguir el estado de los expedientes y ver notificaciones y comunicaciones. Acceden el interesado, sus <b>representantes legales</b> y quien tenga un <b>poder general</b> inscrito en el Registro Electrónico de Apoderamientos.</li>
</ul>

<h3>Oficinas y ventanillas</h3>
<ul>
  <li><b>Oficinas integradas</b> de información y atención: creadas por <b>convenio</b> entre Administraciones para atender desde una sola oficina asuntos de varias (art. 10 RD 208/1996).</li>
  <li><b>Oficinas de asistencia en materia de registros</b>: digitalizan, registran y ayudan con la identificación y la firma (art. 40 RD 203/2021).</li>
  <li><b>Ventanilla única empresarial</b>: hoy, los <b>Puntos de Atención al Emprendedor (PAE)</b> (art. 13 Ley 14/2013): oficinas públicas y privadas, incluidas <b>notarías</b> y <b>registros mercantiles</b>, y puntos virtuales. Ayudan a crear empresas y usan el sistema <b>CIRCE</b>, con el <b>Documento Único Electrónico (DUE)</b>.</li>
</ul>

<h3>Identificación y firma</h3>
<ul>
  <li>El <b>código seguro de verificación (CSV)</b> permite comprobar la integridad de un documento <b>en la sede electrónica</b>, de forma directa y gratuita (art. 21 RD 203/2021).</li>
  <li>Las Administraciones pueden identificarse con un <b>sello electrónico</b> basado en certificado cualificado (art. 19 RD 203/2021).</li>
</ul>
`,
  claves: [
    { f: 'Obligados a relacionarse electrónicamente', b: 'Personas jurídicas, entidades sin personalidad, profesionales colegiados obligatorios, sus representantes y empleados públicos (por su condición)', r: 'Art. 14.2 Ley 39/2015' },
    { f: '¿Puede una persona física elegir el canal?', b: 'Sí, en todo momento, salvo que esté obligada; y puede cambiarlo', r: 'Art. 14.1 Ley 39/2015' },
    { f: 'Si un no obligado no tiene medios electrónicos para firmar', b: 'Puede firmar por él un funcionario habilitado, con su consentimiento expreso', r: 'Art. 12.2 Ley 39/2015; art. 30 RD 203/2021' },
    { f: 'Portal de internet', b: 'Punto de acceso electrónico que da acceso a la información publicada y, en su caso, a la sede electrónica', r: 'Art. 39 Ley 40/2015' },
    { f: 'Sede electrónica', b: 'Dirección electrónica de titularidad de una Administración; el titular responde de la integridad, veracidad y actualización', r: 'Art. 38 Ley 40/2015' },
    { f: 'Cómo se identifican las sedes electrónicas estatales', b: 'Con certificados cualificados de autenticación de sitio web', r: 'Art. 18.2 RD 203/2021' },
    { f: 'Punto de Acceso General electrónico de la AGE', b: 'administracion.gob.es: acceso a servicios, trámites e información, con sede electrónica que enlaza todas las sedes', r: 'Art. 7 RD 203/2021' },
    { f: 'Carpeta Ciudadana', b: 'Área personalizada del PAGe de la AGE: seguimiento de expedientes, notificaciones y comunicaciones', r: 'Art. 8 RD 203/2021' },
    { f: 'Quién puede acceder a la Carpeta Ciudadana de otra persona', b: 'Sus representantes legales y quien tenga un poder general inscrito en el Registro Electrónico de Apoderamientos', r: 'Art. 8.1 RD 203/2021' },
    { f: 'Oficinas integradas de información', b: 'Creadas por convenio entre Administraciones', r: 'Art. 10 RD 208/1996' },
    { f: 'Puntos de Atención al Emprendedor (PAE)', b: 'Oficinas públicas y privadas (notarías, registros mercantiles) y puntos virtuales para crear empresas, con CIRCE y el DUE', r: 'Art. 13 Ley 14/2013' },
    { f: 'Código seguro de verificación (CSV)', b: 'Permite comprobar la integridad del documento en la sede electrónica, de forma directa y gratuita', r: 'Art. 21 RD 203/2021' },
  ],
  preguntas: [
    { q: 'Según la Ley 39/2015, las personas físicas, salvo que estén obligadas:', o: ['Deben relacionarse siempre por medios electrónicos', 'Pueden elegir en todo momento si se comunican por medios electrónicos o no', 'Solo pueden relacionarse en papel', 'Deben elegir al inicio y no pueden cambiar'], c: 1, e: 'Art. 14.1: las personas físicas podrán elegir en todo momento si se comunican a través de medios electrónicos o no, y el medio elegido podrá modificarse en cualquier momento.', r: 'Art. 14.1 Ley 39/2015' },
    { q: '¿Cuál de los siguientes NO está obligado a relacionarse electrónicamente con las Administraciones según el art. 14.2 de la Ley 39/2015?', o: ['Una sociedad limitada', 'Una comunidad de bienes (entidad sin personalidad jurídica)', 'Una persona física que solicita una beca', 'Un abogado en el ejercicio de su profesión'], c: 2, e: 'Están obligados las personas jurídicas, las entidades sin personalidad jurídica, los profesionales con colegiación obligatoria en esa actividad, sus representantes y los empleados públicos por su condición. Una persona física, en general, puede elegir.', r: 'Art. 14.2 Ley 39/2015' },
    { q: 'Los empleados públicos están obligados a relacionarse electrónicamente con las Administraciones:', o: ['En todos sus trámites personales', 'En los trámites y actuaciones que realicen por razón de su condición de empleado público', 'Nunca', 'Solo si son funcionarios de carrera'], c: 1, e: 'Art. 14.2.e: los empleados de las Administraciones Públicas para los trámites y actuaciones que realicen con ellas por razón de su condición de empleado público.', r: 'Art. 14.2.e Ley 39/2015' },
    { q: 'Si un interesado no obligado no dispone de medios electrónicos para firmar, su firma puede realizarla:', o: ['Un familiar', 'Un funcionario público habilitado, con el consentimiento expreso del interesado', 'Cualquier empleado de la oficina', 'No es posible'], c: 1, e: 'Art. 12.2 Ley 39/2015 y art. 30 RD 203/2021: podrá realizarla un funcionario habilitado; el interesado debe identificarse y prestar su consentimiento expreso, que constará por escrito.', r: 'Art. 30 RD 203/2021' },
    { q: 'Según la Ley 40/2015, el punto de acceso electrónico de una Administración que permite acceder a la información publicada y, en su caso, a la sede electrónica es:', o: ['La sede electrónica', 'El portal de internet', 'La Carpeta Ciudadana', 'El registro electrónico'], c: 1, e: 'Art. 39 Ley 40/2015: se entiende por portal de internet el punto de acceso electrónico que permite el acceso a través de internet a la información publicada y, en su caso, a la sede electrónica.', r: 'Art. 39 Ley 40/2015' },
    { q: 'El titular de una sede electrónica es responsable de:', o: ['Solo la seguridad técnica', 'La integridad, veracidad y actualización de la información y los servicios', 'Únicamente el diseño gráfico', 'Nada, si la gestiona una empresa externa'], c: 1, e: 'Art. 38.2 Ley 40/2015: el establecimiento de una sede electrónica conlleva la responsabilidad del titular respecto de la integridad, veracidad y actualización de la información y los servicios.', r: 'Art. 38.2 Ley 40/2015' },
    { q: 'En el ámbito estatal, las sedes electrónicas se identifican mediante:', o: ['Un código QR', 'Certificados cualificados de autenticación de sitio web', 'El DNI electrónico del titular', 'Un sello de tinta'], c: 1, e: 'Art. 18.2 RD 203/2021: las sedes electrónicas y sedes asociadas se identificarán mediante certificados cualificados de autenticación de sitio web.', r: 'Art. 18.2 RD 203/2021' },
    { q: 'Una sede electrónica asociada:', o: ['No tiene validez jurídica', 'Tiene consideración de sede electrónica a todos los efectos', 'Solo puede contener información', 'Depende de una empresa privada'], c: 1, e: 'Art. 10.1 RD 203/2021: la sede electrónica asociada tendrá consideración de sede electrónica a todos los efectos.', r: 'Art. 10.1 RD 203/2021' },
    { q: 'El Punto de Acceso General electrónico (PAGe) de cada Administración:', o: ['Solo ofrece información turística', 'Facilita el acceso a los servicios, trámites e información de sus órganos y organismos', 'Sustituye a todas las sedes electrónicas', 'Solo es accesible para empresas'], c: 1, e: 'Art. 7.2 RD 203/2021: facilitará el acceso a los servicios, trámites e información de los órganos, organismos públicos y entidades de la Administración correspondiente.', r: 'Art. 7.2 RD 203/2021' },
    { q: 'La Carpeta Ciudadana es:', o: ['Un registro de funcionarios habilitados', 'El área personalizada de las personas interesadas en su relación con el sector público estatal', 'Un archivo en papel de cada ciudadano', 'Una aplicación de la Seguridad Social exclusivamente'], c: 1, e: 'Art. 8.1 RD 203/2021: la Carpeta Ciudadana es el área personalizada de las personas interesadas en su relación con el sector público estatal, accesible a través de la sede del PAGe de la AGE.', r: 'Art. 8 RD 203/2021' },
    { q: 'Además del interesado, puede acceder a su Carpeta Ciudadana:', o: ['Cualquier familiar directo', 'Quien tenga un poder general inscrito en el Registro Electrónico de Apoderamientos', 'Su empleador', 'Ningún otro sujeto'], c: 1, e: 'Art. 8.1 RD 203/2021: sus representantes legales y quien ostente un poder general otorgado por el interesado e inscrito en el Registro Electrónico de Apoderamientos.', r: 'Art. 8.1 RD 203/2021' },
    { q: 'Una funcionalidad de la Carpeta Ciudadana es:', o: ['Pagar impuestos de otros ciudadanos', 'El seguimiento del estado de tramitación de los procedimientos en que se es interesado', 'Modificar las bases de datos públicas', 'Votar en elecciones'], c: 1, e: 'Art. 8.2.a RD 203/2021: permitir el seguimiento del estado de tramitación de los procedimientos en que sea interesado.', r: 'Art. 8.2 RD 203/2021' },
    { q: 'Las oficinas integradas de información con participación de varias Administraciones se crean mediante:', o: ['Ley orgánica', 'Convenio de colaboración', 'Decreto autonómico exclusivamente', 'Contrato con una empresa'], c: 1, e: 'Art. 10 RD 208/1996: mediante convenio de colaboración podrá acordarse la creación de oficinas integradas de información con participación de varias Administraciones.', r: 'Art. 10 RD 208/1996' },
    { q: 'Los Puntos de Atención al Emprendedor (PAE) pueden ser:', o: ['Solo oficinas de la AGE', 'Oficinas de organismos públicos y privados, incluidas notarías y registros mercantiles, y puntos virtuales', 'Solo las cámaras de comercio', 'Solo oficinas bancarias'], c: 1, e: 'Art. 13.1 Ley 14/2013: serán oficinas pertenecientes a organismos públicos y privados, incluidas las notarías y los registros mercantiles, así como puntos virtuales de información y tramitación telemática.', r: 'Art. 13.1 Ley 14/2013' },
    { q: 'El sistema de tramitación telemática que utilizan los Puntos de Atención al Emprendedor es:', o: ['CIRCE', 'Cl@ve', 'SIR', 'LexNET'], c: 0, e: 'Art. 13.3 Ley 14/2013: utilizarán el sistema de tramitación telemática del Centro de Información y Red de Creación de Empresas (CIRCE), en el que se inicia el Documento Único Electrónico (DUE).', r: 'Art. 13.3 Ley 14/2013' },
    { q: 'El código seguro de verificación (CSV) permite:', o: ['Cifrar el correo electrónico', 'Comprobar la integridad de un documento en la sede electrónica de forma directa y gratuita', 'Pagar tasas', 'Identificar a los empleados públicos'], c: 1, e: 'Art. 21.1 RD 203/2021: permite en todo caso la comprobación de la integridad del documento en la sede electrónica mediante un procedimiento de verificación directo y gratuito.', r: 'Art. 21.1 RD 203/2021' },
    { q: 'Según la Ley 39/2015, las Administraciones asistirán en el uso de medios electrónicos especialmente en:', o: ['La redacción de recursos', 'La identificación y firma electrónica, la presentación en el registro electrónico general y la obtención de copias auténticas', 'La elección de abogado', 'El cálculo de impuestos'], c: 1, e: 'Art. 12.2 Ley 39/2015: especialmente en lo referente a la identificación y firma electrónica, presentación de solicitudes a través del registro electrónico general y obtención de copias auténticas.', r: 'Art. 12.2 Ley 39/2015' },
  ],
};
