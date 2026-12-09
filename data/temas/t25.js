// Tema 25 (Bloque II, tema 9). Hojas de cálculo: Excel 365. Libros, hojas y celdas. Introducción y edición de datos.
// Fórmulas y funciones. Gráficos. Gestión de datos. Personalización del entorno de trabajo.
// Fuentes: ayuda oficial de Microsoft «Métodos abreviados de teclado de Excel» y «Especificaciones y límites de Excel»
// (es-es), comprobadas el 9/12/2026. Nombres de funciones en la versión en español.

export default {
  esquema: `
<h3>Libros, hojas y celdas</h3>
<ul>
  <li><b>Libro</b> = archivo <b>.xlsx</b> (con macros <b>.xlsm</b>; plantilla <b>.xltx</b>; antiguo .xls; también <b>.csv</b>). Contiene <b>hojas</b>. Un libro nuevo trae <b>1 hoja</b> por defecto.</li>
  <li>Cada hoja tiene <b>1.048.576 filas</b> (números) y <b>16.384 columnas</b> (letras, hasta la <b>XFD</b>). Una <b>celda</b> se nombra por columna y fila (B7). Un <b>rango</b> se escribe A1:C5.</li>
  <li>Ancho máximo de columna: <b>255 caracteres</b>.</li>
  <li><b>Cuadro de nombres</b> (a la izquierda de la barra de fórmulas): muestra la celda activa y permite nombrar rangos. <b>Barra de fórmulas</b>: muestra el contenido real de la celda.</li>
  <li>Hojas: insertar con <b>Mayús+F11</b> o el botón +. Cambiar de hoja con <b>Ctrl+AvPág / Ctrl+RePág</b>.</li>
</ul>

<h3>Introducir y editar datos</h3>
<ul>
  <li>Tipos: texto (se alinea a la <b>izquierda</b>), números y fechas (a la <b>derecha</b>), fórmulas (empiezan por <b>=</b>).</li>
  <li><b>F2</b>: editar la celda activa. <b>Ctrl+Inicio</b>: ir al principio de la hoja. <b>Ctrl+;</b>: fecha actual. <b>Ctrl+1</b>: Formato de celdas.</li>
  <li><b>Controlador de relleno</b> (cuadrito de la esquina de la celda): copia o crea <b>series</b> (lunes, martes…; 1, 2, 3…). <b>Relleno rápido</b>: completa según un patrón.</li>
  <li><b>Inmovilizar paneles</b> (Vista): fija filas o columnas de títulos al desplazarse. <b>Formato condicional</b> (Inicio): da formato según el valor.</li>
</ul>

<h3>Fórmulas y referencias</h3>
<ul>
  <li>Operadores: + − * / ^ (potencia), &amp; (unir texto), comparación = &gt; &lt; &gt;= &lt;= &lt;&gt;. Prioridad: paréntesis, potencia, * y /, + y −.</li>
  <li><b>Relativa</b> (A1): cambia al copiar. <b>Absoluta</b> ($A$1): no cambia. <b>Mixta</b> ($A1 o A$1). <b>F4</b> alterna entre ellas al editar la fórmula.</li>
  <li>Referencia a otra hoja: <b>Hoja2!A1</b>.</li>
  <li>Errores:
    <ul>
      <li><b>#¡DIV/0!</b>: división por cero.</li>
      <li><b>#¿NOMBRE?</b>: nombre de función o rango no reconocido.</li>
      <li><b>#¡REF!</b>: referencia no válida (por ejemplo, celda eliminada).</li>
      <li><b>#¡VALOR!</b>: tipo de dato erróneo.</li>
      <li><b>#N/D</b>: valor no disponible (búsquedas sin resultado).</li>
      <li><b>#####</b>: la columna es demasiado estrecha.</li>
    </ul></li>
</ul>

<h3>Funciones básicas (en español)</h3>
<ul>
  <li><b>SUMA</b>, <b>PROMEDIO</b>, <b>MAX</b>, <b>MIN</b>.</li>
  <li><b>CONTAR</b>: celdas con números. <b>CONTARA</b>: celdas no vacías. <b>CONTAR.BLANCO</b>: celdas vacías.</li>
  <li>Condicionales: <b>SI</b>(prueba; si_verdadero; si_falso), <b>SUMAR.SI</b>, <b>CONTAR.SI</b>, <b>Y</b>, <b>O</b>.</li>
  <li>Búsqueda: <b>BUSCARV</b>, <b>BUSCARX</b>. Fecha: <b>HOY</b>(), <b>AHORA</b>(). Redondeo: <b>REDONDEAR</b>. Texto: <b>CONCAT</b>, <b>MAYUSC</b>.</li>
  <li><b>Alt+=</b> inserta la Autosuma (SUMA). En la versión española, los argumentos se separan con <b>punto y coma</b>.</li>
</ul>

<h3>Gráficos y gestión de datos</h3>
<ul>
  <li>Gráficos (pestaña Insertar): columnas, barras, líneas, <b>circular</b> (para partes de un todo, una sola serie), áreas, dispersión, combinados. Con <b>F11</b> se crea un gráfico en una hoja aparte.</li>
  <li>Pestaña <b>Datos</b>: <b>Ordenar</b>, <b>Filtro</b> (autofiltro), Quitar duplicados, <b>Validación de datos</b>, <b>Subtotales</b>, Texto en columnas, Obtener datos.</li>
  <li><b>Tablas</b> (Ctrl+T o Insertar › Tabla) y <b>Tablas dinámicas</b> (Insertar › Tabla dinámica), que resumen grandes volúmenes de datos.</li>
</ul>
`,
  claves: [
    { f: 'Filas y columnas de una hoja de Excel', b: '1.048.576 filas por 16.384 columnas (última columna XFD)', r: 'Especificaciones y límites de Excel (Microsoft)' },
    { f: 'Extensión de un libro de Excel con macros', b: '.xlsm (sin macros .xlsx; plantilla .xltx)', r: 'Excel 365' },
    { f: 'F4 al editar una fórmula', b: 'Alterna referencias relativas, absolutas y mixtas', r: 'Atajos de Excel (Microsoft)' },
    { f: 'F2 en Excel', b: 'Editar la celda activa', r: 'Atajos de Excel (Microsoft)' },
    { f: 'Alt+=', b: 'Insertar la Autosuma (función SUMA)', r: 'Atajos de Excel (Microsoft)' },
    { f: 'Ctrl+1 en Excel', b: 'Formato de celdas', r: 'Atajos de Excel (Microsoft)' },
    { f: 'Mayús+F11', b: 'Insertar una hoja nueva', r: 'Atajos de Excel (Microsoft)' },
    { f: 'Ctrl+; (punto y coma)', b: 'Insertar la fecha actual', r: 'Atajos de Excel (Microsoft)' },
    { f: 'Referencia absoluta', b: '$A$1: no cambia al copiar la fórmula', r: 'Excel 365' },
    { f: 'CONTAR vs. CONTARA', b: 'CONTAR: celdas con números; CONTARA: celdas no vacías', r: 'Excel 365' },
    { f: 'Error #¡DIV/0!', b: 'División entre cero (o entre celda vacía)', r: 'Excel 365' },
    { f: 'Error #¿NOMBRE?', b: 'Excel no reconoce el nombre de una función o rango', r: 'Excel 365' },
    { f: 'Inmovilizar paneles', b: 'Pestaña Vista: fija filas o columnas al desplazarse', r: 'Excel 365' },
    { f: 'Sintaxis de SI', b: '=SI(prueba_lógica; valor_si_verdadero; valor_si_falso)', r: 'Excel 365' },
  ],
  preguntas: [
    { q: '¿Cuántas filas tiene una hoja de cálculo de Excel 365?', o: ['65.536', '1.048.576', '16.384', '1.000.000'], c: 1, e: 'Una hoja tiene 1.048.576 filas por 16.384 columnas.', r: 'Especificaciones y límites de Excel (Microsoft)' },
    { q: '¿Cuántas columnas tiene una hoja de cálculo de Excel 365?', o: ['256', '1.024', '16.384', '65.536'], c: 2, e: '16.384 columnas, de la A a la XFD.', r: 'Especificaciones y límites de Excel (Microsoft)' },
    { q: 'Un libro de Excel que contiene macros se guarda con la extensión:', o: ['.xlsx', '.xlsm', '.xltx', '.csv'], c: 1, e: '.xlsm es el libro habilitado para macros.', r: 'Excel 365' },
    { q: 'Al editar una fórmula en Excel, la tecla F4 sirve para:', o: ['Repetir la última acción solamente', 'Alternar entre referencias relativas, absolutas y mixtas', 'Insertar una función', 'Calcular la hoja'], c: 1, e: 'Con una referencia seleccionada en la fórmula, F4 recorre las combinaciones de referencias absolutas y relativas.', r: 'Atajos de Excel (Microsoft)' },
    { q: 'La referencia $B$3 es:', o: ['Relativa', 'Absoluta', 'Mixta', 'Circular'], c: 1, e: 'Con $ delante de columna y fila, la referencia es absoluta: no cambia al copiar la fórmula.', r: 'Excel 365' },
    { q: 'Si en C1 está la fórmula =A1+B1 y se copia a C2, la fórmula de C2 será:', o: ['=A1+B1', '=A2+B2', '=$A$1+$B$1', '=C1'], c: 1, e: 'Las referencias relativas se ajustan al copiarlas: al bajar una fila, A1 pasa a A2 y B1 a B2.', r: 'Excel 365' },
    { q: 'En Excel, la tecla F2:', o: ['Cambia el nombre de la hoja', 'Permite editar la celda activa', 'Guarda el libro', 'Abre la ayuda'], c: 1, e: 'F2 edita la celda activa.', r: 'Atajos de Excel (Microsoft)' },
    { q: 'Alt+= en Excel:', o: ['Inserta la fórmula SUMA (Autosuma)', 'Inserta una fila', 'Abre el cuadro de fórmulas', 'Compara celdas'], c: 0, e: 'Alt+signo igual inserta la fórmula Suma.', r: 'Atajos de Excel (Microsoft)' },
    { q: 'Para abrir el cuadro de diálogo Formato de celdas se pulsa:', o: ['Ctrl+1', 'Ctrl+F', 'Alt+F1', 'Ctrl+Mayús+F'], c: 0, e: 'Ctrl+1 abre Formato de celdas.', r: 'Atajos de Excel (Microsoft)' },
    { q: 'Ctrl+; en una celda de Excel inserta:', o: ['La hora actual', 'La fecha actual', 'Un comentario', 'Un salto de línea'], c: 1, e: 'Ctrl+punto y coma inserta la fecha actual.', r: 'Atajos de Excel (Microsoft)' },
    { q: 'La función que cuenta las celdas NO vacías de un rango es:', o: ['CONTAR', 'CONTARA', 'CONTAR.BLANCO', 'SUMA'], c: 1, e: 'CONTARA cuenta las celdas no vacías; CONTAR solo las que contienen números.', r: 'Excel 365' },
    { q: 'La fórmula =SI(A1>=5;"Apto";"No apto") devuelve, si A1 vale 4:', o: ['Apto', 'No apto', '4', 'FALSO'], c: 1, e: 'Como 4 no es mayor o igual que 5, la prueba es falsa y devuelve el tercer argumento.', r: 'Excel 365' },
    { q: 'El resultado de =2+3*2^2 es:', o: ['20', '14', '100', '22'], c: 1, e: 'Primero la potencia (2^2 = 4), luego la multiplicación (3*4 = 12) y por último la suma (2+12 = 14).', r: 'Excel 365' },
    { q: 'El error #¡DIV/0! indica que:', o: ['La columna es estrecha', 'Se divide un número entre cero', 'La función no existe', 'Falta un paréntesis'], c: 1, e: '#¡DIV/0! aparece al dividir entre cero o entre una celda vacía.', r: 'Excel 365' },
    { q: 'Si una celda muestra ##### lo más probable es que:', o: ['La fórmula sea errónea', 'La columna no sea lo bastante ancha para mostrar el valor', 'El archivo esté dañado', 'Haya una referencia circular'], c: 1, e: 'Las almohadillas indican que el contenido (normalmente un número o fecha) no cabe en el ancho de la columna.', r: 'Excel 365' },
    { q: 'Para que la fila de títulos permanezca visible al desplazarse hacia abajo se usa:', o: ['Inmovilizar paneles', 'Ocultar fila', 'Proteger hoja', 'Formato condicional'], c: 0, e: 'Vista › Inmovilizar paneles › Inmovilizar fila superior.', r: 'Excel 365' },
    { q: 'Para mostrar solo las filas que cumplen un criterio, sin borrar las demás, se usa:', o: ['Ordenar', 'Filtro', 'Quitar duplicados', 'Subtotales'], c: 1, e: 'Datos › Filtro oculta temporalmente las filas que no cumplen el criterio.', r: 'Excel 365' },
    { q: 'La herramienta de Excel que resume y reorganiza grandes cantidades de datos arrastrando campos a filas, columnas y valores es:', o: ['La tabla dinámica', 'El formato condicional', 'La validación de datos', 'El relleno rápido'], c: 0, e: 'Insertar › Tabla dinámica.', r: 'Excel 365' },
    { q: 'Para representar el porcentaje que supone cada parte respecto de un total (una sola serie) el gráfico más adecuado es:', o: ['De líneas', 'Circular', 'De dispersión', 'De áreas apiladas'], c: 1, e: 'El gráfico circular muestra la proporción de cada parte respecto del total de una serie.', r: 'Excel 365' },
    { q: 'Para restringir lo que se puede escribir en una celda (por ejemplo, solo números entre 1 y 10) se usa:', o: ['Validación de datos', 'Formato condicional', 'Proteger libro', 'Autocorrección'], c: 0, e: 'Datos › Validación de datos.', r: 'Excel 365' },
    { q: 'Para referirse a la celda A1 de la hoja llamada Hoja2 desde otra hoja se escribe:', o: ['Hoja2:A1', 'Hoja2!A1', 'Hoja2#A1', 'A1@Hoja2'], c: 1, e: 'Se usa el nombre de la hoja seguido de un signo de exclamación: Hoja2!A1.', r: 'Excel 365' },
  ],
};
