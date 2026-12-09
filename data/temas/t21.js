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
  ],
};
