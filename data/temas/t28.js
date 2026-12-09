// Tema 28 (Bloque II, tema 12). La red Internet: origen, evolución y estado actual. Conceptos elementales. Navegadores web.
// Asistentes de inteligencia artificial en el puesto de trabajo. Uso responsable y riesgos.
// Fuentes: conceptos generales de redes; Reglamento (UE) 2024/1689 de Inteligencia Artificial (DOUE L, 12/7/2024);
// RGPD y LOPDGDD para los datos personales.

export default {
  esquema: `
<h3>Internet: origen y conceptos</h3>
<ul>
  <li>Origen: <b>ARPANET</b> (1969, Departamento de Defensa de EE. UU.). Funciona con la familia de protocolos <b>TCP/IP</b>. La <b>World Wide Web</b> la creó <b>Tim Berners-Lee</b> en el <b>CERN</b> (1989-1991).</li>
  <li><b>Dirección IP</b>: identifica un equipo en la red (<b>IPv4</b>, 32 bits; <b>IPv6</b>, 128 bits). <b>DNS</b>: traduce nombres de dominio (www.boe.es) a direcciones IP.</li>
  <li><b>URL</b>: dirección de un recurso. Partes: protocolo (https://), dominio y ruta. <b>HTTP</b> transfiere páginas web; <b>HTTPS</b> lo hace <b>cifrado</b> (candado). <b>FTP</b>: transferencia de archivos.</li>
  <li><b>Dominios</b>: genéricos (.com, .org, .net) y territoriales (<b>.es</b>, que gestiona <b>Red.es</b>; .eu). Redes: <b>LAN</b> (local), <b>WAN</b> (amplia), intranet (privada de una organización).</li>
  <li>La red interna que conecta a las Administraciones españolas es la <b>Red SARA</b>.</li>
</ul>

<h3>Navegadores web</h3>
<ul>
  <li>Programas para ver páginas web: <b>Microsoft Edge</b> (el de Windows 11), Chrome, Firefox, Safari.</li>
  <li>Funciones: <b>pestañas</b> (Ctrl+T nueva; Ctrl+W cerrar), <b>favoritos</b> (Ctrl+D añadir), <b>historial</b> (Ctrl+H), <b>descargas</b> (Ctrl+J), <b>actualizar</b> (F5), pantalla completa (F11), <b>navegación InPrivate</b> o de incógnito (Ctrl+Mayús+N en Edge y Chrome), que no guarda historial ni cookies al cerrarse.</li>
  <li><b>Cookies</b>: pequeños archivos que guarda el sitio en el navegador. La <b>caché</b> guarda copias de páginas para cargarlas más rápido. Se borran en Configuración › Privacidad.</li>
</ul>

<h3>Asistentes de IA en el puesto de trabajo</h3>
<ul>
  <li>La <b>IA generativa</b> crea texto, imágenes o código a partir de una <b>instrucción (prompt)</b>. Se basa en <b>modelos de lenguaje de gran tamaño (LLM)</b>. Ejemplo en Microsoft 365: <b>Microsoft 365 Copilot</b>, que resume correos y reuniones, redacta en Word o analiza en Excel.</li>
  <li><b>Usos útiles</b>: borradores, resúmenes, reformular textos en lenguaje claro, traducir, ideas, fórmulas de Excel.</li>
  <li><b>Riesgos</b>:
    <ul>
      <li><b>Alucinaciones</b>: respuestas falsas pero convincentes. Hay que <b>verificar siempre</b> el resultado.</li>
      <li><b>Sesgos</b>.</li>
      <li><b>Fuga de datos</b>: no introducir <b>datos personales o confidenciales</b> en herramientas no autorizadas por la organización.</li>
      <li>Propiedad intelectual y dependencia excesiva.</li>
    </ul></li>
  <li><b>Uso responsable</b>: supervisión humana, transparencia (indicar cuándo un contenido está hecho con IA), cumplimiento del <b>RGPD</b> y de las normas internas, y la responsabilidad final siempre de la persona.</li>
  <li><b>Reglamento (UE) 2024/1689 de Inteligencia Artificial</b>: el primer marco jurídico general sobre IA. Clasifica los sistemas por <b>niveles de riesgo</b>:
    <ul>
      <li><b>Inaceptable</b>: prohibidos, como la puntuación social.</li>
      <li><b>Alto riesgo</b>: con requisitos estrictos.</li>
      <li><b>Riesgo limitado</b>: con obligaciones de <b>transparencia</b>, como avisar de que se habla con una IA o marcar los contenidos generados.</li>
      <li><b>Riesgo mínimo</b>.</li>
    </ul>
    Exige además <b>alfabetización en IA</b> al personal que la usa. En España, la autoridad de supervisión es la <b>AESIA</b> (Agencia Española de Supervisión de la Inteligencia Artificial).</li>
</ul>
`,
  claves: [
    { f: 'Origen de Internet', b: 'ARPANET (1969), red del Departamento de Defensa de EE. UU.', r: 'Internet' },
    { f: 'Creador de la World Wide Web', b: 'Tim Berners-Lee, en el CERN', r: 'Internet' },
    { f: 'DNS', b: 'Traduce nombres de dominio a direcciones IP', r: 'Internet' },
    { f: 'HTTPS', b: 'HTTP cifrado (candado en el navegador)', r: 'Internet' },
    { f: 'IPv4 / IPv6', b: 'Direcciones de 32 bits / 128 bits', r: 'Internet' },
    { f: 'Red que interconecta las Administraciones españolas', b: 'Red SARA', r: 'Internet' },
    { f: 'Navegación InPrivate / incógnito', b: 'No guarda historial, cookies ni datos de formularios al cerrar (Ctrl+Mayús+N en Edge y Chrome)', r: 'Navegadores' },
    { f: 'Ctrl+H / Ctrl+J / Ctrl+D en el navegador', b: 'Historial / Descargas / Añadir a favoritos', r: 'Navegadores' },
    { f: 'Alucinación de la IA', b: 'Respuesta falsa o inventada presentada como cierta: hay que verificar', r: 'Asistentes de IA' },
    { f: 'Regla básica de datos con IA', b: 'No introducir datos personales o confidenciales en herramientas no autorizadas', r: 'Asistentes de IA; RGPD' },
    { f: 'Reglamento europeo de IA', b: 'Reglamento (UE) 2024/1689, con enfoque basado en niveles de riesgo', r: 'Reglamento (UE) 2024/1689' },
    { f: 'Ejemplo de IA de riesgo inaceptable (prohibida)', b: 'La puntuación social de personas', r: 'Reglamento (UE) 2024/1689' },
    { f: 'Autoridad española de supervisión de la IA', b: 'AESIA', r: 'Asistentes de IA' },
  ],
  preguntas: [
    { q: 'El antecedente de Internet, creado en 1969 en Estados Unidos, fue:', o: ['ARPANET', 'Ethernet', 'la World Wide Web', 'Usenet'], c: 0, e: 'ARPANET, financiada por el Departamento de Defensa de EE. UU., es el origen de Internet.', r: 'Internet' },
    { q: 'La World Wide Web fue creada por:', o: ['Bill Gates', 'Tim Berners-Lee', 'Vinton Cerf', 'Steve Jobs'], c: 1, e: 'Tim Berners-Lee la desarrolló en el CERN entre 1989 y 1991. Vinton Cerf es uno de los padres de TCP/IP.', r: 'Internet' },
    { q: 'El sistema que traduce los nombres de dominio (como www.boe.es) en direcciones IP es:', o: ['HTTP', 'DNS', 'FTP', 'SMTP'], c: 1, e: 'El DNS (sistema de nombres de dominio) resuelve nombres en direcciones IP.', r: 'Internet' },
    { q: 'El protocolo que transmite las páginas web de forma cifrada es:', o: ['HTTP', 'HTTPS', 'FTP', 'POP3'], c: 1, e: 'HTTPS es HTTP sobre una conexión cifrada (TLS); el navegador muestra un candado.', r: 'Internet' },
    { q: 'Una dirección IPv6 tiene:', o: ['32 bits', '64 bits', '128 bits', '256 bits'], c: 2, e: 'IPv4 usa 32 bits; IPv6, 128 bits.', r: 'Internet' },
    { q: 'La red de comunicaciones que interconecta las Administraciones Públicas españolas es:', o: ['Red Iris', 'Red SARA', 'Red.es', 'Red Natura'], c: 1, e: 'La Red SARA conecta a la AGE, las comunidades autónomas, las entidades locales y las instituciones europeas.', r: 'Internet' },
    { q: 'El navegador que incorpora de serie Windows 11 es:', o: ['Internet Explorer', 'Microsoft Edge', 'Firefox', 'Safari'], c: 1, e: 'Microsoft Edge es el navegador predeterminado de Windows 11; Internet Explorer está retirado.', r: 'Navegadores' },
    { q: 'La navegación InPrivate de Edge (o incógnito de Chrome):', o: ['Hace anónimo al usuario ante su empresa y su proveedor', 'No guarda en el equipo el historial ni las cookies al cerrar la ventana', 'Impide los virus', 'Acelera la conexión'], c: 1, e: 'Solo evita guardar datos de navegación en el propio equipo; la empresa, el proveedor y los sitios web pueden seguir viendo la actividad.', r: 'Navegadores' },
    { q: 'En la mayoría de navegadores, Ctrl+H abre:', o: ['La página de inicio', 'El historial', 'Las descargas', 'Los favoritos'], c: 1, e: 'Ctrl+H abre el historial; Ctrl+J, las descargas; Ctrl+D añade a favoritos.', r: 'Navegadores' },
    { q: 'Los pequeños archivos que un sitio web guarda en el navegador para recordar preferencias o sesiones se llaman:', o: ['Cookies', 'Plugins', 'Marcadores', 'Píxeles'], c: 0, e: 'Las cookies almacenan información del sitio en el navegador.', r: 'Navegadores' },
    { q: 'En los asistentes de IA generativa, una «alucinación» es:', o: ['Un fallo de la conexión', 'Una respuesta falsa o inventada que el sistema presenta como cierta', 'Un virus', 'Un modo de uso sin conexión'], c: 1, e: 'Los modelos pueden generar información incorrecta con apariencia convincente; por eso hay que verificar siempre.', r: 'Asistentes de IA' },
    { q: '¿Cuál es un uso responsable de un asistente de IA en el puesto de trabajo?', o: ['Pegar el expediente completo de un ciudadano en una herramienta gratuita no autorizada', 'Usarlo para un borrador y revisar y verificar el resultado antes de usarlo', 'Firmar resoluciones generadas por la IA sin leerlas', 'Compartir la contraseña con el asistente'], c: 1, e: 'La IA es una ayuda: la persona revisa, verifica y es responsable del resultado, y no introduce datos personales en herramientas no autorizadas.', r: 'Asistentes de IA' },
    { q: 'El principal riesgo de introducir datos personales de ciudadanos en un asistente de IA no autorizado por la organización es:', o: ['Que el texto salga con faltas', 'Una posible vulneración de la protección de datos (RGPD) y fuga de información', 'Que el ordenador vaya más lento', 'Ninguno'], c: 1, e: 'Esos datos pueden salir del control de la Administración, vulnerando el RGPD y la confidencialidad.', r: 'Asistentes de IA; RGPD' },
    { q: 'Microsoft 365 Copilot es:', o: ['Un antivirus', 'Un asistente de IA integrado en las aplicaciones de Microsoft 365', 'Un navegador', 'Un sistema operativo'], c: 1, e: 'Copilot ayuda a redactar, resumir y analizar en Word, Excel, Outlook o Teams.', r: 'Asistentes de IA' },
    { q: 'El Reglamento europeo de Inteligencia Artificial es el:', o: ['Reglamento (UE) 2016/679', 'Reglamento (UE) 2024/1689', 'Reglamento (UE) 910/2014', 'Reglamento (UE) 2022/2065'], c: 1, e: 'El Reglamento (UE) 2024/1689 regula la IA. El 2016/679 es el RGPD; el 910/2014, eIDAS; el 2022/2065, la Ley de Servicios Digitales.', r: 'Reglamento (UE) 2024/1689' },
    { q: 'El Reglamento europeo de IA clasifica los sistemas de IA según:', o: ['Su precio', 'Su nivel de riesgo', 'El país de origen', 'El número de usuarios'], c: 1, e: 'Enfoque basado en el riesgo: inaceptable (prohibido), alto, limitado (transparencia) y mínimo.', r: 'Reglamento (UE) 2024/1689' },
    { q: 'Según el Reglamento europeo de IA, un sistema de puntuación social de las personas es un sistema de riesgo:', o: ['Mínimo', 'Limitado', 'Alto', 'Inaceptable (prohibido)'], c: 3, e: 'Las prácticas de puntuación social figuran entre las prácticas de IA prohibidas.', r: 'Reglamento (UE) 2024/1689' },
    { q: 'La obligación de informar a una persona de que está interactuando con un sistema de IA (por ejemplo, un chatbot) es una obligación de:', o: ['Transparencia', 'Confidencialidad', 'Disponibilidad', 'Integridad'], c: 0, e: 'Los sistemas de riesgo limitado tienen obligaciones de transparencia: avisar de la interacción con una IA y marcar el contenido generado.', r: 'Reglamento (UE) 2024/1689' },
  ],
};
