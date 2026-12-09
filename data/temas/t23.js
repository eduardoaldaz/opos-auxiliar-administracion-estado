// Tema 23 (Bloque II, tema 7). El Explorador de Windows. Gestión de carpetas y archivos. Búsquedas.
// «Este equipo» y «Acceso rápido». Accesorios. Herramientas del sistema.
// Fuente: ayuda oficial de Microsoft (atajos del Explorador de archivos, es-es), comprobada el 9/12/2026.

export default {
  esquema: `
<h3>El Explorador de archivos</h3>
<ul>
  <li>Se abre con <b>Win+E</b>. Tiene <b>pestañas</b> (Ctrl+T abre una nueva), una barra de comandos (Nuevo, cortar, copiar, pegar, cambiar nombre, compartir, eliminar, Ordenar, Ver), la <b>barra de direcciones</b>, el <b>cuadro de búsqueda</b> y el <b>panel de navegación</b>.</li>
  <li><b>Inicio / Acceso rápido</b>: carpetas ancladas y frecuentes, y archivos recientes. Se puede <b>anclar a Acceso rápido</b> cualquier carpeta.</li>
  <li><b>Este equipo</b>: muestra las <b>unidades</b> (disco C:, USB, unidades de red) y las carpetas del usuario.</li>
  <li><b>Vistas</b>: iconos (de varios tamaños), lista, <b>detalles</b> (con columnas de nombre, fecha, tipo y tamaño), mosaicos y contenido. Paneles: <b>vista previa</b> (Alt+P) y <b>detalles</b>.</li>
</ul>

<h3>Archivos y carpetas</h3>
<ul>
  <li>Un nombre de archivo <b>no puede contener</b>: <b>\\ / : * ? " &lt; &gt; |</b>. La <b>extensión</b> indica el tipo (.docx, .xlsx, .pdf…). Por defecto está oculta; se muestra en Ver › Mostrar › Extensiones de nombre de archivo.</li>
  <li><b>Atajos</b>:
    <ul>
      <li><b>Ctrl+Mayús+N</b>: carpeta nueva. <b>F2</b>: cambiar nombre.</li>
      <li><b>Ctrl+C / Ctrl+X / Ctrl+V</b>: copiar, cortar y pegar. <b>Ctrl+Z</b>: deshacer.</li>
      <li><b>Supr</b>: enviar a la Papelera. <b>Mayús+Supr</b>: eliminar permanentemente, sin pasar por la Papelera.</li>
      <li><b>Alt+Entrar</b>: propiedades. <b>Alt+Flecha arriba</b>: subir un nivel. <b>Ctrl+E</b>: ir al cuadro de búsqueda.</li>
    </ul></li>
  <li><b>Arrastrar</b>: dentro de la <b>misma unidad</b>, mueve; a <b>otra unidad</b>, copia. Con <b>Ctrl</b> pulsado siempre copia; con <b>Mayús</b>, siempre mueve.</li>
  <li><b>Comprimir</b>: clic derecho › Comprimir en archivo ZIP. <b>Papelera</b>: permite <b>restaurar</b> lo eliminado del disco local hasta que se vacía. Lo borrado de una memoria USB o de red normalmente no pasa por ella.</li>
</ul>

<h3>Búsquedas</h3>
<ul>
  <li>El cuadro de búsqueda busca en la carpeta actual y sus subcarpetas. Comodines: <b>*</b> (cualquier número de caracteres; *.pdf encuentra todos los PDF) y <b>?</b> (un solo carácter).</li>
  <li>Se pueden filtrar los resultados por fecha de modificación, tipo o tamaño.</li>
</ul>

<h3>Accesorios y herramientas del sistema</h3>
<ul>
  <li><b>Accesorios</b>: Bloc de notas (texto plano .txt), Paint, Recortes, Calculadora, Grabadora de sonido, WordPad (retirado en versiones recientes de Windows 11).</li>
  <li><b>Herramientas</b>:
    <ul>
      <li><b>Liberador de espacio en disco</b> y Sensor de almacenamiento: borran temporales.</li>
      <li><b>Desfragmentar y optimizar unidades</b>.</li>
      <li><b>Administrador de tareas</b>: procesos, rendimiento y aplicaciones de arranque.</li>
      <li><b>Monitor de recursos</b>, <b>Visor de eventos</b> (registros del sistema) y <b>Restaurar sistema</b> (volver a un punto de restauración).</li>
    </ul></li>
</ul>
<h3>Detalles que caen en el examen</h3>
<ul>
  <li>Al abrir el Explorador de Windows 11 aparece <b>Inicio</b>: Acceso rápido (carpetas ancladas y frecuentes), Favoritos y Recientes.</li>
  <li>Atajos: <b>Alt+Flecha izquierda</b> carpeta anterior · <b>Alt+Flecha derecha</b> siguiente · <b>Alt+D</b> o <b>Ctrl+L</b> barra de direcciones · <b>Ctrl+E</b> o <b>Ctrl+F</b> cuadro de búsqueda · <b>Alt+Mayús+P</b> panel de detalles · <b>Ctrl+rueda del ratón</b> tamaño de los iconos · <b>Ctrl+A</b> seleccionar todo.</li>
  <li>Selección: <b>Ctrl+clic</b> elementos sueltos; <b>Mayús+clic</b> un rango seguido.</li>
  <li><b>Ver › Mostrar</b>: Extensiones de nombre de archivo y Elementos ocultos. <b>Opciones de carpeta › Ver › Aplicar a las carpetas</b>: usa la vista actual en todas las carpetas del mismo tipo.</li>
  <li><b>Propiedades › General</b>: atributos Solo lectura y Oculto. <b>Propiedades › Seguridad</b>: permisos.</li>
  <li><b>Indexar</b> archivos hace que la búsqueda sea mucho más rápida. <b>Abrir con › Elegir otra aplicación</b>: abrir un archivo con un programa distinto del predeterminado.</li>
  <li>Lo que se borra en una <b>unidad de red</b> o en una <b>memoria USB</b> no pasa por la Papelera: se elimina definitivamente.</li>
  <li>Ruta de red (UNC): <b>\\\\servidor\\carpeta</b>.</li>
</ul>
`,
  claves: [
    { f: 'Crear una carpeta nueva en el Explorador', b: 'Ctrl+Mayús+N', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Cambiar el nombre de un archivo', b: 'F2', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Eliminar sin pasar por la Papelera', b: 'Mayús+Supr', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Ver las propiedades de un elemento', b: 'Alt+Entrar', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Panel de vista previa', b: 'Alt+P', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Subir un nivel de carpeta', b: 'Alt+Flecha arriba', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Nueva pestaña en el Explorador', b: 'Ctrl+T', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Caracteres prohibidos en nombres de archivo', b: '\\ / : * ? " < > |', r: 'Windows 11' },
    { f: 'Arrastrar un archivo a otra unidad', b: 'Lo copia (en la misma unidad, lo mueve)', r: 'Windows 11' },
    { f: 'Comodín * en una búsqueda', b: 'Sustituye a cualquier número de caracteres', r: 'Windows 11' },
    { f: '«Este equipo»', b: 'Muestra las unidades de almacenamiento y las carpetas del usuario', r: 'Windows 11' },
    { f: 'Herramienta para volver a un estado anterior del sistema', b: 'Restaurar sistema (puntos de restauración)', r: 'Windows 11' },
    { f: 'Alt+Flecha izquierda en el Explorador', b: 'Vuelve a la carpeta anterior (Alt+Flecha derecha: siguiente; Alt+Flecha arriba: carpeta superior)', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Alt+D en el Explorador', b: 'Selecciona la barra de direcciones', r: 'Atajos de Windows (Microsoft)' },
    { f: 'Ctrl+clic y Mayús+clic', b: 'Ctrl+clic: elementos sueltos. Mayús+clic: un rango seguido', r: 'Windows 11' },
    { f: 'Borrar en una unidad de red o un USB', b: 'No va a la Papelera: se elimina definitivamente', r: 'Windows 11' },
    { f: 'Ruta UNC', b: '\\\\servidor\\recurso compartido', r: 'Windows 11' },
  ],
  preguntas: [
    { q: 'En el Explorador de archivos, para crear una carpeta nueva se pulsa:', o: ['Ctrl+N', 'Ctrl+Mayús+N', 'Alt+N', 'F7'], c: 1, e: 'Ctrl+Mayús+N crea una carpeta nueva.', r: 'Atajos de Windows (Microsoft)' },
    { q: '¿Qué tecla permite cambiar el nombre del archivo seleccionado?', o: ['F1', 'F2', 'F5', 'F12'], c: 1, e: 'F2 cambia el nombre del elemento seleccionado.', r: 'Atajos de Windows (Microsoft)' },
    { q: 'Para eliminar un archivo de forma permanente, sin enviarlo a la Papelera de reciclaje:', o: ['Supr', 'Ctrl+Supr', 'Mayús+Supr', 'Alt+Supr'], c: 2, e: 'Mayús+Supr elimina permanentemente sin mover a la Papelera.', r: 'Atajos de Windows (Microsoft)' },
    { q: 'Alt+Entrar sobre un archivo seleccionado muestra:', o: ['Su contenido', 'Sus propiedades', 'El menú Inicio', 'La vista previa'], c: 1, e: 'Alt+Entrar muestra las propiedades del elemento seleccionado.', r: 'Atajos de Windows (Microsoft)' },
    { q: 'Para mostrar u ocultar el panel de vista previa en el Explorador se pulsa:', o: ['Alt+P', 'Ctrl+P', 'Alt+V', 'F3'], c: 0, e: 'Alt+P muestra u oculta el panel de vista previa.', r: 'Atajos de Windows (Microsoft)' },
    { q: 'Alt+Flecha arriba en el Explorador sirve para:', o: ['Subir un nivel en la ruta de carpetas', 'Ir al principio de la lista', 'Maximizar la ventana', 'Ordenar por nombre'], c: 0, e: 'Alt+Flecha arriba sube un nivel en la ruta de acceso.', r: 'Atajos de Windows (Microsoft)' },
    { q: 'En el Explorador de Windows 11, Ctrl+T:', o: ['Abre una pestaña nueva', 'Cierra la ventana', 'Selecciona todo', 'Abre la terminal'], c: 0, e: 'El Explorador de Windows 11 tiene pestañas: Ctrl+T abre una nueva.', r: 'Atajos de Windows (Microsoft)' },
    { q: '¿Cuál de estos caracteres NO puede usarse en el nombre de un archivo en Windows?', o: ['Guion (-)', 'Guion bajo (_)', 'Interrogación (?)', 'Paréntesis ( )'], c: 2, e: 'No se admiten \\ / : * ? " < > |. Guiones y paréntesis sí se permiten.', r: 'Windows 11' },
    { q: 'Si se arrastra con el ratón un archivo desde el disco C: a una memoria USB, por defecto:', o: ['Se mueve', 'Se copia', 'Se crea un acceso directo', 'Se elimina del origen'], c: 1, e: 'Arrastrar a otra unidad copia; dentro de la misma unidad, mueve.', r: 'Windows 11' },
    { q: 'Al arrastrar un archivo dentro de la misma unidad, para copiarlo en lugar de moverlo hay que mantener pulsada la tecla:', o: ['Mayús', 'Ctrl', 'Alt Gr', 'Tab'], c: 1, e: 'Con Ctrl se copia; con Mayús se fuerza mover.', r: 'Windows 11' },
    { q: 'Para buscar todos los archivos PDF de una carpeta se puede escribir en el cuadro de búsqueda:', o: ['?.pdf', '*.pdf', '#.pdf', 'pdf*.*'], c: 1, e: 'El asterisco sustituye a cualquier número de caracteres: *.pdf encuentra todos los archivos con extensión pdf.', r: 'Windows 11' },
    { q: 'El comodín ? en una búsqueda sustituye a:', o: ['Cualquier número de caracteres', 'Un solo carácter', 'Una carpeta', 'Una extensión'], c: 1, e: 'La interrogación sustituye a un único carácter.', r: 'Windows 11' },
    { q: 'La opción del panel de navegación que muestra las unidades del equipo (disco local, USB, unidades de red) es:', o: ['Acceso rápido', 'Este equipo', 'Galería', 'Red'], c: 1, e: '«Este equipo» muestra las unidades de almacenamiento y las carpetas del usuario.', r: 'Windows 11' },
    { q: 'La vista del Explorador que muestra columnas con nombre, fecha de modificación, tipo y tamaño es:', o: ['Iconos grandes', 'Lista', 'Detalles', 'Mosaicos'], c: 2, e: 'La vista Detalles muestra la información en columnas.', r: 'Windows 11' },
    { q: 'Para comprimir varios archivos en uno solo desde el Explorador se usa:', o: ['Enviar a › Destinatario de correo', 'Comprimir en archivo ZIP', 'Desfragmentar', 'Liberar espacio'], c: 1, e: 'Clic derecho › Comprimir en archivo ZIP crea un archivo .zip con los elementos seleccionados.', r: 'Windows 11' },
    { q: 'La herramienta de Windows que permite volver a un estado anterior del sistema mediante puntos de restauración es:', o: ['Visor de eventos', 'Restaurar sistema', 'Liberador de espacio en disco', 'Monitor de recursos'], c: 1, e: 'Restaurar sistema devuelve la configuración del sistema a un punto de restauración, sin afectar a los documentos personales.', r: 'Windows 11' },
    { q: 'El accesorio de Windows para editar texto plano sin formato (.txt) es:', o: ['Paint', 'Bloc de notas', 'Recortes', 'Calculadora'], c: 1, e: 'El Bloc de notas trabaja con texto sin formato.', r: 'Windows 11' },
    { q: 'La herramienta que elimina archivos temporales y otros innecesarios para ganar espacio es:', o: ['Liberador de espacio en disco', 'Visor de eventos', 'Restaurar sistema', 'Paint'], c: 0, e: 'El Liberador de espacio en disco (y el Sensor de almacenamiento de Configuración) borra archivos temporales e innecesarios.', r: 'Windows 11' },
    { q: 'En el Explorador de archivos, Alt+Flecha izquierda sirve para:', o: ['Ir a la carpeta superior', 'Volver a la carpeta anterior', 'Cerrar la ventana', 'Cambiar de pestaña'], c: 1, e: 'Alt+Flecha izquierda equivale al botón Atrás; Alt+Flecha arriba sube a la carpeta superior.', r: 'Atajos de Windows (Microsoft)' },
    { q: 'En el Explorador, Alt+D:', o: ['Duplica el archivo', 'Selecciona la barra de direcciones', 'Muestra el escritorio', 'Abre el panel de detalles'], c: 1, e: 'Alt+D (o Ctrl+L) selecciona la barra de direcciones.', r: 'Atajos de Windows (Microsoft)' },
    { q: 'Para ir directamente al cuadro de búsqueda del Explorador se pulsa:', o: ['Ctrl+E', 'Ctrl+B', 'Alt+B', 'F5'], c: 0, e: 'Ctrl+E o Ctrl+F llevan al cuadro de búsqueda. F5 actualiza.', r: 'Atajos de Windows (Microsoft)' },
    { q: 'Para seleccionar varios archivos que no están seguidos se hace clic en cada uno manteniendo pulsada la tecla:', o: ['Mayús', 'Ctrl', 'Alt', 'Tab'], c: 1, e: 'Ctrl+clic añade elementos sueltos; Mayús+clic selecciona un rango seguido.', r: 'Windows 11' },
    { q: 'Al abrir el Explorador de archivos de Windows 11 se muestra por defecto:', o: ['Este equipo', 'Inicio, con Acceso rápido, Favoritos y Recientes', 'La carpeta Documentos', 'La Papelera de reciclaje'], c: 1, e: 'La página Inicio reúne las carpetas de Acceso rápido, los favoritos y los archivos recientes.', r: 'Windows 11' },
    { q: 'Para ver las extensiones de los archivos (.docx, .pdf…) en el Explorador de Windows 11 se usa:', o: ['Ver › Mostrar › Extensiones de nombre de archivo', 'Ordenar › Por tipo', 'Propiedades › General', 'Clic derecho › Cambiar nombre'], c: 0, e: 'En el menú Ver, Mostrar, se activan las extensiones y los elementos ocultos.', r: 'Windows 11' },
    { q: 'Si se configura la vista de la carpeta Descargas y en Opciones de carpeta se pulsa «Aplicar a las carpetas»:', o: ['Se aplica solo a Descargas', 'Todas las carpetas del mismo tipo adoptan esa vista', 'Se borra la configuración de todas las carpetas', 'Se aplica a las carpetas de red'], c: 1, e: 'La vista actual se aplica a todas las carpetas optimizadas para el mismo tipo de contenido.', r: 'Windows 11' },
    { q: 'Los atributos «Solo lectura» y «Oculto» de un archivo se cambian en:', o: ['Propiedades › pestaña General', 'Propiedades › pestaña Seguridad', 'Ver › Mostrar', 'El Administrador de tareas'], c: 0, e: 'En la pestaña General de Propiedades están los atributos; en Seguridad, los permisos.', r: 'Windows 11' },
    { q: 'La utilidad principal de indexar los archivos en Windows es:', o: ['Comprimirlos', 'Hacer las búsquedas mucho más rápidas', 'Cifrarlos', 'Hacer copia de seguridad'], c: 1, e: 'El índice guarda información de los archivos para encontrarlos sin recorrer todo el disco.', r: 'Windows 11' },
    { q: 'Para abrir un archivo con un programa distinto del predeterminado se hace clic derecho y se elige:', o: ['Abrir con › Elegir otra aplicación', 'Propiedades › Seguridad', 'Enviar a › Escritorio', 'Cambiar nombre'], c: 0, e: 'Abrir con permite elegir otra aplicación y, si se quiere, dejarla como predeterminada.', r: 'Windows 11' },
    { q: 'Si se elimina un archivo de una memoria USB:', o: ['Va a la Papelera del equipo', 'Se elimina definitivamente, sin pasar por la Papelera', 'Se mueve a Documentos', 'Queda oculto en la memoria'], c: 1, e: 'Lo borrado en unidades extraíbles y en unidades de red no pasa por la Papelera.', r: 'Windows 11' },
    { q: 'Una ruta de red con formato UNC tiene la forma:', o: ['C:\\Usuarios\\Ana', '\\\\servidor\\carpeta', 'https://servidor/carpeta', 'servidor:/carpeta'], c: 1, e: 'UNC: dos barras invertidas, el nombre del equipo y el recurso compartido.', r: 'Windows 11' },
    { q: 'Alt+Mayús+P en el Explorador de Windows 11:', o: ['Imprime el archivo', 'Muestra u oculta el panel de detalles', 'Abre Propiedades', 'Fija el archivo en Inicio'], c: 1, e: 'Alt+P muestra el panel de vista previa y Alt+Mayús+P, el de detalles.', r: 'Atajos de Windows (Microsoft)' },
    { q: 'Mantener pulsado Ctrl mientras se gira la rueda del ratón en el Explorador:', o: ['Cambia el tamaño de los iconos y la vista', 'Desplaza más rápido', 'Selecciona archivos', 'Hace zoom en la vista previa del PDF'], c: 0, e: 'Ctrl+rueda va pasando por las vistas: iconos grandes, medianos, lista, detalles…', r: 'Windows 11' },
    { q: 'Para seleccionar todos los elementos de una carpeta se pulsa:', o: ['Ctrl+A', 'Ctrl+T', 'Ctrl+S', 'Alt+A'], c: 0, e: 'Ctrl+A selecciona todo en el Explorador.', r: 'Atajos de Windows (Microsoft)' },
  ],
};
