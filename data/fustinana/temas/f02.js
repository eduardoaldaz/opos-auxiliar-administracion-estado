// Tema 2. Ley 39/2015, de 1 de octubre, del Procedimiento Administrativo Común de las Administraciones Públicas
// (completa). Preguntas propias más las del temario AGE sobre la misma ley (reutiliza).

export default {
  esquema: `
<h3>Estructura de la ley</h3>
<table class="tabla">
  <tr><th>Título</th><th>Contenido</th></tr>
  <tr><td>Preliminar (arts. 1-2)</td><td>Objeto y ámbito de aplicación</td></tr>
  <tr><td>I (arts. 3-12)</td><td>Los interesados: capacidad, representación, identificación y firma</td></tr>
  <tr><td>II (arts. 13-33)</td><td>Actividad de las Administraciones: derechos, lengua, registros, archivo, obligación de resolver, silencio, términos y plazos</td></tr>
  <tr><td>III (arts. 34-52)</td><td>Actos administrativos: requisitos, eficacia, notificación, nulidad y anulabilidad</td></tr>
  <tr><td>IV (arts. 53-105)</td><td>Procedimiento común: iniciación, ordenación, instrucción, finalización, tramitación simplificada y ejecución</td></tr>
  <tr><td>V (arts. 106-126)</td><td>Revisión de oficio y recursos administrativos</td></tr>
  <tr><td>VI (arts. 127-133)</td><td>Iniciativa legislativa y potestad reglamentaria</td></tr>
</table>

<h3>Interesados</h3>
<ul>
  <li><b>Capacidad de obrar</b> (art. 3): la de las normas civiles; también los <b>menores</b> para los derechos que puedan ejercer sin sus padres o tutores, y los grupos sin personalidad cuando una ley lo declare.</li>
  <li><b>Interesados</b> (art. 4): quienes promueven el procedimiento; quienes tienen derechos que pueden resultar afectados; y quienes tienen intereses legítimos afectados y se personan antes de la resolución definitiva.</li>
  <li><b>Representación</b> (art. 5): para los actos de trámite se presume; para solicitar, desistir o renunciar hay que <b>acreditarla</b>.</li>
  <li><b>Obligados a relacionarse electrónicamente</b> (art. 14.2): personas jurídicas, entidades sin personalidad, profesionales colegiados, representantes de los anteriores y empleados públicos en sus trámites como tales.</li>
</ul>

<h3>Actividad administrativa</h3>
<ul>
  <li><b>Obligación de resolver</b> (art. 21): siempre hay que dictar resolución expresa. Plazo máximo de <b>6 meses</b>, salvo ley o norma europea; si no se fija, <b>3 meses</b>.</li>
  <li><b>Silencio</b> (arts. 24-25):
    <ul>
      <li>A solicitud del interesado, por regla general es <b>estimatorio</b>. Es desestimatorio en el derecho de petición, en las facultades sobre el dominio público o el servicio público, en el medio ambiente, en la responsabilidad patrimonial y en la impugnación de actos.</li>
      <li>De oficio: si el procedimiento podía dar derechos, desestimación; si es sancionador o de gravamen, <b>caducidad</b>.</li>
    </ul>
  </li>
  <li><b>Plazos</b> (art. 30): por días, son <b>hábiles</b> (se excluyen sábados, domingos y festivos); por meses o años, de fecha a fecha. Se puede ampliar hasta la <b>mitad</b> (art. 32).</li>
  <li><b>Registro electrónico</b> (art. 31): abierto las 24 horas; lo presentado en día inhábil se entiende presentado a la primera hora del siguiente día hábil.</li>
</ul>

<h3>Actos y notificaciones</h3>
<ul>
  <li>Los actos son válidos y eficaces <b>desde que se dictan</b>, salvo que se diga otra cosa (art. 39).</li>
  <li><b>Notificación</b> (arts. 40-44):
    <ul>
      <li>Se cursa en <b>10 días</b> e incluye el texto íntegro, si es definitivo o no, y los recursos.</li>
      <li>En papel: si no está el interesado, puede recogerla cualquier persona <b>mayor de 14 años</b> que esté en el domicilio. Si no hay nadie, se hace un <b>segundo intento</b> dentro de los 3 días siguientes, en una hora distinta.</li>
      <li>La electrónica se entiende <b>rechazada a los 10 días naturales</b> sin acceder a ella.</li>
      <li>Si se desconoce al interesado o no se le puede notificar, anuncio en el <b>BOE</b>.</li>
    </ul>
  </li>
  <li><b>Nulidad</b> (art. 47): lesión de derechos susceptibles de amparo, incompetencia manifiesta por materia o territorio, contenido imposible, actos constitutivos de delito, prescindir total y absolutamente del procedimiento… <b>Anulabilidad</b> (art. 48): cualquier otra infracción, incluida la <b>desviación de poder</b>.</li>
</ul>

<h3>Procedimiento</h3>
<ul>
  <li><b>Iniciación</b>: de oficio (por propia iniciativa, por orden superior, por petición razonada o por denuncia) o a solicitud del interesado. <b>Subsanación</b>: 10 días (art. 68). <b>Declaración responsable</b> y comunicación (art. 69).</li>
  <li><b>Medidas provisionales</b> (art. 56). <b>Acumulación</b> de procedimientos con identidad sustancial (art. 57).</li>
  <li><b>Instrucción</b>:
    <ul>
      <li>Trámites del interesado: <b>10 días</b> (art. 73).</li>
      <li><b>Prueba</b>: entre 10 y 30 días (art. 77).</li>
      <li>Informes: 10 días (art. 80).</li>
      <li><b>Audiencia</b>: entre 10 y 15 días (art. 82).</li>
      <li><b>Información pública</b>: al menos 20 días (art. 83).</li>
    </ul>
  </li>
  <li><b>Terminación</b> (art. 84): resolución, desistimiento, renuncia, caducidad o imposibilidad material. Actuaciones complementarias: en 15 días como máximo (art. 87).</li>
  <li><b>Caducidad</b> por paralización imputable al interesado: se le advierte y, pasados <b>3 meses</b>, se archiva (art. 95).</li>
  <li><b>Tramitación simplificada</b> (art. 96): se resuelve en <b>30 días</b>.</li>
</ul>

<h3>Revisión y recursos</h3>
<ul>
  <li><b>Revisión de oficio</b> de actos nulos, con dictamen favorable del Consejo de Estado u órgano autonómico equivalente (en Navarra, el Consejo de Navarra). <b>Lesividad</b> de actos anulables: en 4 años.</li>
  <li><b>Alzada</b>: contra actos que no ponen fin a la vía administrativa; 1 mes para interponerla y 3 meses para resolverla.</li>
  <li><b>Reposición</b>, potestativa: contra actos que ponen fin a la vía; 1 mes para interponerla y 1 mes para resolverla.</li>
  <li><b>Extraordinario de revisión</b>: 4 años si se trata de un error de hecho; 3 meses en los demás casos.</li>
  <li><b>Suspensión</b>: el recurso no suspende la ejecución, salvo decisión motivada. Si se pide la suspensión y no se resuelve en <b>1 mes</b>, queda suspendida (art. 117).</li>
  <li><b>Error en la calificación</b> del recurso: no impide tramitarlo si se deduce su verdadero carácter (art. 115).</li>
</ul>
<p>En las entidades locales de Navarra, además, cabe el <b>recurso de alzada ante el Tribunal Administrativo de Navarra</b>, regulado en la Ley Foral 6/1990 (tema 5).</p>
`,
  claves: [
    { f: 'Quiénes están obligados a relacionarse electrónicamente con la Administración', b: 'Personas jurídicas, entidades sin personalidad, profesionales colegiados, sus representantes y empleados públicos (en esos trámites)', r: 'Art. 14.2 Ley 39/2015' },
    { f: 'Para qué actos hay que acreditar la representación', b: 'Para formular solicitudes, presentar declaraciones responsables, interponer recursos, desistir y renunciar; para los actos de trámite se presume', r: 'Art. 5.3 Ley 39/2015' },
    { f: 'Notificación en papel sin nadie en el domicilio', b: 'Puede recogerla cualquier persona mayor de 14 años; si no hay nadie, segundo intento en los 3 días siguientes, en hora distinta', r: 'Art. 42.2 Ley 39/2015' },
    { f: 'Plazo del periodo de prueba', b: 'Entre 10 y 30 días', r: 'Art. 77.2 Ley 39/2015' },
    { f: 'Caducidad por causa del interesado', b: 'Se le advierte y, pasados 3 meses de paralización, se archiva', r: 'Art. 95.1 Ley 39/2015' },
    { f: 'Plazo de resolución en la tramitación simplificada', b: '30 días desde que se notifica el acuerdo de tramitación simplificada', r: 'Art. 96.6 Ley 39/2015' },
    { f: 'Suspensión automática de un acto recurrido', b: 'Si se pide la suspensión y no se resuelve en 1 mes', r: 'Art. 117.3 Ley 39/2015' },
    { f: 'Efectos de los actos administrativos', b: 'Son válidos y producen efectos desde la fecha en que se dictan, salvo que se disponga otra cosa', r: 'Art. 39.1 Ley 39/2015' },
  ],
  preguntas: [
    { q: 'Según la Ley 39/2015, tienen capacidad de obrar ante las Administraciones Públicas los menores de edad:', o: ['Nunca, porque siempre deben actuar por medio de sus padres o tutores', 'Para los derechos e intereses que el ordenamiento les permita ejercer sin asistencia de sus padres o tutores', 'Solo a partir de los 16 años cumplidos y para cualquier tipo de trámite', 'Solo si están emancipados o han obtenido el beneficio de la mayoría de edad'], c: 1, e: 'Art. 3.b Ley 39/2015.', r: 'Art. 3 Ley 39/2015' },
    { q: 'Según la Ley 39/2015, se consideran interesados en el procedimiento:', o: ['Solo quienes lo promuevan como titulares de derechos o intereses legítimos', 'Quienes lo promuevan, quienes tengan derechos afectados y quienes con intereses legítimos se personen antes de resolver', 'Cualquier ciudadano que lo solicite, aunque no tenga derechos ni intereses afectados', 'Solo quienes tengan derechos que puedan resultar afectados por la resolución'], c: 1, e: 'Art. 4.1 Ley 39/2015.', r: 'Art. 4 Ley 39/2015' },
    { q: 'Para los actos y gestiones de mero trámite, la representación:', o: ['Debe acreditarse ante notario', 'Se presume', 'Debe acreditarse por apoderamiento apud acta', 'No se admite'], c: 1, e: 'Art. 5.3 Ley 39/2015. Para solicitar, recurrir, desistir o renunciar sí hay que acreditarla.', r: 'Art. 5 Ley 39/2015' },
    { q: 'NO está obligado a relacionarse electrónicamente con las Administraciones Públicas:', o: ['Una persona jurídica', 'Un profesional colegiado en el ejercicio de su actividad profesional', 'Una persona física que no ejerza actividad profesional colegiada', 'Una entidad sin personalidad jurídica'], c: 2, e: 'Art. 14 Ley 39/2015: las personas físicas pueden elegir, salvo que estén obligadas.', r: 'Art. 14 Ley 39/2015' },
    { q: 'Los documentos presentados en un registro electrónico en día inhábil se entienden presentados:', o: ['En ese mismo día', 'En la primera hora del primer día hábil siguiente', 'El último día hábil anterior', 'No se admiten'], c: 1, e: 'Art. 31.2.b Ley 39/2015.', r: 'Art. 31 Ley 39/2015' },
    { q: 'En los procedimientos iniciados de oficio en los que la Administración ejercite potestades sancionadoras, el vencimiento del plazo sin resolución produce:', o: ['El silencio positivo', 'La caducidad', 'La prescripción automática de la infracción', 'La suspensión'], c: 1, e: 'Art. 25.1.b Ley 39/2015. La caducidad no produce por sí sola la prescripción.', r: 'Art. 25 Ley 39/2015' },
    { q: 'Los actos de las Administraciones Públicas sujetos al Derecho Administrativo:', o: ['Se presumen válidos y producen efectos desde que se dictan, salvo que se disponga otra cosa', 'Solo son válidos y eficaces una vez publicados en el boletín oficial correspondiente', 'Producen efectos a los diez días de su notificación, salvo urgencia declarada', 'Solo producen efectos cuando el interesado manifiesta su conformidad expresa'], c: 0, e: 'Arts. 39.1 Ley 39/2015.', r: 'Art. 39 Ley 39/2015' },
    { q: 'Si en una notificación en papel el interesado no se encuentra en el domicilio, podrá hacerse cargo de ella:', o: ['Cualquier vecino del inmueble que acepte recogerla y firme el acuse', 'Cualquier persona mayor de catorce años que esté en el domicilio y haga constar su identidad', 'Solo un familiar mayor de edad que acredite el parentesco con el interesado', 'Nadie; la notificación debe entregarse siempre en mano al propio interesado'], c: 1, e: 'Art. 42.2 Ley 39/2015.', r: 'Art. 42 Ley 39/2015' },
    { q: 'Si en el primer intento de notificación en papel nadie se hace cargo de ella, se repetirá:', o: ['Al día siguiente a la misma hora', 'Una sola vez y en una hora distinta dentro de los tres días siguientes', 'Pasado un mes', 'No se repite; se publica en el BOE'], c: 1, e: 'Art. 42.2 Ley 39/2015.', r: 'Art. 42 Ley 39/2015' },
    { q: 'Cuando los interesados en un procedimiento sean desconocidos o no se haya podido practicar la notificación, esta se hará por medio de un anuncio en:', o: ['El tablón de anuncios municipal únicamente', 'El Boletín Oficial del Estado', 'Un periódico de difusión nacional', 'El Boletín Oficial de Navarra únicamente'], c: 1, e: 'Art. 44 Ley 39/2015.', r: 'Art. 44 Ley 39/2015' },
    { q: 'El procedimiento iniciado de oficio puede tener su origen en:', o: ['Solo la propia iniciativa del órgano competente para resolver', 'La propia iniciativa, la orden superior, la petición razonada de otros órganos o la denuncia', 'Solo la denuncia de un particular presentada en el registro', 'La solicitud del interesado, una vez admitida a trámite'], c: 1, e: 'Art. 58 Ley 39/2015.', r: 'Art. 58 Ley 39/2015' },
    { q: 'La presentación de una denuncia:', o: ['Confiere por sí sola la condición de interesado', 'No confiere por sí sola la condición de interesado en el procedimiento', 'Obliga siempre a iniciar el procedimiento', 'Debe hacerse ante notario'], c: 1, e: 'Art. 62.5 Ley 39/2015.', r: 'Art. 62 Ley 39/2015' },
    { q: 'El documento suscrito por el interesado en el que manifiesta, bajo su responsabilidad, que cumple los requisitos para ejercer un derecho o una actividad es:', o: ['La comunicación previa', 'La declaración responsable', 'La solicitud de licencia', 'El recurso de alzada'], c: 1, e: 'Art. 69.1 Ley 39/2015.', r: 'Art. 69 Ley 39/2015' },
    { q: 'Salvo que la norma fije otro plazo, los trámites que deben cumplimentar los interesados se realizarán en el plazo de:', o: ['Cinco días', 'Diez días', 'Quince días', 'Un mes'], c: 1, e: 'Art. 73.1 Ley 39/2015.', r: 'Art. 73 Ley 39/2015' },
    { q: 'El periodo de prueba en el procedimiento administrativo tendrá una duración:', o: ['De cinco a diez días', 'No inferior a diez días ni superior a treinta', 'De un mes exacto', 'De quince a cuarenta y cinco días'], c: 1, e: 'Art. 77.2 Ley 39/2015.', r: 'Art. 77 Ley 39/2015' },
    { q: 'NO es una forma de terminación del procedimiento según el artículo 84 de la Ley 39/2015:', o: ['La resolución', 'El desistimiento', 'La renuncia', 'La prescripción del acto'], c: 3, e: 'Art. 84 Ley 39/2015: resolución, desistimiento, renuncia al derecho, caducidad e imposibilidad material de continuarlo por causas sobrevenidas.', r: 'Art. 84 Ley 39/2015' },
    { q: 'En los procedimientos iniciados a solicitud del interesado, si se paralizan por causa imputable a este, la Administración le advertirá de que se producirá la caducidad transcurridos:', o: ['Un mes', 'Dos meses', 'Tres meses', 'Seis meses'], c: 2, e: 'Art. 95.1 Ley 39/2015.', r: 'Art. 95 Ley 39/2015' },
    { q: 'Los procedimientos tramitados de manera simplificada deben resolverse, salvo que reste menos para su tramitación ordinaria, en:', o: ['Diez días', 'Quince días', 'Treinta días', 'Tres meses'], c: 2, e: 'Art. 96.6 Ley 39/2015.', r: 'Art. 96 Ley 39/2015' },
    { q: 'Si se solicita la suspensión de la ejecución del acto recurrido y no se resuelve en el plazo de un mes desde que la solicitud entra en el registro:', o: ['Se entiende denegada', 'Se entiende suspendida la ejecución', 'Se archiva el recurso', 'El acto se anula'], c: 1, e: 'Art. 117.3 Ley 39/2015.', r: 'Art. 117 Ley 39/2015' },
    { q: 'El error o la ausencia de la calificación del recurso por parte del recurrente:', o: ['Determina su inadmisión por defecto formal insubsanable', 'No impide su tramitación si se deduce su verdadero carácter', 'Obliga al recurrente a presentarlo de nuevo en un plazo de diez días', 'Supone el desistimiento del recurso y el archivo de las actuaciones'], c: 1, e: 'Art. 115.2 Ley 39/2015.', r: 'Art. 115 Ley 39/2015' },
    { q: 'Cuando en la resolución de un recurso hayan de tenerse en cuenta nuevos hechos o documentos, se dará a los interesados un plazo para alegaciones:', o: ['De cinco días', 'No inferior a diez días ni superior a quince', 'De un mes', 'De veinte días'], c: 1, e: 'Art. 118.1 Ley 39/2015.', r: 'Art. 118 Ley 39/2015' },
    { q: 'La iniciativa legislativa y la potestad reglamentaria de las Administraciones se regulan en el título de la Ley 39/2015:', o: ['III', 'IV', 'V', 'VI'], c: 3, e: 'Título VI, arts. 127-133.', r: 'Título VI Ley 39/2015' },
  ],
  reutiliza: ['t11-p0', 't11-p1', 't11-p2', 't11-p3', 't11-p4', 't11-p5', 't11-p6', 't11-p7', 't11-p8', 't11-p9', 't11-p10', 't11-p11', 't11-p12', 't11-p13', 't11-p14', 't11-p15', 't11-p16', 't11-p17', 't11-p18', 't11-p19', 't11-p20', 't11-p21', 't11-p22', 't11-p23', 't11-p27'],
  reutilizaClaves: ['t11-k0', 't11-k1', 't11-k2', 't11-k3', 't11-k4', 't11-k5', 't11-k6', 't11-k7', 't11-k8', 't11-k9', 't11-k10', 't11-k12'],
};
