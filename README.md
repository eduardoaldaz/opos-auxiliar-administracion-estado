# OposApp

**La app gratuita para preparar oposiciones desde el móvil: temario en esquemas, cientos de preguntas tipo test, simulacros con penalización real y exámenes oficiales corregidos.**

👉 **Pruébala:** https://opos.servisdigital.com

Funciona en el móvil y en el ordenador, se instala como una app («Añadir a pantalla de inicio») y sigue funcionando sin conexión. Creas tu cuenta con email y contraseña y tu progreso se sincroniza entre todos tus dispositivos.

---

## Por qué otra app de oposiciones

Estudiar una oposición es memorizar leyes y hacer test hasta que salen solos. OposApp está pensada para eso, sin publicidad ni suscripciones:

- **Todo sale de la ley.** Cada pregunta lleva su explicación y el artículo exacto del que sale, comprobado con el texto consolidado del BOE o del BON vigente en la fecha que fija cada convocatoria.
- **Te dice qué estudiar hoy.** La pantalla de inicio prepara un plan diario: las tarjetas que tocan repasar, tus fallos, el tema que más flojea y la cuenta atrás al examen.
- **Simulacros como el examen de verdad.** El mismo número de preguntas, el mismo tiempo y la misma penalización por fallo, con la nota por partes y los mínimos para aprobar.
- **Aprende de tus errores.** Cada fallo vuelve a salir hasta que lo dominas, y las tarjetas de datos clave usan repetición espaciada para que no se olviden.

## Oposiciones disponibles

### Auxiliar Administrativo del Estado (C2, ingreso libre)
Convocatoria de 2026 (BOE de 26/11/2026).

- **28 temas** (Bloque I, organización pública, y Bloque II, Windows 11 y Microsoft 365) con esquema, datos clave y test.
- **694 preguntas** propias y **410 tarjetas** de memoria.
- **6 exámenes oficiales del INAP** (OEP 2020 a 2025, ordinarios y extraordinarios): 707 preguntas con la plantilla definitiva, la explicación de cada respuesta y los mínimos reales de cada año.
- **Psicotécnicos ilimitados**, generados al momento: series numéricas, series de letras, cálculo y atención y percepción.
- **Simulacro completo**: 110 preguntas en 110 minutos, los fallos restan 1/3, con la nota de cada parte.

### Oficial administrativo · Ayuntamiento de Fustiñana (Navarra, nivel C)
Convocatoria del BON n.º 231, de 19/11/2026.

- **16 temas** del Anexo I, con normativa estatal y foral navarra (Administración Local de Navarra, transparencia, contratos públicos, haciendas locales, urbanismo, actividades clasificadas, igualdad…).
- **492 preguntas** y **221 tarjetas**.
- **Simulacro del primer ejercicio**: 60 preguntas en 60 minutos, los fallos restan 1/3.
- **11 supuestos prácticos** para el segundo ejercicio: redactas el documento (resoluciones de Alcaldía, certificados, notificaciones, anuncios del BON, convocatorias del Pleno…), la app revisa que estén los elementos clave y luego te enseña una solución modelo con criterios para corregirte.

> ¿Preparas otra oposición? La app está hecha para crecer: abre un *issue* con la convocatoria y vemos si se puede añadir.

## Qué tiene la app

| Pantalla | Para qué sirve |
|---|---|
| **Hoy** | Plan del día, cuenta atrás al examen y racha de días seguidos estudiando |
| **Temario** | Cada tema con su esquema, sus datos clave y su test |
| **Practicar** | Simulacros, exámenes oficiales, test rápido, test a medida, repaso de fallos, psicotécnicos y supuestos prácticos |
| **Tarjetas** | Repetición espaciada (cajas de Leitner) con los datos clave de cada tema |
| **Progreso** | Evolución de la nota, dominio por tema, constancia y copia de seguridad |

Puedes preparar varias oposiciones a la vez: cada una guarda su temario, sus tests, su fecha de examen y su progreso, y lo que aciertas en un tema común (la Constitución, la Ley 39/2015…) cuenta en las dos.

## Aviso

OposApp es un proyecto personal y no tiene relación con ningún organismo convocante. El contenido se revisa con cuidado contra los textos legales, pero manda siempre lo que digan la convocatoria y el boletín oficial. Si encuentras un error, abre un *issue* indicando la pregunta y el artículo: se corrige enseguida.

---

## Para desarrolladores

Web estática sin dependencias ni paso de compilación: HTML, CSS y JavaScript (módulos ES). Es una PWA con *service worker* para funcionar sin conexión. El progreso se guarda en `localStorage` y se sincroniza con Supabase (una fila JSON por usuario, protegida con RLS).

### Probarla en local

```bash
python3 -m http.server 4300 --bind 127.0.0.1
# abrir http://127.0.0.1:4300
```

### Dónde está cada cosa

| Qué | Archivo |
|---|---|
| Lista de oposiciones | `data/oposiciones.js` |
| Auxiliar del Estado: temas y contenido | `data/age.js`, `data/temario.js`, `data/temas/tNN.js` |
| Auxiliar del Estado: exámenes oficiales | `data/examenes.js` |
| Fustiñana: temas, formato del examen y simulacro | `data/fustinana/index.js` |
| Fustiñana: contenido de cada tema | `data/fustinana/temas/fNN.js` (`reutiliza` y `reutilizaClaves` traen preguntas y tarjetas del temario del Estado por su id) |
| Fustiñana: supuestos prácticos | `data/fustinana/practico.js` |
| Generador de psicotécnicos | `js/psico.js` |
| Pantallas | `js/app.js` |
| Progreso, repetición espaciada y nota | `js/store.js` |
| Cuenta y sincronización | `js/sync.js`, `js/config.js` |
| Estilos | `css/app.css` |

### Reglas del contenido

- Cada pregunta tiene 4 opciones, `c` (índice de la correcta), una explicación (`e`) y la referencia al artículo (`r`). Las opciones se barajan al mostrarlas.
- **Añade siempre al final de la lista.** La posición de cada pregunta es su identificador y el progreso guardado depende de ella.
- Ninguna pregunta sin su artículo, sacado del texto consolidado vigente en la fecha que fija la convocatoria.

### Publicar

GitHub Pages desde la rama `main` (raíz), con dominio propio en `CNAME`. Antes de cada publicación, sube `VERSION` en `sw.js` para que los móviles descarguen la versión nueva.
