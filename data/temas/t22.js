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
  ],
};
