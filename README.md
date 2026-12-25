# Ovillo

![Ovillo. Dibuja una línea. Se hace cuerpo.](img/portada.png)

**Dibujas una línea y de ella nace una geometría en el espacio.** Se va trazando delante de ti, curva a curva, y tu línea se queda dentro, tal como la hiciste. Después la mides: de frente, en planta y con un corte que mueves con la mano.

![De una línea nacen tres geometrías, una detrás de otra, y la última se mide](img/ovillo.gif)

*[English below](#in-english)*

## Pruébalo

**[Abre Ovillo aquí](https://fernandosalinas8567-eng.github.io/ovillo/)**, o descarga `index.html` y ábrelo con doble clic sin conexión. No se instala nada, y lo que dibujas no sale de tu navegador.

1. **Dibuja una línea.** O pulsa **Inventa** y sale una sin ti.
2. **Formar** dibuja una geometría a partir de ella. **Otra forma** la recoge en tu línea y saca otra, con otros colores. Arrastra para girarla.
3. **Medir** la abre de frente y en planta. Sube y baja la línea de corte: lo que queda por encima se vuelve pálido.
4. **Guardar imagen**, o **Guardar líneas** en DXF, separadas por capas.

**Volver a la línea** lo deshace todo. Y si copias el enlace de la página, quien lo abra verá tu geometría.

## Una línea, muchas geometrías

![Doce geometrías distintas que salen de la misma línea](img/una_linea_doce_geometrias.png)

Las doce salen de la misma línea, que es siempre el trazo más grueso. Ovillo sabe hacer veinte, y con otra línea salen otras.

Las curvas son tu línea copiada, girada o doblada. Los hilos las atan entre sí, y entre todos dibujan superficies que nadie ha trazado.

Ocho las escribimos a mano. Las otras doce nacieron cruzando unas con otras: el programa probaba mezclas y una persona elegía cuáles seguían. Si una no le sienta bien a tu línea, Ovillo se la salta.

## Medir

![Cuatro geometrías medidas: el cuerpo, su frente y su planta](img/medida.png)

El corte es de verdad: une los puntos donde cada hilo cruza esa altura. Así aparecen, en rojo fino, las curvas que el cuerpo llevaba dentro.

## Para qué sirve

Un garabato suele perderse porque nadie sabe qué hacer con él, y los programas de 3D piden decidir la forma antes de tenerla. Ovillo va en medio.

- **Si diseñas,** sales del papel en blanco con algo tuyo.
- **Si estudias,** ves de dónde salen una planta y un corte, con tu propio dibujo.
- **Si no sabes dibujar,** descubres que tu mano ya tenía geometría dentro.

## Cambiarlo

El código está en `src/`, sin librerías. `python3 junta.py` lo junta en `index.html`. Hay dos maneras de añadir geometrías:

- **Una función** en `src/familias.js` o `src/forma.js`: recibe tu línea y devuelve trazos.
- **Una receta** en `src/nietas.js`: una lista corta de operaciones, como doblar, copiar en corro o tejer.

Los colores están en `src/trazo.js`.

## Lo que todavía no sabe

- No se ha probado en un móvil de verdad ni en Windows.
- El DXF está revisado por dentro, pero no se ha abierto en Rhino ni en otro programa.
- Con algunas líneas la geometría sale pálida, o la planta enredada.
- Las doce geometrías nuevas trabajan con una sola línea. Si dibujas varias, solo salen algunas de las otras ocho.
- Necesita un navegador con WebGL 2.

## Licencia

Código [MIT](LICENSE). Imágenes de `img/`, [CC BY-NC 4.0](LICENSE-IMAGENES.md). Lo que dibujes es tuyo.

---

## In English

**Draw a line and a geometry grows out of it, in space.** *Ovillo* is Spanish for a ball of yarn. It is traced in front of you, curve by curve, and your line stays inside, exactly as you drew it. Then you measure it: front view, plan, and a cut you move by hand.

**[Open Ovillo here](https://fernandosalinas8567-eng.github.io/ovillo/)**, or download `index.html` and double-click it, no connection needed. Nothing to install, and what you draw never leaves your browser. The page speaks English if your browser does.

1. **Draw a line**, or press **Invent**.
2. **Form** draws a geometry from it. **Another form** winds it back into your line and grows a different one, in other colours. Drag to turn it.
3. **Measure** opens it into front view and plan. Slide the cut line: whatever is above it fades.
4. **Save image**, or **Save lines** as a layered DXF.

**Back to the line** undoes it all, and the page link carries your geometry.

Ovillo knows twenty geometries. The curves are your line copied, turned or bent, and threads tie them together. Eight were written by hand; the other twelve were bred by crossing them, with a person choosing which ones went on. Those twelve work with a single line. The cut joins the points where the threads cross that height.

Not yet tested on a real phone, on Windows, or with the DXF opened in Rhino. Needs WebGL 2. Source is in `src/`, no libraries; `python3 junta.py` joins it. Code MIT, images CC BY-NC 4.0, and whatever you draw is yours.
