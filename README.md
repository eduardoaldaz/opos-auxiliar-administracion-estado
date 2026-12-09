# Opos Mercy

App de estudio para las oposiciones de Mercy (Auxiliar Administrativo del Estado, pendiente de confirmar).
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
| Practicar | Simulacro (30 de temario + 30 psicotécnicos, 50 min, penalización), test rápido, test a medida, repaso de fallos, psicotécnicos |
| Tarjetas | Repetición espaciada (cajas de Leitner) con los datos clave de cada tema |
| Progreso | Evolución de la nota, dominio por tema, constancia, psicotécnicos, ajustes y copia de seguridad |

El progreso se guarda en el navegador de cada dispositivo (`localStorage`). Para pasarlo a otro dispositivo: Progreso → Descargar copia / Restaurar copia.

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

1. Crear el repositorio en GitHub y subir esta carpeta a `main`.
2. Añadir el archivo `CNAME` con el subdominio (p. ej. `opos.servisdigital.com`).
3. GitHub → Settings → Pages → Deploy from branch `main` / root. Activar HTTPS.
4. Namecheap → servisdigital.com → Advanced DNS → registro `CNAME` con el nombre del subdominio apuntando a `eduardoaldaz.github.io`.
5. Al publicar cambios, subir `VERSION` en `sw.js` para que los móviles cojan la versión nueva.

La web lleva `noindex` y `robots.txt` para que no aparezca en Google.
