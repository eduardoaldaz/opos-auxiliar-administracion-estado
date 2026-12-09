// Tema 27 (Bloque II, tema 11). Correo electrónico: Outlook 365. Conceptos elementales y funcionamiento. Crear, enviar,
// recibir, responder y reenviar mensajes. Reglas de mensaje. Libreta de direcciones. El entorno colaborativo:
// Teams y OneDrive.
// Fuente: ayuda oficial de Microsoft «Métodos abreviados de teclado de Outlook» (es-es), comprobada el 9/12/2026.

export default {
  esquema: `
<h3>Conceptos del correo electrónico</h3>
<ul>
  <li>Dirección: <b>usuario@dominio</b>. Protocolos: <b>SMTP</b> para enviar; <b>POP3</b> (descarga, normalmente borra del servidor) e <b>IMAP</b> (sincroniza, deja en el servidor) para recibir. En la empresa es habitual <b>Exchange</b>/Microsoft 365.</li>
  <li><b>Para</b>: destinatarios principales. <b>CC</b> (con copia): reciben copia y todos ven sus direcciones. <b>CCO</b> (con copia oculta): el resto de destinatarios <b>no ven</b> esas direcciones.</li>
  <li>Carpetas: Bandeja de entrada, Borradores, Elementos enviados, Elementos eliminados, <b>Correo no deseado</b>, Archivo y <b>Bandeja de salida</b> (mensajes pendientes de enviar).</li>
</ul>

<h3>Mensajes</h3>
<ul>
  <li><b>Responder</b>: solo al remitente. <b>Responder a todos</b>: al remitente y a todos los del Para y CC (nunca a los CCO). <b>Reenviar</b>: a otra persona, <b>con los datos adjuntos</b>; al responder los adjuntos no se incluyen.</li>
  <li>Opciones: <b>importancia</b> alta o baja, <b>confirmación de entrega y de lectura</b>, <b>retrasar la entrega</b> (programar el envío), marcar para seguimiento, categorías de colores, firma.</li>
  <li><b>Respuestas automáticas</b> (fuera de la oficina): Archivo › Respuestas automáticas.</li>
  <li>Atajos (Outlook clásico): <b>Ctrl+R</b> responder · <b>Ctrl+Mayús+R</b> responder a todos · <b>Ctrl+F</b> reenviar · <b>Ctrl+Mayús+M</b> nuevo mensaje desde cualquier vista (Ctrl+N en la vista Correo) · <b>Ctrl+Entrar</b> enviar.</li>
</ul>

<h3>Reglas y organización</h3>
<ul>
  <li><b>Reglas</b>: acciones automáticas sobre los mensajes que cumplen unas <b>condiciones</b> (remitente, asunto, palabras…), como mover a una carpeta, marcar o reenviar. Se crean en Inicio › Reglas › Administrar reglas y alertas, con sus <b>excepciones</b>.</li>
  <li><b>Pasos rápidos</b>: varias acciones con un clic. <b>Limpiar</b>: elimina mensajes redundantes de una conversación. <b>Archivar</b>: mueve a la carpeta Archivo.</li>
</ul>

<h3>Libreta de direcciones y contactos</h3>
<ul>
  <li><b>Libreta de direcciones</b>: reúne la <b>Lista global de direcciones</b> (la de la organización) y los <b>Contactos</b> personales.</li>
  <li><b>Grupo de contactos</b> (antes lista de distribución): un solo nombre para enviar a varias personas.</li>
  <li><b>Calendario</b>: citas (solo para uno), <b>reuniones</b> (con invitados, que pueden aceptar, rechazar o proponer nueva hora) y eventos de todo el día. Asistente para programación.</li>
</ul>

<h3>Entorno colaborativo</h3>
<ul>
  <li><b>Microsoft Teams</b>: <b>chat</b> (individual o de grupo), <b>equipos</b> divididos en <b>canales</b> (estándar, privados y compartidos), <b>reuniones</b> y videollamadas (compartir pantalla, grabar, transcribir), y archivos compartidos (que se guardan en SharePoint/OneDrive). Mencionar con <b>@nombre</b>.</li>
  <li><b>OneDrive</b>: almacenamiento personal en la nube. Archivos <b>a petición</b> (solo en línea / siempre disponibles). <b>Compartir</b> mediante vínculo, con permisos de <b>ver</b> o <b>editar</b>. <b>Coautoría</b>: varios editando a la vez. <b>Historial de versiones</b> y <b>papelera</b> propia.</li>
</ul>
`,
  claves: [
    { f: 'CC vs. CCO', b: 'CC: copia visible para todos; CCO: copia oculta, los demás no ven esas direcciones', r: 'Outlook 365' },
    { f: 'Responder a todos', b: 'Al remitente y a todos los del Para y CC (no a los CCO)', r: 'Outlook 365' },
    { f: '¿Qué ocurre con los adjuntos al reenviar y al responder?', b: 'Al reenviar se incluyen; al responder no', r: 'Outlook 365' },
    { f: 'Ctrl+Mayús+R en Outlook', b: 'Responder a todos', r: 'Atajos de Outlook (Microsoft)' },
    { f: 'Ctrl+F en Outlook', b: 'Reenviar el mensaje', r: 'Atajos de Outlook (Microsoft)' },
    { f: 'Ctrl+Mayús+M en Outlook', b: 'Nuevo mensaje desde cualquier vista', r: 'Atajos de Outlook (Microsoft)' },
    { f: 'Protocolo de envío de correo', b: 'SMTP (POP3 e IMAP son de recepción)', r: 'Correo electrónico' },
    { f: 'IMAP vs. POP3', b: 'IMAP sincroniza y deja los mensajes en el servidor; POP3 los descarga', r: 'Correo electrónico' },
    { f: 'Reglas de Outlook', b: 'Acciones automáticas sobre los mensajes que cumplen unas condiciones (con excepciones)', r: 'Outlook 365' },
    { f: 'Grupo de contactos', b: 'Un nombre que agrupa varias direcciones para enviar a todas a la vez', r: 'Outlook 365' },
    { f: 'Bandeja de salida', b: 'Mensajes pendientes de enviar', r: 'Outlook 365' },
    { f: 'Equipos de Teams', b: 'Se organizan en canales (estándar, privados y compartidos)', r: 'Microsoft Teams' },
    { f: 'Compartir un archivo de OneDrive', b: 'Con un vínculo, con permiso de ver o de editar', r: 'OneDrive' },
  ],
  preguntas: [
    { q: 'Si se quiere enviar un correo a varias personas sin que cada una vea las direcciones de las demás, se deben poner en:', o: ['Para', 'CC', 'CCO', 'Asunto'], c: 2, e: 'CCO (con copia oculta): los destinatarios no ven esas direcciones.', r: 'Outlook 365' },
    { q: 'Al pulsar «Responder a todos», el mensaje se envía:', o: ['Solo al remitente', 'Al remitente y a los destinatarios de Para y CC', 'A toda la libreta de direcciones', 'Al remitente y a los CCO'], c: 1, e: 'Responder a todos incluye al remitente y a los destinatarios visibles (Para y CC); los CCO no son visibles y no se incluyen.', r: 'Outlook 365' },
    { q: 'Si se quiere enviar a un compañero un correo recibido con su archivo adjunto, se debe usar:', o: ['Responder', 'Responder a todos', 'Reenviar', 'Archivar'], c: 2, e: 'Reenviar incluye los datos adjuntos; responder no los incluye.', r: 'Outlook 365' },
    { q: 'En Outlook, la combinación Ctrl+Mayús+R:', o: ['Responde a todos', 'Reenvía', 'Recupera un mensaje', 'Crea una regla'], c: 0, e: 'Ctrl+Mayús+R: Responder a todos.', r: 'Atajos de Outlook (Microsoft)' },
    { q: 'En Outlook, Ctrl+F sirve para:', o: ['Buscar en el mensaje', 'Reenviar el mensaje', 'Marcar para seguimiento', 'Cambiar la fuente'], c: 1, e: 'En Outlook, Ctrl+F reenvía el mensaje seleccionado.', r: 'Atajos de Outlook (Microsoft)' },
    { q: 'Para crear un mensaje nuevo desde cualquier vista de Outlook se pulsa:', o: ['Ctrl+Mayús+M', 'Ctrl+M', 'Alt+N', 'Ctrl+Mayús+C'], c: 0, e: 'Ctrl+Mayús+M crea un mensaje desde cualquier vista; Ctrl+N lo hace desde la vista Correo.', r: 'Atajos de Outlook (Microsoft)' },
    { q: 'El protocolo que se utiliza para enviar correo electrónico es:', o: ['POP3', 'IMAP', 'SMTP', 'HTTP'], c: 2, e: 'SMTP envía; POP3 e IMAP se usan para recibir.', r: 'Correo electrónico' },
    { q: 'El protocolo de recepción que mantiene los mensajes en el servidor y los sincroniza entre varios dispositivos es:', o: ['POP3', 'IMAP', 'SMTP', 'FTP'], c: 1, e: 'IMAP trabaja sobre el servidor y sincroniza; POP3 descarga los mensajes.', r: 'Correo electrónico' },
    { q: 'Los mensajes que se han dado a enviar pero aún no han salido se encuentran en:', o: ['Borradores', 'Bandeja de salida', 'Elementos enviados', 'Archivo'], c: 1, e: 'La Bandeja de salida contiene los mensajes pendientes de envío.', r: 'Outlook 365' },
    { q: 'Para que todos los correos de un remitente determinado se muevan automáticamente a una carpeta se crea:', o: ['Una firma', 'Una regla', 'Un grupo de contactos', 'Una categoría'], c: 1, e: 'Las reglas ejecutan acciones automáticas sobre los mensajes que cumplen condiciones.', r: 'Outlook 365' },
    { q: 'Para avisar automáticamente a quien escriba de que se está de vacaciones se configuran:', o: ['Las reglas de correo no deseado', 'Las respuestas automáticas', 'Los pasos rápidos', 'Las categorías'], c: 1, e: 'Archivo › Respuestas automáticas (fuera de la oficina).', r: 'Outlook 365' },
    { q: 'Un grupo de contactos en Outlook sirve para:', o: ['Bloquear remitentes', 'Enviar un mensaje a varias personas usando un solo nombre', 'Compartir el calendario', 'Crear carpetas'], c: 1, e: 'Agrupa varias direcciones bajo un nombre (antes, lista de distribución).', r: 'Outlook 365' },
    { q: 'La lista con las direcciones de todos los usuarios de la organización en Outlook se llama:', o: ['Contactos', 'Lista global de direcciones', 'Bandeja de entrada', 'Grupo de contactos'], c: 1, e: 'La Lista global de direcciones la mantiene la organización; Contactos es la lista personal.', r: 'Outlook 365' },
    { q: 'Para que un correo se envíe automáticamente al día siguiente a las 9:00 se usa la opción:', o: ['Importancia alta', 'Retrasar la entrega', 'Confirmación de lectura', 'Marcar para seguimiento'], c: 1, e: 'Opciones › Retrasar la entrega permite fijar cuándo se envía.', r: 'Outlook 365' },
    { q: 'En el calendario de Outlook, la diferencia entre una cita y una reunión es que:', o: ['La reunión es solo por la mañana', 'La reunión incluye a otros invitados', 'La cita siempre dura un día entero', 'No hay diferencia'], c: 1, e: 'La cita afecta solo al propio calendario; la reunión invita a otras personas, que pueden aceptar o rechazar.', r: 'Outlook 365' },
    { q: 'En Microsoft Teams, los equipos se organizan en:', o: ['Canales', 'Carpetas de correo', 'Hojas', 'Diapositivas'], c: 0, e: 'Cada equipo tiene canales (estándar, privados o compartidos) para organizar conversaciones y archivos.', r: 'Microsoft Teams' },
    { q: 'Para llamar la atención de un compañero concreto en un chat o canal de Teams se usa:', o: ['#nombre', '@nombre', '!nombre', '$nombre'], c: 1, e: 'La mención con @ notifica a la persona.', r: 'Microsoft Teams' },
    { q: 'Al compartir un archivo de OneDrive mediante un vínculo se puede elegir que los destinatarios:', o: ['Solo puedan ver o también editar', 'Se conviertan en propietarios', 'No puedan abrirlo', 'Lo reciban impreso'], c: 0, e: 'Los vínculos de uso compartido permiten dar permiso de vista o de edición.', r: 'OneDrive' },
    { q: 'La posibilidad de que varias personas editen el mismo documento de OneDrive a la vez se denomina:', o: ['Coautoría', 'Combinación de correspondencia', 'Sincronización selectiva', 'Control de cambios'], c: 0, e: 'La coautoría permite la edición simultánea de documentos guardados en la nube.', r: 'OneDrive' },
  ],
};
