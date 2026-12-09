# OposApp

App de estudio para las oposiciones de Mercy: **Cuerpo General Auxiliar de la Administración del Estado, ingreso libre** (Resolución de 24/11/2026, BOE 26/11/2026, Anexo I). Publicada en https://opos.servisdigital.com

Examen (ejercicio único, 110 min, cada fallo resta 1/3, los blancos no restan):
- 1ª parte: 30 preguntas del Bloque I + 30 psicotécnicos. De 0 a 50 puntos; mínimo 25.
- 2ª parte: 50 preguntas del Bloque II (Windows 11 y Microsoft 365). De 0 a 50 puntos; mínimo 25.
Web estática, sin servidor ni dependencias: HTML, CSS y JavaScript. Se instala en el móvil desde el navegador («Añadir a pantalla de inicio») y funciona sin conexión.

## Probarla en local

```bash
python3 -m http.server 4300 --bind 127.0.0.1
# abrir http://127.0.0.1:4300
```

## Qué tiene

| Pantalla | Qué hace |
|---|---|
| Hoy | Cuenta atrás al examen, plan del día (tarjetas, fallos, tema recomendado, psicotécnicos), racha |
| Temario | Los temas con su dominio; cada tema tiene Esquema, Datos clave y Test |
| Practicar | Simulacro completo (30 Bloque I + 30 psicotécnicos + 50 Bloque II, 110 min, penalización, nota por partes), exámenes oficiales del INAP de las OEP 2025, 2023-24 (ordinario y extraordinario), 2021-22 y 2020 (ordinario y extraordinario) (plantilla definitiva, explicaciones y mínimos reales), test rápido, test a medida, repaso de fallos, psicotécnicos |
| Tarjetas | Repetición espaciada (cajas de Leitner) con los datos clave de cada tema |
| Progreso | Evolución de la nota, dominio por tema, constancia, psicotécnicos, ajustes y copia de seguridad |

El progreso se guarda en el navegador (`localStorage`) y, si ella entra con su email en Ajustes, también en Supabase (proyecto `opos-app`, tabla `public.progreso`: una fila JSON por usuario, con RLS para que cada usuario solo acceda a la suya). Acceso con email y contraseña (confirmación de email desactivada en Supabase; el email solo sirve para «He olvidado la contraseña»); gana la copia modificada más recientemente, salvo la primera vez en un dispositivo, que manda la de la nube (lo local se guarda aparte en `opos-mercy-v1-antes-de-sincronizar`). Código en `js/sync.js`; URL y clave pública en `js/config.js`. Sigue existiendo Descargar copia / Restaurar copia en Ajustes.

## Dónde se edita cada cosa

| Qué | Archivo |
|---|---|
| Lista de temas | `data/temario.js` |
| Contenido de un tema (esquema, datos clave, preguntas) | `data/temas/tNN.js` |
| Generador de psicotécnicos | `js/psico.js` |
| Pantallas | `js/app.js` |
| Progreso, repetición espaciada, nota | `js/store.js` |
| Estilos | `css/app.css` |

### Añadir un tema

1. Crear `data/temas/t05.js` con la misma forma que `t01.js`.
2. Importarlo en `data/temario.js` y añadirlo a `CONTENIDO`.

Reglas del contenido:
- Cada pregunta: 4 opciones, `c` = índice de la correcta, explicación (`e`) y referencia al artículo (`r`). Las opciones se barajan al mostrarlas.
- **Añade siempre al final de la lista.** La posición es el identificador y el progreso depende de ella.
- Fuente: el texto consolidado en el BOE. Ninguna pregunta sin su artículo.

Comprobación rápida de formato: `node` sobre los datos (ver historial) o abrir la app y hacer el test del tema.

## Publicación

Igual que el resto de subdominios de servisdigital.com: GitHub Pages + archivo `CNAME` + registro DNS en Namecheap.

Repositorio: https://github.com/eduardoaldaz/opos-auxiliar-administracion-estado (GitHub Pages desde `main`, raíz). Dominio en `CNAME`; DNS en Namecheap apuntando a `eduardoaldaz.github.io`.

Publicar cambios: `git push` a `main`. Sube antes `VERSION` en `sw.js` para que los móviles cojan la versión nueva.

La web lleva `noindex` y `robots.txt` para que no aparezca en Google.
