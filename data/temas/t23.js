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
  ],
};
