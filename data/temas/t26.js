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
  ],
};
