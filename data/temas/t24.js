// Tema 24 (Bloque II, tema 8). Procesadores de texto: Word 365. Principales funciones y utilidades. Creación y estructuración
// del documento. Gestión, grabación, recuperación e impresión de ficheros. Personalización del entorno de trabajo.
// Fuente: ayuda oficial de Microsoft «Métodos abreviados de teclado de Word» (es-es), comprobada el 9/12/2026.
// Ojo: esa página de Microsoft mezcla los atajos de la versión en español y en inglés. Solo se preguntan los atajos que
// la página da sin contradicciones.

export default {
  esquema: `
<h3>Entorno</h3>
<ul>
  <li><b>Cinta de opciones</b> con pestañas: <b>Archivo</b> (vista Backstage: Nuevo, Abrir, Guardar como, Imprimir, Compartir, Exportar, Opciones), <b>Inicio</b>, <b>Insertar</b>, <b>Dibujar</b>, <b>Diseño</b>, <b>Disposición</b>, <b>Referencias</b>, <b>Correspondencia</b>, <b>Revisar</b>, <b>Vista</b> y Ayuda.</li>
  <li><b>Barra de herramientas de acceso rápido</b>: comandos frecuentes (guardar, deshacer…) y personalizable. <b>Barra de estado</b>: página, número de palabras, idioma, vistas y zoom.</li>
  <li><b>Vistas</b> (pestaña Vista): Modo de lectura, <b>Diseño de impresión</b> (la predeterminada), Diseño web, Esquema y Borrador.</li>
  <li><b>Personalizar</b>: Archivo › Opciones › Personalizar cinta de opciones / Barra de herramientas de acceso rápido. Ahí también se configura el <b>autoguardado</b> y la <b>Autorrecuperación</b>.</li>
</ul>

<h3>Qué hay en cada pestaña</h3>
<ul>
  <li><b>Inicio</b>: Portapapeles (incluida la <b>Copiar formato</b>, la brocha), Fuente, Párrafo (alineación, sangrías, interlineado, viñetas, numeración), <b>Estilos</b> y Edición (Buscar, Reemplazar).</li>
  <li><b>Insertar</b>: portada, página en blanco, <b>salto de página</b>, tablas, imágenes, formas, SmartArt, gráficos, vínculos, comentarios, <b>encabezado y pie de página</b>, número de página, cuadro de texto, WordArt, ecuaciones y símbolos.</li>
  <li><b>Disposición</b>: <b>márgenes</b>, <b>orientación</b>, tamaño, <b>columnas</b>, <b>saltos</b> (de página y de sección), números de línea y guiones; sangría y espaciado.</li>
  <li><b>Referencias</b>: <b>tabla de contenido</b> (índice, generada a partir de los <b>estilos de título</b>), notas al pie y al final, citas y bibliografía, títulos, índice.</li>
  <li><b>Correspondencia</b>: <b>combinar correspondencia</b> (cartas, sobres y etiquetas a partir de una lista de destinatarios, por ejemplo de Excel).</li>
  <li><b>Revisar</b>: Editor (ortografía y gramática), sinónimos, contar palabras, idioma, <b>comentarios</b>, <b>control de cambios</b> (aceptar o rechazar), comparar, proteger y <b>restringir edición</b>.</li>
</ul>

<h3>Archivos</h3>
<ul>
  <li>Formato predeterminado: <b>.docx</b>. Con macros: <b>.docm</b>. Plantilla: <b>.dotx</b> (con macros, .dotm). Formato antiguo: .doc. También guarda en <b>PDF</b>, .rtf, .txt y .odt (OpenDocument).</li>
  <li><b>Guardar</b> conserva nombre y ubicación; <b>Guardar como</b> (F12) permite cambiar nombre, ubicación o formato. Con OneDrive se activa el <b>Autoguardado</b>.</li>
  <li>Recuperar: Archivo › Información › <b>Administrar documento</b> › Recuperar documentos no guardados; o el historial de versiones si está en OneDrive.</li>
  <li><b>Imprimir</b> (Ctrl+P): elegir impresora, páginas (por ejemplo, «1-3;5»), copias, una o dos caras, intercalar, orientación, tamaño, márgenes y páginas por hoja.</li>
</ul>

<h3>Atajos seguros</h3>
<ul>
  <li><b>Ctrl+N</b> negrita · <b>Ctrl+P</b> imprimir · <b>Ctrl+J</b> justificar · <b>Ctrl+Intro</b> salto de página · <b>Ctrl+Z</b> deshacer · <b>Ctrl+Y</b> rehacer.</li>
  <li><b>F7</b> Editor (ortografía y gramática) · <b>F12</b> Guardar como · <b>Mayús+F3</b> alternar mayúsculas y minúsculas · <b>Ctrl+B</b> buscar (panel de navegación).</li>
  <li>En Word en español varios atajos dependen del idioma; si dudas en el examen, apóyate en dónde está el comando en la cinta.</li>
</ul>
`,
  claves: [
    { f: 'Extensión predeterminada de Word', b: '.docx (con macros .docm; plantilla .dotx)', r: 'Word 365' },
    { f: 'F12 en Word', b: 'Guardar como', r: 'Atajos de Word (Microsoft)' },
    { f: 'F7 en Word', b: 'Editor: revisar ortografía y gramática', r: 'Atajos de Word (Microsoft)' },
    { f: 'Mayús+F3', b: 'Alterna mayúsculas, minúsculas y tipo título', r: 'Atajos de Word (Microsoft)' },
    { f: 'Ctrl+Intro', b: 'Insertar un salto de página', r: 'Atajos de Word (Microsoft)' },
    { f: 'Ctrl+J', b: 'Justificar el párrafo', r: 'Atajos de Word (Microsoft)' },
    { f: 'Pestaña de márgenes, orientación, columnas y saltos de sección', b: 'Disposición', r: 'Word 365' },
    { f: 'Pestaña de la tabla de contenido y notas al pie', b: 'Referencias', r: 'Word 365' },
    { f: 'Pestaña de combinar correspondencia', b: 'Correspondencia', r: 'Word 365' },
    { f: 'Pestaña del control de cambios y los comentarios', b: 'Revisar', r: 'Word 365' },
    { f: 'Tabla de contenido automática', b: 'Se genera a partir de los estilos de título', r: 'Word 365' },
    { f: 'Copiar formato (brocha)', b: 'Pestaña Inicio, grupo Portapapeles', r: 'Word 365' },
    { f: 'Vista predeterminada de Word', b: 'Diseño de impresión', r: 'Word 365' },
  ],
  preguntas: [
    { q: 'La extensión predeterminada de un documento de Word 365 es:', o: ['.doc', '.docx', '.dotx', '.txt'], c: 1, e: '.docx es el formato predeterminado; .dotx es plantilla; .doc es el formato antiguo (97-2003).', r: 'Word 365' },
    { q: 'Un documento de Word que contiene macros se guarda con la extensión:', o: ['.docx', '.docm', '.dotx', '.pdf'], c: 1, e: 'Los documentos habilitados para macros usan .docm.', r: 'Word 365' },
    { q: 'En Word, la tecla F12 abre:', o: ['La ayuda', 'El cuadro de diálogo Guardar como', 'La vista previa de impresión', 'El Editor'], c: 1, e: 'F12 muestra el cuadro de diálogo Guardar como.', r: 'Atajos de Word (Microsoft)' },
    { q: 'En Word, la tecla F7 sirve para:', o: ['Revisar la ortografía y la gramática', 'Insertar una tabla', 'Guardar', 'Cerrar el documento'], c: 0, e: 'F7 muestra el panel del Editor para revisar ortografía y gramática.', r: 'Atajos de Word (Microsoft)' },
    { q: 'Mayús+F3 sobre un texto seleccionado en Word:', o: ['Lo pone en negrita', 'Alterna entre mayúsculas, minúsculas y tipo título', 'Lo copia', 'Lo elimina'], c: 1, e: 'Mayús+F3 cambia el texto entre mayúsculas, minúsculas y tipo título.', r: 'Atajos de Word (Microsoft)' },
    { q: 'Para insertar un salto de página en Word con el teclado se pulsa:', o: ['Ctrl+Intro', 'Mayús+Intro', 'Alt+Intro', 'Tab'], c: 0, e: 'Ctrl+Intro inserta un salto de página. Mayús+Intro inserta un salto de línea.', r: 'Atajos de Word (Microsoft)' },
    { q: 'En Word, Ctrl+J aplica al párrafo la alineación:', o: ['Izquierda', 'Centrada', 'Derecha', 'Justificada'], c: 3, e: 'Ctrl+J justifica el párrafo.', r: 'Atajos de Word (Microsoft)' },
    { q: 'Los márgenes, la orientación y las columnas de un documento de Word se configuran en la pestaña:', o: ['Inicio', 'Insertar', 'Disposición', 'Vista'], c: 2, e: 'La pestaña Disposición agrupa márgenes, orientación, tamaño, columnas y saltos.', r: 'Word 365' },
    { q: 'Para crear una tabla de contenido (índice) automática en Word se usa la pestaña:', o: ['Insertar', 'Referencias', 'Revisar', 'Correspondencia'], c: 1, e: 'Referencias › Tabla de contenido, que se genera a partir de los estilos de título.', r: 'Word 365' },
    { q: 'La tabla de contenido automática de Word se construye a partir de:', o: ['Las notas al pie', 'Los estilos de título aplicados a los encabezados', 'Las palabras en negrita', 'Los comentarios'], c: 1, e: 'Word recoge los párrafos con estilos Título 1, Título 2, etc.', r: 'Word 365' },
    { q: 'Para generar cartas personalizadas para muchos destinatarios a partir de una lista de Excel se usa:', o: ['Control de cambios', 'Combinar correspondencia', 'Comparar documentos', 'Proteger documento'], c: 1, e: 'Combinar correspondencia (pestaña Correspondencia) une un documento principal con una lista de destinatarios.', r: 'Word 365' },
    { q: 'Para que queden marcadas todas las modificaciones que se hagan en un documento y poder aceptarlas o rechazarlas después se activa:', o: ['El autoguardado', 'El control de cambios', 'La vista Borrador', 'El modo de lectura'], c: 1, e: 'Revisar › Control de cambios registra las modificaciones para aceptarlas o rechazarlas.', r: 'Word 365' },
    { q: 'El encabezado y el pie de página se insertan desde la pestaña:', o: ['Insertar', 'Disposición', 'Diseño', 'Revisar'], c: 0, e: 'Insertar › Encabezado / Pie de página / Número de página.', r: 'Word 365' },
    { q: 'La herramienta «Copiar formato» (brocha) se encuentra en la pestaña Inicio, grupo:', o: ['Fuente', 'Párrafo', 'Portapapeles', 'Estilos'], c: 2, e: 'Copiar formato está en el grupo Portapapeles de la pestaña Inicio.', r: 'Word 365' },
    { q: 'Para que una parte del documento tenga orientación horizontal y el resto vertical hay que insertar:', o: ['Un salto de página', 'Saltos de sección', 'Un salto de columna', 'Un salto de línea'], c: 1, e: 'Los saltos de sección permiten configurar de forma distinta márgenes, orientación o columnas en cada sección.', r: 'Word 365' },
    { q: 'La vista predeterminada de Word, que muestra el documento tal como se imprimirá, es:', o: ['Borrador', 'Esquema', 'Diseño de impresión', 'Diseño web'], c: 2, e: 'Diseño de impresión es la vista habitual.', r: 'Word 365' },
    { q: 'En el cuadro Imprimir, para imprimir las páginas 1 a 3 y la 5 se escribe:', o: ['1-3;5', '1:3+5', '1/3,5', '1>3 5'], c: 0, e: 'Se usan guiones para intervalos y punto y coma (o coma, según configuración regional) para separar páginas: 1-3;5.', r: 'Word 365' },
    { q: 'La barra de herramientas de acceso rápido:', o: ['No se puede modificar', 'Se puede personalizar añadiendo los comandos más usados', 'Solo contiene el botón Imprimir', 'Solo aparece en Excel'], c: 1, e: 'Se personaliza desde su propia flecha o en Archivo › Opciones › Barra de herramientas de acceso rápido.', r: 'Word 365' },
    { q: 'Una plantilla de Word sin macros tiene la extensión:', o: ['.docx', '.dotx', '.xltx', '.potx'], c: 1, e: '.dotx es plantilla de Word; .xltx, de Excel; .potx, de PowerPoint.', r: 'Word 365' },
  ],
};
