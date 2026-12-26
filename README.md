# Ovillo

![Ovillo. Dibuja una línea. Se hace cuerpo.](img/portada.png)

**Dibujas unas líneas y de ellas nace una geometría en el espacio.** Tus trazos, en coral, pasan a ser parte del cuerpo; las demás figuras salen de ellos, giran hasta su sitio y lo cierran. Alrededor despiertan otras, y puedes volar hasta ellas.

![Tres trazos se vuelven geometría; se entra en ella y se vuela a otras dos](img/ovillo.gif)

*[English below](#in-english)*

## Pruébalo

**[Abre Ovillo aquí](https://fernandosalinas8567-eng.github.io/ovillo/)**, o descarga `index.html` y ábrelo con doble clic sin conexión. No se instala nada, y lo que dibujas no sale de tu navegador.

1. **Dibuja** con los trazos que quieras. Dos segundos después del último, empieza sola. O pulsa **Inventa**.
2. **Gírala** con dos dedos en el trackpad, o arrastrando. **Pellizca** para acercarte, hasta meterte dentro.
3. **Doble clic en otra** y vuelas hasta ella. **Otra forma** saca una distinta de tu mismo dibujo.
4. **Los tres puntos** guardan lo demás: medir, nueve variaciones, seguir dibujando, guardar la imagen o las líneas.

El enlace de la página lleva tu geometría: si lo copias, quien lo abra la verá.

## Cuatro maneras de crecer

![Cuatro maneras de crecer, por columnas, con uno, dos y cuatro trazos](img/cuatro_geometrias.png)

Cada columna es una manera. Cada fila lleva más trazos: uno, dos y cuatro.

- **De la mitad de otra.** De la mitad de cada lado nace el cuerpo siguiente, cada vez más adentro.
- **Todas se tocan.** Tu trazo marca los primeros círculos y los demás crecen en los huecos hasta tocarse. Donde se tocan salen triángulos, cuadrados y otras figuras.
- **Tu línea es la arista.** Se repite en cada lado de un cuerpo, y los hilos rectos que atan los lados dibujan curvas que nadie ha trazado.
- **Tu línea se entrelaza.** Cruza de lado a lado, hace triángulos y estrellas, y se cierra en una bola.

## Y las de antes

![Doce geometrías distintas que salen de la misma línea](img/una_linea_doce_geometrias.png)

Ovillo también guarda veinte geometrías anteriores, que siguen saliendo de vez en cuando al pulsar **Otra forma**. Doce nacieron cruzando unas con otras: el programa probaba mezclas y una persona elegía cuáles seguían.

## Medir

![Cuatro geometrías medidas: el cuerpo, su frente y su planta](img/medida.png)

**Medir** la abre de frente y en planta. Sube y baja la línea de corte: lo que queda por encima se vuelve pálido, y en rojo aparece por dónde pasa el corte entre los hilos. **Guardar líneas** lo saca todo en DXF, separado por capas.

## Para qué sirve

Un garabato suele perderse porque nadie sabe qué hacer con él, y los programas de 3D piden decidir la forma antes de tenerla. Ovillo va en medio.

- **Si diseñas,** sales del papel en blanco con algo tuyo.
- **Si estudias,** ves de dónde salen una planta y un corte, con tu propio dibujo.
- **Si no sabes dibujar,** descubres que tu mano ya tenía geometría dentro.

## Cambiarlo

El código está en `src/`, sin librerías. `python3 junta.py` lo junta en `index.html`.

- Las cuatro maneras de crecer están en `src/cuerpo.js`.
- Las anteriores, en `src/familias.js`, `src/forma.js` y `src/nietas.js`.
- Los colores, en `src/cuerpo.js` y `src/trazo.js`.

## Lo que todavía no sabe

- No se ha probado en un móvil de verdad ni en Windows, y los gestos del trackpad solo se han probado simulados.
- El DXF está revisado por dentro, pero no se ha abierto en Rhino ni en otro programa.
- Con muchos trazos, o muy enroscados, algunas geometrías salen torcidas.
- Con varios trazos, cada uno viaja hasta su sitio y se adapta: no se queda donde lo dibujaste.
- Necesita un navegador con WebGL 2.

## Licencia

Código [MIT](LICENSE). Imágenes de `img/`, [CC BY-NC 4.0](LICENSE-IMAGENES.md). Lo que dibujes es tuyo.

---

## In English

**Draw a few lines and a geometry grows out of them, in space.** *Ovillo* is Spanish for a ball of yarn. Your strokes, in coral, become part of the body; the other figures grow from them, swing into place and close it. More of them wake up around it, and you can fly to any of them.

**[Open Ovillo here](https://fernandosalinas8567-eng.github.io/ovillo/)**, or download `index.html` and double-click it, no connection needed. Nothing to install, and what you draw never leaves your browser. The page speaks English if your browser does.

1. **Draw** as many strokes as you like. Two seconds after the last one, it starts by itself. Or press **Invent**.
2. **Turn it** with two fingers on the trackpad, or by dragging. **Pinch** to get closer, until you are inside.
3. **Double-click another** and you fly to it. **Another form** grows a different one from the same drawing.
4. **The three dots** hold the rest: measure, nine variations, keep drawing, save the image or the lines.

There are four ways of growing: each body is born from the midpoints of the one before; circles fill the gaps until they all touch; your line becomes every edge of a solid; or it weaves over and under into triangles and stars. Twenty earlier geometries still turn up now and then.

**Measure** opens the body into front view and plan, with a cut you slide by hand, and **Save lines** writes a layered DXF. The page link carries your geometry.

Not yet tested on a real phone, on Windows, or with the DXF opened in Rhino; trackpad gestures have only been simulated. Many or very curly strokes can come out crooked. Needs WebGL 2. Source is in `src/`, no libraries; `python3 junta.py` joins it. Code MIT, images CC BY-NC 4.0, and whatever you draw is yours.
