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
<h3>Detalles que caen en el examen</h3>
<ul>
  <li>Excel interpreta lo que se escribe: <b>20-2</b> o <b>20/2</b> se convierte en la fecha <b>20-feb</b>. Las fechas son números: el <b>1</b> con formato de fecha es el <b>01/01/1900</b>. <b>0,758</b> con formato Porcentaje sin decimales muestra <b>76 %</b>.</li>
  <li><b>#####</b>: el valor no cabe en la columna (o es una fecha u hora negativa).</li>
  <li>Funciones de fecha: <b>HOY()</b> (fecha), <b>AHORA()</b> (fecha y hora), <b>DIASEM(fecha;2)</b> (1 = lunes … 7 = domingo), DIA, MES, AÑO, SIFECHA.</li>
  <li>Texto: <b>CONCAT</b>, <b>UNIRCADENAS</b>(delimitador; omitir vacíos; textos), &amp;, IZQUIERDA, DERECHA, EXTRAE, LARGO, MAYUSC, MINUSC, ESPACIOS. Expresiones regulares (365): <b>REGEXPRUEBA</b> (VERDADERO/FALSO), REGEXEXTRAER, REGEXREEMPLAZAR.</li>
  <li>Búsqueda: <b>BUSCARX</b> (moderna: busca en cualquier dirección y tiene valor si no se encuentra), BUSCARV, COINCIDIR, INDICE. Condicionales: <b>SUMAR.SI</b>, <b>CONTAR.SI</b>, PROMEDIO.SI y sus versiones .CONJUNTO. Lógicas: <b>SI, Y, O, NO, SI.ERROR</b>. <b>REDONDEAR</b>(número; decimales).</li>
  <li><b>F11</b>: gráfico en una hoja nueva. <b>Alt+F1</b>: gráfico en la hoja actual. Gráfico de <b>dispersión (XY)</b>: puntos con valores en intervalos irregulares.</li>
  <li><b>Segmentación de datos</b>: botones para filtrar de forma visual tablas y tablas dinámicas. <b>Texto en columnas</b> (Datos): divide el contenido de una celda. <b>Quitar duplicados</b> (Datos). <b>Validación de datos › Lista</b>: lista desplegable.</li>
  <li><b>Formato condicional</b>: resaltar reglas, barras de datos, escalas de color y conjuntos de iconos. <b>Referencia circular</b>: la fórmula se refiere a su propia celda.</li>
  <li><b>Proteger hoja</b>: impide cambiar celdas bloqueadas. <b>Proteger libro (estructura)</b>: impide insertar, borrar, mover, renombrar u ocultar hojas.</li>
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
    { f: 'Escribir 20-2 en una celda sin formato', b: 'Excel lo convierte en la fecha 20-feb', r: 'Exámenes del INAP' },
    { f: 'DIASEM(fecha;2)', b: 'Día de la semana: 1 = lunes … 7 = domingo', r: 'Excel 365' },
    { f: 'REGEXPRUEBA', b: 'Comprueba si un texto coincide con un patrón: VERDADERO o FALSO', r: 'Excel 365' },
    { f: 'F11 / Alt+F1 en Excel', b: 'F11: gráfico en hoja nueva. Alt+F1: gráfico en la hoja actual', r: 'Atajos de Excel (Microsoft)' },
    { f: 'Segmentación de datos', b: 'Botones para filtrar visualmente tablas y tablas dinámicas', r: 'Excel 365' },
    { f: 'BUSCARX', b: 'Busca en cualquier dirección y permite indicar qué devolver si no encuentra nada', r: 'Excel 365' },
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
    { q: 'En una celda de Excel en español sin formato se escribe 20-2 y se pulsa Entrar. Se mostrará:', o: ['18', '20-2', '20-feb', '#¡VALOR!'], c: 2, e: 'Excel lo interpreta como fecha (día 20 de febrero del año en curso).', r: 'Exámenes del INAP' },
    { q: 'Una celda contiene el número 1 y se le aplica formato de Fecha corta. Mostrará:', o: ['01/01/1900', '01/01/2000', '1', 'La fecha de hoy'], c: 0, e: 'Excel guarda las fechas como números de serie: el 1 es el 1 de enero de 1900.', r: 'Excel 365' },
    { q: 'Una celda con el valor 0,758 recibe formato Porcentaje sin decimales. Mostrará:', o: ['0,76 %', '75,8 %', '76 %', '758 %'], c: 2, e: '0,758 = 75,8 %; sin decimales se redondea a 76 %.', r: 'Excel 365' },
    { q: 'Para obtener el día de la semana de la fecha de A1 como número del 1 (lunes) al 7 (domingo) se usa:', o: ['=DIA(A1)', '=DIASEM(A1;2)', '=DIASEM(A1;1)', '=SEMANA(A1)'], c: 1, e: 'Con el tipo 2, DIASEM devuelve 1 para el lunes y 7 para el domingo. Con el tipo 1 empieza en domingo.', r: 'Excel 365' },
    { q: 'La función que devuelve la fecha y la hora actuales es:', o: ['HOY()', 'AHORA()', 'FECHA()', 'HORA()'], c: 1, e: 'AHORA() devuelve fecha y hora; HOY() solo la fecha.', r: 'Excel 365' },
    { q: 'La función de Excel 365 que comprueba si un texto coincide con un patrón (expresión regular) y devuelve VERDADERO o FALSO es:', o: ['REGEXPRUEBA', 'COINCIDIR', 'ESTEXTO', 'ENCONTRAR'], c: 0, e: 'REGEXPRUEBA; REGEXEXTRAER extrae la coincidencia y REGEXREEMPLAZAR la sustituye.', r: 'Excel 365' },
    { q: 'La función moderna que busca un valor en un rango y devuelve el dato correspondiente de otro rango, en cualquier dirección, es:', o: ['BUSCARV', 'BUSCARX', 'INDICE', 'ELEGIR'], c: 1, e: 'BUSCARX sustituye con ventaja a BUSCARV y BUSCARH.', r: 'Excel 365' },
    { q: 'Para unir el texto de varias celdas separándolo con un delimitador (por ejemplo, «, ») y omitiendo las vacías se usa:', o: ['UNIRCADENAS', 'CONCATENAR', 'EXTRAE', 'TEXTO'], c: 0, e: 'UNIRCADENAS(delimitador; ignorar_vacías; texto1; …).', r: 'Excel 365' },
    { q: 'Para sumar los importes de B2:B50 solo de las filas en que A2:A50 dice «Madrid» se usa:', o: ['=SUMA(B2:B50;"Madrid")', '=SUMAR.SI(A2:A50;"Madrid";B2:B50)', '=CONTAR.SI(A2:A50;"Madrid")', '=SI(A2:A50="Madrid";SUMA(B2:B50))'], c: 1, e: 'SUMAR.SI(rango del criterio; criterio; rango que se suma).', r: 'Excel 365' },
    { q: 'El resultado de =REDONDEAR(2,567;2) es:', o: ['2,56', '2,57', '2,6', '3'], c: 1, e: 'Redondea a dos decimales: 2,567 → 2,57.', r: 'Excel 365' },
    { q: '¿Cuál de estas funciones pertenece a la categoría Lógicas?', o: ['SUMA', 'Y', 'HOY', 'LARGO'], c: 1, e: 'Lógicas: SI, Y, O, NO, SI.ERROR, VERDADERO, FALSO…', r: 'Excel 365' },
    { q: 'Pulsar F11 con un rango de datos seleccionado:', o: ['Crea un gráfico en una hoja nueva', 'Guarda el libro', 'Crea un gráfico en la hoja actual', 'Abre la ayuda'], c: 0, e: 'F11 crea un gráfico en una hoja de gráfico nueva; Alt+F1, en la hoja actual.', r: 'Atajos de Excel (Microsoft)' },
    { q: 'El gráfico que representa puntos con valores numéricos en ambos ejes, útil para datos en intervalos irregulares, es el de:', o: ['Columnas', 'Dispersión (XY)', 'Circular', 'Anillos'], c: 1, e: 'El gráfico de dispersión muestra la relación entre dos variables numéricas.', r: 'Excel 365' },
    { q: 'La utilidad de la segmentación de datos en Excel es:', o: ['Dividir una celda en varias', 'Filtrar de forma visual tablas y tablas dinámicas con botones', 'Proteger partes de la hoja', 'Separar el libro en archivos'], c: 1, e: 'Insertar › Segmentación de datos añade botones para filtrar con un clic.', r: 'Excel 365' },
    { q: 'Para separar en dos columnas el nombre y el apellido que están juntos en una misma celda se usa:', o: ['Datos › Texto en columnas', 'Combinar y centrar', 'Inicio › Ajustar texto', 'Inmovilizar paneles'], c: 0, e: 'Texto en columnas divide el contenido según un delimitador (espacio, coma…) o un ancho fijo.', r: 'Excel 365' },
    { q: 'Para que una celda ofrezca una lista desplegable de valores permitidos se usa:', o: ['Validación de datos con la opción Lista', 'Formato condicional', 'Autofiltro', 'Relleno rápido'], c: 0, e: 'Datos › Validación de datos › Permitir: Lista.', r: 'Excel 365' },
    { q: '¿Cuál de estas opciones NO forma parte del formato condicional?', o: ['Barras de datos', 'Escalas de color', 'Conjuntos de iconos', 'Minigráficos'], c: 3, e: 'Los minigráficos se insertan desde Insertar › Minigráficos; no son formato condicional.', r: 'Excel 365' },
    { q: 'Si en A1 se escribe =A1+1, Excel avisa de:', o: ['Un error #¡REF!', 'Una referencia circular', 'Un error #N/D', 'Nada'], c: 1, e: 'La fórmula depende de su propia celda: es una referencia circular.', r: 'Excel 365' },
  ],
};
