// Tema 21 (Bloque II, tema 5). Informática básica: hardware y software. Sistemas de almacenamiento.
// Sistemas operativos. Nociones básicas de seguridad de la información.
// Fuentes: conceptos generales de informática; ENS (RD 311/2022, BOE) para la seguridad en la Administración.

export default {
  esquema: `
<h3>Hardware y software</h3>
<ul>
  <li><b>Hardware</b>: la parte física (procesador, memoria, discos, periféricos). <b>Software</b>: los programas. El <b>sistema operativo</b> es software de base; Word o Excel son software de aplicación.</li>
  <li><b>CPU o procesador</b>: ejecuta las instrucciones. Tiene la <b>unidad de control</b>, que dirige, y la <b>unidad aritmético-lógica (ALU)</b>, que calcula.</li>
  <li><b>Memoria RAM</b>: de trabajo, rápida y <b>volátil</b> (se borra al apagar). <b>ROM</b>: solo lectura, no volátil. El firmware de arranque es la <b>BIOS</b> o, en los equipos actuales, <b>UEFI</b>.</li>
  <li><b>Periféricos</b>: de <b>entrada</b> (teclado, ratón, escáner, micrófono), de <b>salida</b> (monitor, impresora, altavoces) y de <b>entrada/salida</b> (pantalla táctil, impresora multifunción, disco externo).</li>
</ul>

<h3>Unidades de información</h3>
<ul>
  <li><b>Bit</b>: 0 o 1, la unidad mínima. <b>Byte</b> = <b>8 bits</b>, un carácter.</li>
  <li>Tradicionalmente, en informática, cada unidad son <b>1024</b> de la anterior: 1 KB = 1024 bytes; luego MB, GB, TB y PB. (En el sistema internacional, 1 kB = 1000 bytes y 1 KiB = 1024 bytes.)</li>
</ul>

<h3>Almacenamiento</h3>
<ul>
  <li><b>Disco duro (HDD)</b>: magnético, con piezas móviles. <b>SSD</b>: memoria flash, sin piezas móviles, mucho más rápido.</li>
  <li><b>Ópticos</b>: CD (unos 700 MB), DVD (4,7 GB por capa), Blu-ray (25 GB por capa). <b>USB</b> y tarjetas SD: memoria flash.</li>
  <li><b>Nube</b>: almacenamiento en servidores remotos a través de Internet (por ejemplo, OneDrive).</li>
</ul>

<h3>Sistemas operativos</h3>
<ul>
  <li>Gestionan el hardware y hacen de intermediario con el usuario y los programas: Windows, macOS, Linux (software libre), Android, iOS.</li>
  <li><b>Software libre</b>: permite usar, estudiar, modificar y distribuir el programa. <b>Propietario</b>: con restricciones de licencia. <b>Freeware</b>: gratis, pero no necesariamente libre. <b>Shareware</b>: prueba gratuita limitada.</li>
</ul>

<h3>Seguridad de la información</h3>
<ul>
  <li>Dimensiones básicas: <b>confidencialidad</b> (solo accede quien debe), <b>integridad</b> (no se altera) y <b>disponibilidad</b> (accesible cuando se necesita). El ENS añade <b>autenticidad</b> y <b>trazabilidad</b>.</li>
  <li><b>Malware</b>:
    <ul>
      <li><b>Virus</b>: necesita un archivo huésped.</li>
      <li><b>Gusano</b>: se propaga solo por la red.</li>
      <li><b>Troyano</b>: se hace pasar por un programa legítimo.</li>
      <li><b>Ransomware</b>: cifra los datos y pide un rescate.</li>
      <li><b>Spyware</b>: espía. <b>Adware</b>: publicidad.</li>
    </ul></li>
  <li><b>Phishing</b>: engaño, normalmente por correo, que suplanta a una entidad para robar credenciales. Por SMS se llama <b>smishing</b>.</li>
  <li><b>Copias de seguridad</b>:
    <ul>
      <li><b>Completa</b>: copia todo.</li>
      <li><b>Incremental</b>: lo cambiado desde la <b>última copia de cualquier tipo</b>.</li>
      <li><b>Diferencial</b>: lo cambiado desde la <b>última completa</b>.</li>
      <li>Regla <b>3-2-1</b>: 3 copias, en 2 soportes distintos, 1 fuera de la oficina.</li>
    </ul></li>
  <li>Buenas prácticas: contraseñas robustas, <b>autenticación en dos factores</b>, actualizar el sistema, cortafuegos y antivirus, bloquear el equipo al levantarse (Win+L).</li>
  <li>En la Administración rige el <b>Esquema Nacional de Seguridad</b> (<b>RD 311/2022</b>). El <b>CCN-CERT</b> es la capacidad de respuesta a incidentes del Centro Criptológico Nacional.</li>
</ul>
<h3>Detalles que caen en el examen</h3>
<ul>
  <li>Unidades de mayor a menor: <b>EB &gt; PB &gt; TB &gt; GB &gt; MB &gt; KB</b>. Base binaria (1 KB = 1.024 bytes).</li>
  <li><b>OCR</b>: reconocimiento óptico de caracteres (pasa una imagen escaneada a texto editable). <b>Disipador</b>: recoge el calor del procesador; el ventilador lo expulsa. <b>Caché</b>: memoria pequeña y muy rápida entre CPU y RAM. <b>GPU</b>: procesador gráfico.</li>
  <li>Periféricos de <b>entrada</b>: teclado, ratón, escáner, micrófono. De <b>salida</b>: monitor, impresora, <b>plóter</b> (planos), altavoces. De <b>entrada/salida</b>: pantalla táctil, impresora multifunción. <b>HDMI</b> lleva vídeo y audio digital.</li>
  <li>Intel fabricó el <b>primer microprocesador</b> comercial (4004, 1971). <b>Python</b> es un lenguaje de programación. <b>Unicode / UTF-8</b> es la codificación de caracteres más usada. Un número como <b>6,21</b> es un dato real (coma flotante).</li>
  <li>Sistemas de numeración: binario (base 2), octal (8), decimal (10), <b>hexadecimal (16</b>, cifras 0-9 y A-F).</li>
  <li>Seguridad (ISO/IEC 27000): <b>amenaza</b> = causa potencial de un incidente; <b>vulnerabilidad</b> = debilidad que puede explotar una amenaza; <b>riesgo</b> = efecto de la incertidumbre (probabilidad × impacto). <b>SGSI</b>: sistema de gestión de la seguridad de la información.</li>
  <li><b>Ingeniería social</b>: manipular a las personas para que revelen información o hagan algo. Variantes del phishing: <b>smishing</b> (SMS) y <b>vishing</b> (llamada de voz). <b>Troyano</b>: se hace pasar por un programa legítimo. <b>Spyware</b>: espía. <b>Adware</b>: publicidad.</li>
  <li>Copias: <b>completa</b>; <b>diferencial</b> (cambios desde la última completa); <b>incremental</b> (cambios desde la última copia de cualquier tipo).</li>
  <li><b>Doble factor</b>: combinar dos de «algo que sabes» (contraseña), «algo que tienes» (móvil, tarjeta) y «algo que eres» (huella). <b>CCN-CERT</b>: equipo de respuesta a incidentes del Centro Criptológico Nacional para el sector público.</li>
</ul>
`,
  claves: [
    { f: 'Partes de la CPU', b: 'Unidad de control y unidad aritmético-lógica (ALU)', r: 'Informática básica' },
    { f: 'Memoria volátil de trabajo', b: 'La RAM: se borra al apagar el equipo', r: 'Informática básica' },
    { f: 'Equivalencia del byte', b: '8 bits', r: 'Informática básica' },
    { f: '1 KB (uso tradicional en informática)', b: '1024 bytes', r: 'Informática básica' },
    { f: 'Periféricos de entrada/salida', b: 'Pantalla táctil, impresora multifunción, disco externo', r: 'Informática básica' },
    { f: 'Diferencia HDD / SSD', b: 'HDD: magnético, con piezas móviles; SSD: memoria flash, sin piezas móviles y más rápido', r: 'Informática básica' },
    { f: 'Dimensiones básicas de la seguridad', b: 'Confidencialidad, integridad y disponibilidad (+ autenticidad y trazabilidad en el ENS)', r: 'RD 311/2022 (ENS)' },
    { f: 'Ransomware', b: 'Malware que cifra los datos y pide un rescate', r: 'Seguridad de la información' },
    { f: 'Troyano', b: 'Malware que se presenta como un programa legítimo', r: 'Seguridad de la información' },
    { f: 'Phishing', b: 'Suplantar a una entidad (normalmente por correo) para robar datos o credenciales', r: 'Seguridad de la información' },
    { f: 'Copia incremental vs. diferencial', b: 'Incremental: desde la última copia de cualquier tipo; diferencial: desde la última completa', r: 'Seguridad de la información' },
    { f: 'Esquema Nacional de Seguridad', b: 'Real Decreto 311/2022, de 3 de mayo', r: 'RD 311/2022' },
    { f: 'Amenaza, vulnerabilidad y riesgo', b: 'Amenaza: causa potencial de un incidente. Vulnerabilidad: debilidad que la amenaza explota. Riesgo: probabilidad × impacto', r: 'ISO/IEC 27000' },
    { f: 'Copia incremental frente a diferencial', b: 'Incremental: cambios desde la última copia de cualquier tipo. Diferencial: desde la última completa', r: 'Seguridad' },
    { f: 'Smishing y vishing', b: 'Smishing: phishing por SMS. Vishing: por llamada de voz', r: 'Seguridad' },
    { f: 'OCR', b: 'Reconocimiento óptico de caracteres: convierte una imagen escaneada en texto editable', r: 'Informática básica' },
    { f: 'Sistema hexadecimal', b: 'Base 16: cifras 0-9 y letras A-F', r: 'Informática básica' },
  ],
  preguntas: [
    { q: 'La parte de la CPU que realiza las operaciones aritméticas y lógicas es:', o: ['La unidad de control', 'La ALU (unidad aritmético-lógica)', 'La memoria RAM', 'El bus de datos'], c: 1, e: 'La unidad aritmético-lógica (ALU) realiza los cálculos; la unidad de control dirige la ejecución de las instrucciones.', r: 'Informática básica' },
    { q: '¿Qué memoria pierde su contenido al apagar el equipo?', o: ['ROM', 'RAM', 'SSD', 'Disco duro'], c: 1, e: 'La RAM es volátil: pierde su contenido sin alimentación eléctrica.', r: 'Informática básica' },
    { q: 'Un byte equivale a:', o: ['4 bits', '8 bits', '16 bits', '1024 bits'], c: 1, e: 'Un byte son 8 bits; suele representar un carácter.', r: 'Informática básica' },
    { q: 'En el uso tradicional en informática, 1 megabyte (MB) equivale a:', o: ['1000 bytes', '1024 bytes', '1024 kilobytes', '1024 gigabytes'], c: 2, e: 'Cada unidad equivale a 1024 de la anterior: 1 MB = 1024 KB.', r: 'Informática básica' },
    { q: '¿Cuál de los siguientes es un periférico de entrada y salida?', o: ['El teclado', 'El monitor no táctil', 'La pantalla táctil', 'El altavoz'], c: 2, e: 'La pantalla táctil muestra información (salida) y recibe órdenes al tocarla (entrada).', r: 'Informática básica' },
    { q: 'Un SSD se diferencia de un disco duro tradicional (HDD) en que:', o: ['Es magnético', 'Usa memoria flash y no tiene piezas móviles', 'Solo puede leerse', 'Es más lento'], c: 1, e: 'El SSD almacena en memoria flash, sin partes mecánicas, por lo que es más rápido y resistente.', r: 'Informática básica' },
    { q: 'El firmware que arranca los equipos actuales y sustituye a la BIOS tradicional es:', o: ['UEFI', 'RAM', 'DNS', 'FAT'], c: 0, e: 'UEFI es la interfaz de firmware moderna que ha sustituido a la BIOS clásica.', r: 'Informática básica' },
    { q: '¿Cuál de los siguientes es un sistema operativo?', o: ['Excel', 'Linux', 'Chrome', 'Teams'], c: 1, e: 'Linux es un sistema operativo (libre). Excel y Teams son aplicaciones; Chrome es un navegador.', r: 'Informática básica' },
    { q: 'El software libre se caracteriza por permitir:', o: ['Solo usarlo gratis durante 30 días', 'Usarlo, estudiarlo, modificarlo y distribuirlo', 'Usarlo, pero nunca ver su código', 'Instalarlo en un único equipo'], c: 1, e: 'Libre se refiere a la libertad: usar, estudiar, modificar y redistribuir. No significa necesariamente gratis.', r: 'Informática básica' },
    { q: 'El programa malicioso que cifra los archivos del usuario y exige un pago para recuperarlos es:', o: ['Un gusano', 'Spyware', 'Ransomware', 'Adware'], c: 2, e: 'El ransomware secuestra los datos cifrándolos y pide un rescate.', r: 'Seguridad de la información' },
    { q: 'El malware que se propaga por sí mismo a través de la red, sin necesidad de un archivo huésped, es:', o: ['Un virus', 'Un gusano', 'Un troyano', 'Una cookie'], c: 1, e: 'El gusano se replica y propaga solo; el virus necesita infectar un archivo o programa huésped.', r: 'Seguridad de la información' },
    { q: 'Recibir un correo que imita al banco y pide introducir las claves en un enlace es un ejemplo de:', o: ['Phishing', 'Spam legítimo', 'Copia de seguridad', 'Cortafuegos'], c: 0, e: 'El phishing suplanta a una entidad de confianza para robar credenciales o datos.', r: 'Seguridad de la información' },
    { q: 'La copia de seguridad que guarda solo los cambios desde la última copia completa es la:', o: ['Incremental', 'Diferencial', 'Espejo', 'Total'], c: 1, e: 'La diferencial copia lo cambiado desde la última completa; la incremental, lo cambiado desde la última copia de cualquier tipo.', r: 'Seguridad de la información' },
    { q: 'La dimensión de la seguridad que garantiza que la información solo es accesible a quien está autorizado es la:', o: ['Integridad', 'Disponibilidad', 'Confidencialidad', 'Trazabilidad'], c: 2, e: 'Confidencialidad: solo acceden las personas autorizadas. Integridad: no se altera indebidamente. Disponibilidad: accesible cuando se necesita.', r: 'Seguridad de la información' },
    { q: 'El Esquema Nacional de Seguridad vigente se regula en:', o: ['La Ley 39/2015', 'El Real Decreto 311/2022', 'El RGPD', 'El Real Decreto 4/2010'], c: 1, e: 'El ENS está regulado en el Real Decreto 311/2022, de 3 de mayo. El RD 4/2010 regula el Esquema Nacional de Interoperabilidad.', r: 'RD 311/2022' },
    { q: 'La regla 3-2-1 de las copias de seguridad consiste en:', o: ['3 contraseñas, 2 usuarios, 1 equipo', '3 copias, en 2 soportes distintos, 1 fuera de la ubicación principal', 'Copiar 3 veces al día durante 2 semanas', '3 discos, 2 particiones, 1 nube obligatoria'], c: 1, e: 'Tres copias de los datos, en dos tipos de soporte distintos y al menos una fuera de la oficina.', r: 'Seguridad de la información' },
    { q: '¿Cuál es una buena práctica al ausentarse del puesto de trabajo?', o: ['Dejar la sesión abierta', 'Bloquear el equipo (por ejemplo, con Win+L)', 'Apuntar la contraseña en un pósit', 'Apagar el monitor sin bloquear'], c: 1, e: 'Bloquear el equipo impide que otra persona use la sesión. Win+L bloquea el equipo en Windows.', r: 'Seguridad de la información' },
    { q: '¿Cuál de estas unidades representa mayor cantidad de información?', o: ['Terabyte', 'Gigabyte', 'Petabyte', 'Megabyte'], c: 2, e: 'De menor a mayor: MB, GB, TB, PB, EB. El petabyte equivale a 1.024 TB.', r: 'Informática básica' },
    { q: 'Las siglas OCR se refieren a:', o: ['Reconocimiento óptico de caracteres', 'Organización de contenidos en red', 'Código de respuesta rápida', 'Copia de registros en línea'], c: 0, e: 'OCR (Optical Character Recognition) convierte una imagen de un texto escaneado en texto editable.', r: 'Informática básica' },
    { q: 'El componente que absorbe el calor que genera el procesador para disiparlo es:', o: ['La fuente de alimentación', 'El disipador', 'El chipset', 'La memoria caché'], c: 1, e: 'El disipador, normalmente de aluminio o cobre y con ventilador, recoge el calor del procesador y lo transfiere al aire.', r: 'Informática básica' },
    { q: 'La memoria pequeña y muy rápida situada entre el procesador y la RAM para acelerar el acceso a los datos más usados es la memoria:', o: ['ROM', 'Virtual', 'Caché', 'Flash'], c: 2, e: 'La caché guarda copias de los datos más usados para que el procesador no tenga que esperar a la RAM.', r: 'Informática básica' },
    { q: '¿Cuál de los siguientes es un periférico de salida que se usa para imprimir planos y gráficos de gran formato?', o: ['Escáner', 'Plóter', 'Lector de códigos de barras', 'Tableta digitalizadora'], c: 1, e: 'El plóter (trazador) imprime planos y gráficos de gran tamaño. El escáner, el lector y la tableta son de entrada.', r: 'Informática básica' },
    { q: '¿Cuál de los siguientes es un periférico de entrada?', o: ['Monitor', 'Altavoz', 'Escáner', 'Proyector'], c: 2, e: 'El escáner introduce imágenes en el equipo. Monitor, altavoz y proyector son de salida.', r: 'Informática básica' },
    { q: 'El primer microprocesador comercial (el 4004, de 1971) lo fabricó:', o: ['IBM', 'Intel', 'AMD', 'Motorola'], c: 1, e: 'Intel lanzó el 4004 en 1971, el primer microprocesador comercial en un solo chip.', r: 'Informática básica' },
    { q: 'Python es:', o: ['Un sistema operativo', 'Un lenguaje de programación', 'Un protocolo de red', 'Un tipo de virus'], c: 1, e: 'Python es un lenguaje de programación de alto nivel, interpretado y de propósito general.', r: 'Informática básica' },
    { q: 'El estándar de codificación de caracteres más extendido en los sistemas actuales y en la Web es:', o: ['ASCII de 7 bits', 'EBCDIC', 'Unicode (UTF-8)', 'Morse'], c: 2, e: 'Unicode, sobre todo en su forma UTF-8, permite representar los caracteres de casi todos los idiomas y es el estándar de la Web.', r: 'Informática básica' },
    { q: 'El número binario 1010 equivale en decimal a:', o: ['8', '10', '12', '1010'], c: 1, e: '1×8 + 0×4 + 1×2 + 0×1 = 10.', r: 'Informática básica' },
    { q: 'El sistema de numeración hexadecimal utiliza:', o: ['Solo 0 y 1', 'Las cifras del 0 al 7', 'Las cifras del 0 al 9 y las letras de la A a la F', 'Las letras de la A a la Z'], c: 2, e: 'Es de base 16: 0-9 y A-F (A = 10, … F = 15).', r: 'Informática básica' },
    { q: 'Según la terminología de la ISO/IEC 27000, la causa potencial de un incidente no deseado que puede dañar un sistema o una organización es:', o: ['Una vulnerabilidad', 'Una amenaza', 'Un riesgo residual', 'Un control'], c: 1, e: 'Amenaza: causa potencial de un incidente. La vulnerabilidad es la debilidad que una amenaza puede explotar.', r: 'ISO/IEC 27000' },
    { q: 'La técnica que consiste en manipular a las personas para que revelen información confidencial o realicen acciones que comprometen la seguridad se llama:', o: ['Ingeniería social', 'Criptografía', 'Hashing', 'Sandboxing'], c: 0, e: 'La ingeniería social ataca al eslabón humano: engaño, suplantación, urgencia…', r: 'Seguridad' },
    { q: 'Un SMS que suplanta a una empresa de paquetería y pide pinchar en un enlace para pagar unas tasas es un caso de:', o: ['Vishing', 'Smishing', 'Spam legítimo', 'Pharming'], c: 1, e: 'Smishing es phishing por SMS; el vishing se hace por llamada de voz.', r: 'Seguridad' },
    { q: 'El programa malicioso que se presenta como una aplicación legítima para que el usuario lo instale es:', o: ['Un gusano', 'Un troyano', 'Un ransomware', 'Un adware'], c: 1, e: 'El troyano se disfraza de software útil y, una vez instalado, abre la puerta al atacante.', r: 'Seguridad' },
    { q: 'La copia de seguridad que solo guarda lo que ha cambiado desde la última copia de cualquier tipo (completa o no) es la:', o: ['Completa', 'Diferencial', 'Incremental', 'Espejo'], c: 2, e: 'Incremental: desde la última copia de cualquier tipo. Diferencial: desde la última completa.', r: 'Seguridad' },
    { q: 'Entrar en una aplicación con la contraseña y además un código que llega al móvil es un ejemplo de:', o: ['Inicio de sesión único', 'Autenticación de doble factor', 'Cifrado de extremo a extremo', 'Firma manuscrita'], c: 1, e: 'Combina algo que se sabe (contraseña) y algo que se tiene (el móvil).', r: 'Seguridad' },
    { q: 'El equipo de respuesta a incidentes de seguridad del Centro Criptológico Nacional, de referencia para el sector público, es:', o: ['INCIBE-CERT', 'CCN-CERT', 'ENISA', 'AEPD'], c: 1, e: 'El CCN-CERT atiende los incidentes del sector público; INCIBE-CERT, los de ciudadanos y empresas.', r: 'Seguridad' },
  ],
};
