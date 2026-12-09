// Tema 22 (Bloque II, tema 6). Introducción al sistema operativo: el entorno Windows 11. Ventanas, iconos,
// menús contextuales, cuadros de diálogo. El escritorio y sus elementos. El menú Inicio.
// Fuente: ayuda oficial de Microsoft «Métodos abreviados de teclado de Windows» (es-es), comprobada el 9/12/2026.

export default {
  esquema: `
<h3>El escritorio y sus elementos</h3>
<ul>
  <li><b>Escritorio</b>: la pantalla principal, con iconos y accesos directos. Por defecto tiene la <b>Papelera de reciclaje</b>.</li>
  <li><b>Barra de tareas</b>: abajo, con los iconos <b>centrados</b> en Windows 11. Contiene el botón Inicio, la búsqueda, la Vista de tareas, los programas anclados y los abiertos.</li>
  <li><b>Área de notificación</b> (a la derecha): hora, red, volumen, batería, iconos ocultos.</li>
  <li><b>Acceso directo</b>: icono con una flecha que apunta a un archivo, carpeta o programa. Si se borra, el original no se borra.</li>
</ul>

<h3>Menú Inicio</h3>
<ul>
  <li>Se abre con la <b>tecla Windows</b> o el botón Inicio. Muestra las aplicaciones <b>ancladas</b>, la lista de todas las aplicaciones y las <b>recomendaciones</b> (archivos recientes), además del botón de inicio/apagado.</li>
  <li>Desde Inicio se puede <b>anclar</b> o desanclar apps, tanto en Inicio como en la barra de tareas.</li>
</ul>

<h3>Ventanas y cuadros de diálogo</h3>
<ul>
  <li><b>Ventana</b>: barra de título con los botones <b>minimizar</b>, <b>maximizar/restaurar</b> y <b>cerrar</b>; barras de desplazamiento.</li>
  <li><b>Diseños de ajuste</b> (Win+Z o pasar el ratón por el botón maximizar): colocan varias ventanas en pantalla.</li>
  <li><b>Cuadro de diálogo</b>: ventana que pide datos o confirmación (Aceptar, Cancelar…). Si es <b>modal</b>, hay que cerrarlo antes de seguir en la ventana principal.</li>
  <li><b>Menú contextual</b>: aparece con el <b>clic derecho</b> y muestra las opciones del elemento señalado. En Windows 11 es más corto; «Mostrar más opciones» abre el menú clásico.</li>
</ul>

<h3>Atajos de teclado de Windows 11 (los más preguntados)</h3>
<ul>
  <li><b>Win+D</b>: mostrar y ocultar el escritorio. <b>Win+E</b>: Explorador de archivos. <b>Win+L</b>: bloquear el equipo. <b>Win+I</b>: Configuración.</li>
  <li><b>Win+A</b>: configuración rápida (Centro de actividades). <b>Win+N</b>: notificaciones y calendario. <b>Win+W</b>: widgets.</li>
  <li><b>Win+V</b>: historial del Portapapeles (hay que activarlo). <b>Win+Mayús+S</b>: captura de una zona de la pantalla (Recortes).</li>
  <li><b>Win+Tab</b>: Vista de tareas. <b>Win+Ctrl+D</b>: nuevo escritorio virtual. <b>Win+Z</b>: diseños de ajuste.</li>
  <li><b>Win+R</b>: Ejecutar. <b>Win+X</b>: menú de vínculo rápido. <b>Win+.</b> (punto): panel de emojis.</li>
  <li><b>Alt+Tab</b>: cambiar de ventana. <b>Alt+F4</b>: cerrar la ventana activa. <b>Ctrl+Mayús+Esc</b>: Administrador de tareas.</li>
</ul>

<h3>Configuración</h3>
<ul>
  <li>La app <b>Configuración</b> (Win+I) agrupa Sistema, Bluetooth y dispositivos, Red e Internet, Personalización, Aplicaciones, Cuentas, Hora e idioma, Accesibilidad, Privacidad y seguridad y <b>Windows Update</b>. El Panel de control clásico sigue existiendo para algunas opciones.</li>
</ul>
<h3>Detalles que caen en el examen</h3>
<ul>
  <li>Más atajos con la tecla Windows: <b>Win+A</b> Configuración rápida · <b>Win+N</b> notificaciones y calendario · <b>Win+W</b> Widgets · <b>Win+X</b> menú de vínculo rápido (botón derecho de Inicio) · <b>Win+.</b> emojis · <b>Win+H</b> dictado · <b>Win+P</b> modos de proyección · <b>Win+Impr Pant</b> captura completa guardada en Imágenes › Capturas de pantalla · <b>Win+Ctrl+Flechas</b> cambiar de escritorio virtual · <b>Win+Ctrl+F4</b> cerrar el escritorio virtual · <b>Win+Ctrl+Q</b> Asistencia rápida.</li>
  <li><b>Ctrl+Alt+Supr</b> abre la pantalla de seguridad: Bloquear, Cambiar de usuario, Cerrar sesión, Cambiar una contraseña y Administrador de tareas.</li>
  <li><b>Administrador de tareas</b> (Windows 11): Procesos, Rendimiento, Historial de aplicaciones, Aplicaciones de arranque, Usuarios, Detalles y Servicios. Permite finalizar tareas y desactivar programas al inicio.</li>
  <li><b>Configuración › Personalización</b>: Fondo, Colores (modo claro u oscuro), Temas, Pantalla de bloqueo, Inicio, Barra de tareas, Fuentes… La <b>resolución</b> está en <b>Sistema › Pantalla</b>.</li>
  <li><b>Widgets</b>: panel con tarjetas dinámicas (tiempo, noticias, calendario). <b>Escritorios virtuales</b>: organizar las ventanas en espacios separados. <b>Plug and Play</b>: reconoce y configura un dispositivo al conectarlo, sin instalarlo a mano.</li>
  <li>Sistema de archivos estándar: <b>NTFS</b> (FAT32 no admite archivos de más de 4 GB). <b>regedit</b>: Editor del Registro. <b>certmgr.msc</b>: certificados del usuario. <b>BitLocker</b>: cifra unidades. <b>Windows Hello</b>: entrar con PIN, cara o huella. <b>Seguridad de Windows</b> (Microsoft Defender): antivirus integrado.</li>
  <li><b>Asistencia rápida</b>: deja que un técnico vea o controle el equipo a distancia mediante un código.</li>
</ul>
`,
  claves: [
    { f: 'Win+D', b: 'Mostrar y ocultar el escritorio', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Win+E', b: 'Abrir el Explorador de archivos', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Win+L', b: 'Bloquear el equipo', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Win+I', b: 'Abrir Configuración', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Win+V', b: 'Historial del Portapapeles', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Win+Mayús+S', b: 'Capturar una zona de la pantalla (Recortes)', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Win+Tab', b: 'Vista de tareas', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Win+Z', b: 'Diseños de ajuste de ventanas', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Win+R', b: 'Cuadro Ejecutar', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Win+X', b: 'Menú de vínculo rápido', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Ctrl+Mayús+Esc', b: 'Administrador de tareas', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Alt+F4', b: 'Cerrar la ventana activa', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Win+Ctrl+D', b: 'Crear un nuevo escritorio virtual', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Win+A / Win+N / Win+W', b: 'Configuración rápida / notificaciones y calendario / Widgets', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Win+X', b: 'Menú de vínculo rápido (el del botón derecho sobre Inicio)', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Opciones de Ctrl+Alt+Supr', b: 'Bloquear, Cambiar de usuario, Cerrar sesión, Cambiar una contraseña, Administrador de tareas', r: 'Windows 11' },
    { f: 'Dónde se cambia la resolución de pantalla', b: 'Configuración › Sistema › Pantalla (no en Personalización)', r: 'Windows 11' },
    { f: 'Sistema de archivos estándar de Windows', b: 'NTFS (FAT32 no admite archivos de más de 4 GB)', r: 'Windows 11' },
  ],
  preguntas: [
    { q: 'En Windows 11, la combinación Win+D sirve para:', o: ['Abrir el Explorador', 'Mostrar y ocultar el escritorio', 'Duplicar la pantalla', 'Abrir el dictado'], c: 1, e: 'Win+D muestra y oculta el escritorio.', r: 'Atajos de Windows (Microsoft)' },
    { q: '¿Qué combinación abre el Explorador de archivos?', o: ['Win+E', 'Win+F', 'Ctrl+E', 'Alt+E'], c: 0, e: 'Win+E abre el Explorador de archivos.', r: 'Atajos de Windows (Microsoft)' },
    { q: 'Para bloquear el equipo al levantarse del puesto se puede pulsar:', o: ['Win+B', 'Win+L', 'Ctrl+L', 'Alt+L'], c: 1, e: 'Win+L bloquea el equipo.', r: 'Atajos de Windows (Microsoft)' },
    { q: 'La combinación Win+I abre:', o: ['La información del sistema', 'Configuración', 'El buscador', 'El Administrador de tareas'], c: 1, e: 'Win+I abre la aplicación Configuración.', r: 'Atajos de Windows (Microsoft)' },
    { q: 'Para capturar una zona concreta de la pantalla con la herramienta Recortes se usa:', o: ['Win+Mayús+S', 'Ctrl+Imp Pant', 'Win+C', 'Alt+S'], c: 0, e: 'Win+Mayús+S permite seleccionar una zona de la pantalla para capturarla.', r: 'Atajos de Windows (Microsoft)' },
    { q: 'Win+V abre:', o: ['El historial del Portapapeles', 'El volumen', 'La vista de tareas', 'Pegar sin formato'], c: 0, e: 'Win+V abre el historial del Portapapeles (debe estar activado).', r: 'Atajos de Windows (Microsoft)' },
    { q: 'La combinación que abre directamente el Administrador de tareas es:', o: ['Ctrl+Alt+T', 'Ctrl+Mayús+Esc', 'Win+T', 'Alt+F4'], c: 1, e: 'Ctrl+Mayús+Esc abre el Administrador de tareas.', r: 'Atajos de Windows (Microsoft)' },
    { q: 'Alt+F4 sirve para:', o: ['Cambiar de ventana', 'Cerrar la ventana activa', 'Minimizar todas las ventanas', 'Abrir la ayuda'], c: 1, e: 'Alt+F4 cierra la ventana o aplicación activa. Alt+Tab cambia de ventana.', r: 'Atajos de Windows (Microsoft)' },
    { q: 'Para ver todas las ventanas abiertas y los escritorios virtuales se usa la Vista de tareas, que se abre con:', o: ['Win+Tab', 'Alt+Tab', 'Win+D', 'Ctrl+Tab'], c: 0, e: 'Win+Tab abre la Vista de tareas.', r: 'Atajos de Windows (Microsoft)' },
    { q: 'En Windows 11, Win+Z muestra:', o: ['Los diseños de ajuste para colocar ventanas', 'El zoom', 'La papelera', 'Las zonas horarias'], c: 0, e: 'Win+Z abre los diseños de ajuste (snap layouts).', r: 'Atajos de Windows (Microsoft)' },
    { q: 'El cuadro de diálogo Ejecutar se abre con:', o: ['Win+E', 'Win+R', 'Ctrl+R', 'F5'], c: 1, e: 'Win+R abre el cuadro de diálogo Ejecutar.', r: 'Atajos de Windows (Microsoft)' },
    { q: 'Para crear un nuevo escritorio virtual se pulsa:', o: ['Win+Ctrl+D', 'Win+N', 'Ctrl+N', 'Win+Alt+D'], c: 0, e: 'Win+Ctrl+D crea otro escritorio virtual.', r: 'Atajos de Windows (Microsoft)' },
    { q: 'El menú que aparece al hacer clic con el botón derecho sobre un elemento se llama:', o: ['Menú Inicio', 'Menú contextual', 'Barra de tareas', 'Cuadro de diálogo'], c: 1, e: 'El menú contextual muestra las opciones disponibles para el elemento señalado.', r: 'Windows 11' },
    { q: 'Un cuadro de diálogo modal:', o: ['Se cierra solo a los 10 segundos', 'Debe cerrarse antes de seguir trabajando en la ventana principal', 'Solo muestra imágenes', 'No admite el botón Cancelar'], c: 1, e: 'Un cuadro modal bloquea la ventana de la que depende hasta que se responde o cierra.', r: 'Windows 11' },
    { q: 'Si se elimina un acceso directo del escritorio:', o: ['Se borra también el programa', 'Se borra solo el acceso directo; el original sigue intacto', 'Se desinstala la aplicación', 'Se vacía la papelera'], c: 1, e: 'El acceso directo solo apunta al original; borrarlo no afecta al archivo o programa.', r: 'Windows 11' },
    { q: 'En Windows 11, por defecto, los iconos de la barra de tareas aparecen:', o: ['A la izquierda', 'Centrados', 'En la parte superior', 'Ocultos'], c: 1, e: 'Windows 11 centra por defecto el botón Inicio y los iconos de la barra de tareas; puede cambiarse a la izquierda en Configuración.', r: 'Windows 11' },
    { q: 'La zona de la barra de tareas que muestra la hora, la red, el volumen y los iconos ocultos es:', o: ['El área de notificación', 'El menú Inicio', 'La Vista de tareas', 'El escritorio'], c: 0, e: 'El área de notificación (bandeja del sistema) está a la derecha de la barra de tareas.', r: 'Windows 11' },
    { q: 'Las actualizaciones del sistema en Windows 11 se gestionan desde Configuración, en el apartado:', o: ['Personalización', 'Windows Update', 'Aplicaciones', 'Cuentas'], c: 1, e: 'Windows Update es la sección de Configuración desde la que se buscan e instalan actualizaciones.', r: 'Windows 11' },
    { q: 'En Windows 11, Win+A abre:', o: ['El Explorador de archivos', 'La Configuración rápida (wifi, volumen, brillo…)', 'El panel de Widgets', 'El menú Inicio'], c: 1, e: 'Win+A abre la Configuración rápida.', r: 'Atajos de Windows (Microsoft)' },
    { q: 'En Windows 11, Win+W abre:', o: ['Los Widgets', 'Word', 'La ventana de red wifi', 'El Explorador web'], c: 0, e: 'Win+W abre el panel de Widgets.', r: 'Atajos de Windows (Microsoft)' },
    { q: 'La combinación Win+X abre:', o: ['El menú de vínculo rápido, con accesos a Administrador de tareas, Configuración, Terminal…', 'La lupa', 'El cuadro Ejecutar', 'El historial del portapapeles'], c: 0, e: 'Win+X muestra el mismo menú que aparece al hacer clic derecho sobre el botón Inicio.', r: 'Atajos de Windows (Microsoft)' },
    { q: 'Win+. (punto) en Windows 11 abre:', o: ['El panel de emojis, símbolos y GIF', 'El dictado por voz', 'La lupa', 'El Bloc de notas'], c: 0, e: 'Win+punto (o Win+punto y coma) abre el panel de emojis.', r: 'Atajos de Windows (Microsoft)' },
    { q: 'Win+Impr Pant:', o: ['Copia la pantalla solo al portapapeles', 'Captura la pantalla completa y la guarda como archivo en Imágenes › Capturas de pantalla', 'Abre la grabadora de pasos', 'Imprime la pantalla'], c: 1, e: 'Win+Impr Pant guarda automáticamente la captura en la carpeta Capturas de pantalla.', r: 'Atajos de Windows (Microsoft)' },
    { q: 'Para pasar de un escritorio virtual a otro se pulsa:', o: ['Alt+Tab', 'Win+Ctrl+Flecha izquierda o derecha', 'Ctrl+Tab', 'Win+D'], c: 1, e: 'Win+Ctrl+Flechas cambia de escritorio virtual; Win+Ctrl+F4 cierra el actual.', r: 'Atajos de Windows (Microsoft)' },
    { q: '¿Cuál de estas opciones NO aparece en la pantalla que se abre al pulsar Ctrl+Alt+Supr en Windows 11?', o: ['Bloquear', 'Cambiar de usuario', 'Administrador de tareas', 'Panel de control'], c: 3, e: 'La pantalla de seguridad ofrece Bloquear, Cambiar de usuario, Cerrar sesión, Cambiar una contraseña y Administrador de tareas.', r: 'Windows 11' },
    { q: '¿Cuál de las siguientes NO es una página del Administrador de tareas de Windows 11?', o: ['Rendimiento', 'Aplicaciones de arranque', 'Servicios', 'Personalización'], c: 3, e: 'Sus páginas son Procesos, Rendimiento, Historial de aplicaciones, Aplicaciones de arranque, Usuarios, Detalles y Servicios.', r: 'Windows 11' },
    { q: 'Para impedir que un programa se abra solo al encender el equipo, en el Administrador de tareas se usa la página:', o: ['Rendimiento', 'Aplicaciones de arranque', 'Detalles', 'Usuarios'], c: 1, e: 'En Aplicaciones de arranque se pueden deshabilitar los programas que se inician con Windows.', r: 'Windows 11' },
    { q: 'En Windows 11, ¿cuál de estas opciones NO está en Configuración › Personalización?', o: ['Fondo', 'Colores', 'Pantalla de bloqueo', 'Resolución de pantalla'], c: 3, e: 'La resolución se cambia en Configuración › Sistema › Pantalla.', r: 'Windows 11' },
    { q: 'Para activar el modo oscuro en Windows 11 se va a:', o: ['Configuración › Personalización › Colores', 'Configuración › Sistema › Energía', 'Panel de control › Fuentes', 'Configuración › Accesibilidad › Lupa'], c: 0, e: 'En Personalización › Colores, «Elegir el modo»: Claro, Oscuro o Personalizado.', r: 'Windows 11' },
    { q: 'Los Widgets de Windows 11 son:', o: ['Pequeños virus', 'Tarjetas dinámicas en un panel que muestran información como el tiempo, noticias o el calendario', 'Accesos directos del escritorio', 'Ventanas de diálogo del sistema'], c: 1, e: 'El panel de Widgets reúne tarjetas interactivas que se actualizan solas.', r: 'Windows 11' },
    { q: 'La función principal de los escritorios virtuales es:', o: ['Ejecutar otro sistema operativo', 'Organizar las ventanas abiertas en espacios de trabajo separados', 'Conectarse a un equipo remoto', 'Duplicar la pantalla en un proyector'], c: 1, e: 'Permiten tener, por ejemplo, un escritorio para el correo y otro para un proyecto, cada uno con sus ventanas.', r: 'Windows 11' },
    { q: 'Plug and Play significa que:', o: ['El equipo solo funciona enchufado', 'Windows reconoce y configura automáticamente un dispositivo al conectarlo', 'Los juegos se instalan solos', 'Se reproduce contenido multimedia al conectar un USB'], c: 1, e: 'Conectar y usar: el sistema detecta el dispositivo e instala su controlador.', r: 'Windows 11' },
    { q: 'El sistema de archivos estándar de las unidades de Windows es:', o: ['FAT16', 'NTFS', 'ext4', 'APFS'], c: 1, e: 'NTFS es el sistema de archivos de Windows. ext4 es de Linux y APFS de Apple.', r: 'Windows 11' },
    { q: 'La herramienta que permite consultar y modificar el Registro de Windows (la base de datos jerárquica de configuración) es:', o: ['regedit', 'msconfig', 'cmd', 'taskmgr'], c: 0, e: 'regedit abre el Editor del Registro.', r: 'Windows 11' },
    { q: 'La característica de Windows que cifra unidades completas para proteger los datos si se pierde o roba el equipo es:', o: ['Windows Hello', 'BitLocker', 'Windows Update', 'OneDrive'], c: 1, e: 'BitLocker cifra las unidades. Windows Hello sirve para iniciar sesión con PIN, cara o huella.', r: 'Windows 11' },
    { q: 'Para que un técnico de soporte vea o controle tu equipo a distancia mediante un código, Windows incluye:', o: ['Asistencia rápida', 'Recortes', 'Vista de tareas', 'Historial de archivos'], c: 0, e: 'Asistencia rápida (Win+Ctrl+Q) conecta con el técnico mediante un código de seguridad.', r: 'Windows 11' },
  ],
};
