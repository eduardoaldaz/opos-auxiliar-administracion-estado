// Tema 26 (Bloque II, tema 10). Bases de datos: Access 365. Tablas. Consultas. Formularios. Informes. Relaciones.
// Fuentes: ayuda oficial de Microsoft «Tipos de datos para bases de datos de escritorio de Access» y «Especificaciones de Access»
// (es-es), comprobadas el 9/12/2026.

export default {
  esquema: `
<h3>Conceptos</h3>
<ul>
  <li>Access es un <b>sistema gestor de bases de datos relacionales</b>. Archivo <b>.accdb</b> (antiguo .mdb), con un tamaño máximo de <b>2 GB</b>.</li>
  <li><b>Objetos</b>: <b>tablas</b> (guardan los datos), <b>consultas</b> (preguntan, filtran o modifican datos), <b>formularios</b> (introducir y ver datos en pantalla), <b>informes</b> (presentar e imprimir datos), <b>macros</b> y <b>módulos</b> (VBA).</li>
  <li>En una tabla, cada <b>fila es un registro</b> y cada <b>columna es un campo</b>.</li>
</ul>

<h3>Tablas</h3>
<ul>
  <li>Dos vistas: <b>Vista Hoja de datos</b> (para ver y escribir datos) y <b>Vista Diseño</b> (para definir campos, tipos y propiedades).</li>
  <li><b>Clave principal</b>: campo que identifica de forma única cada registro; no admite duplicados ni valores nulos. Suele ser de tipo <b>Autonumeración</b>.</li>
  <li><b>Tipos de datos</b>:
    <ul>
      <li><b>Texto corto</b> (también llamado Texto breve, hasta <b>255 caracteres</b>) y <b>Texto largo</b>.</li>
      <li><b>Número</b>, <b>Número grande</b>, <b>Moneda</b>.</li>
      <li><b>Fecha/Hora</b>, Fecha/Hora extendida.</li>
      <li><b>Autonumeración</b>, <b>Sí/No</b>, Objeto OLE, <b>Hipervínculo</b>, <b>Datos adjuntos</b>, <b>Calculado</b> y el <b>Asistente para búsquedas</b>.</li>
    </ul></li>
  <li>Propiedades de campo: tamaño, formato, <b>máscara de entrada</b>, valor predeterminado, <b>regla de validación</b> y texto de validación, requerido, indexado.</li>
</ul>

<h3>Relaciones</h3>
<ul>
  <li>Se crean en Herramientas de base de datos › <b>Relaciones</b>, uniendo la clave principal de una tabla con la <b>clave externa</b> de otra.</li>
  <li>Tipos: <b>uno a uno</b>, <b>uno a varios</b> (el más habitual) y <b>varios a varios</b> (se resuelve con una tabla intermedia).</li>
  <li><b>Integridad referencial</b>: impide tener registros «huérfanos», por ejemplo un pedido de un cliente inexistente. Admite <b>actualizar</b> y <b>eliminar en cascada</b>.</li>
</ul>

<h3>Consultas</h3>
<ul>
  <li><b>De selección</b>: la más común; muestra datos que cumplen criterios, sin modificarlos.</li>
  <li><b>De acción</b>: <b>creación de tabla</b>, <b>datos anexados</b>, <b>actualización</b> y <b>eliminación</b>.</li>
  <li>Otras: <b>de parámetros</b> (pide un valor al ejecutarla), de <b>totales</b> (agrupar, sumar, contar), de <b>tablas de referencias cruzadas</b>.</li>
  <li>Criterios:
    <ul>
      <li>Comodines: <b>Como "A*"</b> (empieza por A); <b>*</b> equivale a varios caracteres y <b>?</b> a uno.</li>
      <li>Rangos: <b>Entre 1 Y 10</b>. Valores vacíos: <b>Es Nulo</b>.</li>
      <li>Varios criterios en la misma fila se combinan con <b>Y</b>; en filas distintas («o»), con <b>O</b>.</li>
    </ul></li>
  <li>Se construyen en la <b>cuadrícula QBE</b> de la Vista Diseño o en <b>Vista SQL</b>.</li>
</ul>

<h3>Formularios e informes</h3>
<ul>
  <li><b>Formularios</b>: vistas Formulario, <b>Presentación</b> y Diseño. Sus controles pueden ser <b>dependientes</b> (de un campo), <b>independientes</b> o <b>calculados</b>. Puede haber <b>subformularios</b>.</li>
  <li><b>Informes</b>: vistas Informe, <b>Vista preliminar</b>, Presentación y Diseño. Secciones: encabezado y pie de informe, encabezado y pie de página, encabezados de grupo y <b>Detalle</b>.</li>
</ul>
<h3>Detalles que caen en el examen</h3>
<ul>
  <li>Límites: nombre de un objeto o campo, hasta <b>64 caracteres</b>; Texto corto, <b>255</b>; campo <b>Datos adjuntos</b>, hasta <b>2 GB</b>; base de datos, 2 GB.</li>
  <li>Tipos de datos: Texto corto, <b>Texto largo</b> (más de 255 caracteres), Número, Gran número, Fecha/Hora, Moneda, Autonumeración, Sí/No, Objeto OLE, Hipervínculo, Datos adjuntos, <b>Calculado</b> (su valor sale de una <b>expresión</b> del Generador de expresiones) y Asistente para búsquedas.</li>
  <li>Tamaño del campo Número: <b>Byte</b> (0 a 255), <b>Entero</b> (−32.768 a 32.767), <b>Entero largo</b> (el predeterminado), Simple, Doble, Decimal.</li>
  <li>Propiedades de campo: <b>Regla de validación</b> y su <b>Texto de validación</b> (el mensaje si no se cumple), Valor predeterminado, Requerido, Indexado, Máscara de entrada, Formato.</li>
  <li>Comodines: <b>*</b> cualquier número de caracteres, <b>?</b> un carácter, <b>#</b> un dígito. Rangos: <b>Entre … Y …</b>. Fechas entre almohadillas: #01/01/2026#.</li>
  <li>Consultas: de selección, de <b>totales</b> (Σ), de <b>referencias cruzadas</b> (resume en filas y columnas), de parámetros, de acción (creación de tabla, datos anexados, actualización, eliminación) y de <b>unión</b> (junta los resultados de varias consultas; se escribe en vista SQL). <b>SQL</b>: lenguaje de consulta estructurado.</li>
  <li>Combinaciones: <b>interna</b> (solo registros con coincidencia en las dos tablas) y <b>externa</b> izquierda o derecha (todos los de una tabla y los coincidentes de la otra).</li>
  <li>Vistas de un formulario: <b>Formulario</b> (trabajar con los datos), <b>Presentación</b> (cambiar el diseño viendo los datos) y <b>Diseño</b>. Formulario <b>dividido</b>: vista Formulario y Hoja de datos a la vez.</li>
  <li><b>Clave externa</b>: campo que apunta a la clave principal de otra tabla. <b>Compactar y reparar</b>: reduce el tamaño del archivo y corrige errores. <b>Macros</b> automatizan acciones; los <b>módulos</b> contienen código VBA.</li>
</ul>
`,
  claves: [
    { f: 'Objetos de una base de datos de Access', b: 'Tablas, consultas, formularios, informes, macros y módulos', r: 'Access 365' },
    { f: 'Extensión de una base de datos de Access', b: '.accdb (formato antiguo .mdb)', r: 'Access 365' },
    { f: 'Tamaño máximo de una base de datos .accdb', b: '2 GB (menos el espacio de los objetos del sistema)', r: 'Especificaciones de Access (Microsoft)' },
    { f: 'Máximo de caracteres de un campo Texto corto', b: '255', r: 'Tipos de datos de Access (Microsoft)' },
    { f: 'Clave principal', b: 'Identifica de forma única cada registro; sin duplicados ni nulos', r: 'Access 365' },
    { f: 'Registro / campo', b: 'Registro = fila; campo = columna', r: 'Access 365' },
    { f: 'Relación más habitual', b: 'Uno a varios', r: 'Access 365' },
    { f: 'Integridad referencial', b: 'Evita registros huérfanos; permite actualizar y eliminar en cascada', r: 'Access 365' },
    { f: 'Consultas de acción', b: 'Creación de tabla, datos anexados, actualización y eliminación', r: 'Access 365' },
    { f: 'Consulta de parámetros', b: 'Pide un valor al usuario cada vez que se ejecuta', r: 'Access 365' },
    { f: 'Vista para definir campos y tipos de datos', b: 'Vista Diseño', r: 'Access 365' },
    { f: 'Sección del informe que se repite por cada registro', b: 'Detalle', r: 'Access 365' },
    { f: 'Longitud máxima del nombre de un objeto en Access', b: '64 caracteres', r: 'Especificaciones de Access (Microsoft)' },
    { f: 'Capacidad de un campo Datos adjuntos', b: 'Hasta 2 GB', r: 'Especificaciones de Access (Microsoft)' },
    { f: 'Texto de validación', b: 'El mensaje que aparece cuando el dato no cumple la Regla de validación', r: 'Access 365' },
    { f: 'Comodín # en Access', b: 'Sustituye a un solo dígito (* = varios caracteres; ? = uno)', r: 'Access 365' },
    { f: 'Combinación externa izquierda', b: 'Todos los registros de la primera tabla y solo los coincidentes de la segunda', r: 'Access 365' },
    { f: 'Vista Presentación de un formulario', b: 'Permite cambiar el diseño viendo los datos reales', r: 'Access 365' },
  ],
  preguntas: [
    { q: 'En Access, el objeto que almacena los datos es:', o: ['El formulario', 'La tabla', 'El informe', 'La macro'], c: 1, e: 'Las tablas guardan los datos; consultas, formularios e informes trabajan con ellos.', r: 'Access 365' },
    { q: 'La extensión de una base de datos de Access 365 es:', o: ['.mdb', '.accdb', '.xlsx', '.sql'], c: 1, e: '.accdb es el formato actual; .mdb es el antiguo (hasta Access 2003).', r: 'Access 365' },
    { q: 'El tamaño máximo de una base de datos de Access (.accdb) es:', o: ['1 GB', '2 GB', '4 GB', 'Ilimitado'], c: 1, e: '2 gigabytes, menos el espacio necesario para los objetos del sistema.', r: 'Especificaciones de Access (Microsoft)' },
    { q: 'Un campo de tipo Texto corto admite como máximo:', o: ['64 caracteres', '255 caracteres', '1.024 caracteres', '65.535 caracteres'], c: 1, e: 'Texto corto (o breve): hasta 255 caracteres. Para más, Texto largo.', r: 'Tipos de datos de Access (Microsoft)' },
    { q: 'En una tabla de Access, cada fila corresponde a:', o: ['Un campo', 'Un registro', 'Una consulta', 'Un informe'], c: 1, e: 'Fila = registro; columna = campo.', r: 'Access 365' },
    { q: 'La clave principal de una tabla:', o: ['Puede repetirse', 'Identifica de forma única cada registro y no admite valores nulos', 'Es siempre de tipo texto', 'Es opcional y no tiene efectos'], c: 1, e: 'La clave principal no admite duplicados ni nulos.', r: 'Access 365' },
    { q: 'El tipo de datos que asigna automáticamente un número único y consecutivo a cada nuevo registro es:', o: ['Número', 'Autonumeración', 'Moneda', 'Calculado'], c: 1, e: 'Autonumeración genera un valor único; suele usarse como clave principal.', r: 'Tipos de datos de Access (Microsoft)' },
    { q: 'Para definir los campos de una tabla y sus tipos de datos se utiliza la:', o: ['Vista Hoja de datos', 'Vista Diseño', 'Vista preliminar', 'Vista Formulario'], c: 1, e: 'En la Vista Diseño se definen campos, tipos y propiedades.', r: 'Access 365' },
    { q: 'La propiedad de campo que obliga a introducir los datos con un patrón determinado (por ejemplo, un código postal de 5 cifras) es:', o: ['Valor predeterminado', 'Máscara de entrada', 'Indexado', 'Título'], c: 1, e: 'La máscara de entrada define el formato con el que deben escribirse los datos.', r: 'Access 365' },
    { q: 'Entre una tabla Clientes y una tabla Pedidos (un cliente puede hacer muchos pedidos) la relación es:', o: ['Uno a uno', 'Uno a varios', 'Varios a varios', 'Ninguna'], c: 1, e: 'Cada cliente puede tener varios pedidos y cada pedido es de un solo cliente: uno a varios.', r: 'Access 365' },
    { q: 'La integridad referencial impide, entre otras cosas:', o: ['Crear tablas nuevas', 'Introducir un pedido de un cliente que no existe en la tabla Clientes', 'Ordenar los registros', 'Imprimir informes'], c: 1, e: 'Garantiza que la clave externa siempre se corresponda con un registro existente de la tabla principal.', r: 'Access 365' },
    { q: 'Una relación varios a varios se implementa en Access mediante:', o: ['Un formulario', 'Una tabla intermedia (de unión)', 'Una macro', 'Un informe'], c: 1, e: 'Se descompone en dos relaciones uno a varios con una tabla de unión.', r: 'Access 365' },
    { q: 'La consulta que muestra datos que cumplen unos criterios sin modificar las tablas es la consulta:', o: ['De actualización', 'De selección', 'De eliminación', 'De creación de tabla'], c: 1, e: 'La consulta de selección solo recupera y muestra datos.', r: 'Access 365' },
    { q: '¿Cuál de las siguientes NO es una consulta de acción?', o: ['De actualización', 'De datos anexados', 'De selección', 'De eliminación'], c: 2, e: 'Las de acción modifican datos: creación de tabla, datos anexados, actualización y eliminación. La de selección no modifica.', r: 'Access 365' },
    { q: 'La consulta que solicita al usuario un valor cada vez que se ejecuta es la consulta:', o: ['De parámetros', 'De totales', 'De referencias cruzadas', 'De unión'], c: 0, e: 'La consulta de parámetros muestra un cuadro para introducir el criterio al ejecutarse.', r: 'Access 365' },
    { q: 'En el criterio de una consulta, para obtener los apellidos que empiezan por «Gar» se escribe:', o: ['= "Gar"', 'Como "Gar*"', 'Entre "Gar"', '"*Gar"'], c: 1, e: 'Como con el comodín * después: «Gar*» equivale a cualquier texto que empiece por Gar.', r: 'Access 365' },
    { q: 'El objeto de Access pensado principalmente para introducir y consultar datos en pantalla de forma cómoda es:', o: ['La tabla', 'El formulario', 'El informe', 'El módulo'], c: 1, e: 'El formulario es la interfaz para introducir, ver y modificar datos.', r: 'Access 365' },
    { q: 'El objeto de Access pensado para presentar los datos de forma organizada para imprimirlos es:', o: ['El informe', 'La consulta', 'El formulario', 'La macro'], c: 0, e: 'Los informes presentan y agrupan datos para su impresión.', r: 'Access 365' },
    { q: 'En un informe de Access, la sección que se repite para cada registro es:', o: ['Encabezado del informe', 'Detalle', 'Pie de página', 'Pie del informe'], c: 1, e: 'La sección Detalle muestra cada registro del origen de datos.', r: 'Access 365' },
    { q: 'El número máximo de caracteres del nombre de un objeto (tabla, consulta, formulario…) en Access es:', o: ['32', '64', '128', '255'], c: 1, e: 'Los nombres de objetos y campos admiten hasta 64 caracteres.', r: 'Especificaciones de Access (Microsoft)' },
    { q: 'Un campo de tipo Datos adjuntos de Access puede almacenar como máximo:', o: ['255 KB', '10 MB', '2 GB', 'Sin límite'], c: 2, e: 'Hasta 2 GB, que es también el límite total de la base de datos.', r: 'Especificaciones de Access (Microsoft)' },
    { q: 'Para guardar observaciones de más de 255 caracteres en un campo se usa el tipo:', o: ['Texto corto', 'Texto largo', 'Hipervínculo', 'Número'], c: 1, e: 'Texto largo (antes «Memo») admite textos extensos.', r: 'Access 365' },
    { q: 'El valor de un campo de tipo Calculado se obtiene:', o: ['Escribiéndolo a mano en cada registro', 'Con una expresión, normalmente creada en el Generador de expresiones', 'Con una macro', 'Importándolo de Excel'], c: 1, e: 'El campo Calculado muestra el resultado de una expresión que usa otros campos de la tabla.', r: 'Access 365' },
    { q: 'El tamaño predeterminado de un campo de tipo Número en Access es:', o: ['Byte', 'Entero', 'Entero largo', 'Doble'], c: 2, e: 'Por defecto es Entero largo. Byte admite de 0 a 255 y Entero de −32.768 a 32.767.', r: 'Access 365' },
    { q: 'La propiedad de campo que contiene el mensaje que aparece cuando un dato no cumple la regla de validación es:', o: ['Título', 'Texto de validación', 'Máscara de entrada', 'Formato'], c: 1, e: 'Regla de validación define la condición; Texto de validación, el aviso.', r: 'Access 365' },
    { q: 'La propiedad que hace que un campo tenga un valor ya escrito en cada registro nuevo es:', o: ['Requerido', 'Valor predeterminado', 'Indexado', 'Lugares decimales'], c: 1, e: 'Valor predeterminado rellena el campo al crear el registro, aunque se puede cambiar.', r: 'Access 365' },
    { q: 'En un criterio de Access, el comodín # sustituye a:', o: ['Cualquier número de caracteres', 'Un solo carácter cualquiera', 'Un solo dígito', 'Un espacio'], c: 2, e: '* = cualquier número de caracteres; ? = un carácter; # = un dígito.', r: 'Access 365' },
    { q: 'Para obtener en una consulta las fechas de 2026 se escribe en el criterio:', o: ['Entre #01/01/2026# Y #31/12/2026#', 'De 01/01/2026 a 31/12/2026', '>2026', '="2026"'], c: 0, e: 'Entre … Y … define un rango; las fechas van entre almohadillas.', r: 'Access 365' },
    { q: 'La consulta que resume datos agrupándolos a la vez por filas y por columnas, como una tabla de doble entrada, es la consulta de:', o: ['Referencias cruzadas', 'Datos anexados', 'Parámetros', 'Eliminación'], c: 0, e: 'La consulta de referencias cruzadas calcula sumas, promedios o recuentos en una tabla de doble entrada.', r: 'Access 365' },
    { q: 'La consulta que junta en un único resultado los registros de varias consultas de selección, y que se escribe en la vista SQL, es la consulta de:', o: ['Unión', 'Actualización', 'Creación de tabla', 'Totales'], c: 0, e: 'La consulta de unión usa la instrucción UNION de SQL.', r: 'Access 365' },
    { q: 'La combinación entre dos tablas que devuelve todos los registros de la primera y solo los coincidentes de la segunda es:', o: ['Combinación interna', 'Combinación externa izquierda', 'Producto cartesiano', 'Autocombinación'], c: 1, e: 'La combinación interna solo devuelve los registros que coinciden en las dos tablas.', r: 'Access 365' },
    { q: 'SQL es:', o: ['Un tipo de campo', 'Un lenguaje de consulta estructurado para trabajar con bases de datos relacionales', 'Un formato de archivo de Access', 'Un asistente de informes'], c: 1, e: 'Structured Query Language: SELECT, INSERT, UPDATE, DELETE…', r: 'Access 365' },
    { q: 'La vista de un formulario que permite cambiar el diseño mientras se ven los datos reales es la vista:', o: ['Formulario', 'Presentación', 'Diseño', 'Hoja de datos'], c: 1, e: 'En vista Presentación se ajustan tamaños y posiciones con los datos a la vista; la vista Diseño no muestra datos.', r: 'Access 365' },
    { q: 'Un formulario dividido muestra:', o: ['Dos tablas a la vez', 'Al mismo tiempo la vista Formulario y la vista Hoja de datos', 'Un formulario en dos páginas', 'Un formulario y un informe'], c: 1, e: 'Arriba un registro en vista Formulario y abajo la Hoja de datos, sincronizados.', r: 'Access 365' },
    { q: 'El campo de una tabla que contiene valores de la clave principal de otra tabla, para relacionarlas, es:', o: ['La clave externa', 'El índice duplicado', 'La máscara de entrada', 'El campo calculado'], c: 0, e: 'La clave externa (foránea) es el lado «varios» de una relación uno a varios.', r: 'Access 365' },
    { q: 'Para reducir el tamaño del archivo de una base de datos y corregir errores se usa:', o: ['Compactar y reparar base de datos', 'Exportar a Excel', 'Documentador de base de datos', 'Analizar rendimiento'], c: 0, e: 'Archivo › Información › Compactar y reparar base de datos.', r: 'Access 365' },
  ],
};
