# Ovillo

![Ovillo. Dibuja una línea. Se hace cuerpo.](img/portada.png)

**Dibujas una línea y se convierte en una geometría en el espacio.** Tu línea se queda dentro, tal como la hiciste. Después la mides: de frente, en planta y con un corte que mueves con la mano.

![Una línea se dibuja, forma un cuerpo y se mide](img/ovillo.gif)

*[English below](#in-english)*

## Pruébalo

**[Abre Ovillo aquí](https://fernandosalinas8567-eng.github.io/ovillo/)**, o descarga `index.html` y ábrelo con doble clic sin conexión. No se instala nada, y lo que dibujas no sale de tu navegador.

1. **Dibuja una línea.** O pulsa **Inventa** y sale una sin ti.
2. **Formar** la convierte en una geometría. **Otra forma** te da otra con la misma línea. Arrastra para girarla.
3. **Medir** la abre de frente y en planta. Sube y baja la línea de corte: lo que queda por encima se vuelve pálido.
4. **Guardar imagen**, o **Guardar líneas** en DXF, separadas por capas.

**Volver a la línea** lo deshace todo. Y si copias el enlace de la página, quien lo abra verá tu geometría.

## Una línea, ocho cuerpos

![La línea, en el 1, y ocho geometrías que salen de ella](img/una_linea_ocho_cuerpos.png)

El 1 es la línea. Del 2 al 9, ocho geometrías que salen de ella. En coral, siempre, la línea original.

Casi todo lo demás son rectas. Tensadas entre copias de tu línea, dibujan curvas que nadie ha trazado.

## Medir

![Cuatro geometrías medidas: el cuerpo, su frente y su planta](img/medida.png)

El corte es de verdad: une los puntos donde cada recta cruza esa altura. Así aparecen, en rojo fino, las curvas que el cuerpo llevaba dentro.

## Para qué sirve

Un garabato suele perderse porque nadie sabe qué hacer con él, y los programas de 3D piden decidir la forma antes de tenerla. Ovillo va en medio.

- **Si diseñas,** sales del papel en blanco con algo tuyo.
- **Si estudias,** ves de dónde salen una planta y un corte, con tu propio dibujo.
- **Si no sabes dibujar,** descubres que tu mano ya tenía geometría dentro.

## Cambiarlo

El código está en `src/`, sin librerías. `python3 junta.py` lo junta en `index.html`. Cada familia de cuerpos es una función de `src/familias.js` o `src/forma.js`: recibe tu línea y devuelve trazos.

## Lo que todavía no sabe

- No se ha probado en un móvil de verdad ni en Windows.
- El DXF está revisado por dentro, pero no se ha abierto en Rhino ni en otro programa.
- En algunos cuerpos la planta sale enredada.
- Necesita un navegador con WebGL 2.

## Licencia

Código [MIT](LICENSE). Imágenes de `img/`, [CC BY-NC 4.0](LICENSE-IMAGENES.md). Lo que dibujes es tuyo.

---

## In English

**Draw a line and it becomes a geometry in space.** *Ovillo* is Spanish for a ball of yarn. Your line stays inside, exactly as you drew it. Then you measure it: front view, plan, and a cut you move by hand.

**[Open Ovillo here](https://fernandosalinas8567-eng.github.io/ovillo/)**, or download `index.html` and double-click it, no connection needed. Nothing to install, and what you draw never leaves your browser. The page speaks English if your browser does.

1. **Draw a line**, or press **Invent**.
2. **Form** turns it into a geometry. **Another form** gives you a different one from the same line. Drag to turn it.
3. **Measure** opens it into front view and plan. Slide the cut line: whatever is above it fades.
4. **Save image**, or **Save lines** as a layered DXF.

**Back to the line** undoes it all, and the page link carries your geometry.

Almost everything except your line is straight. Stretched between copies of it, straight lines draw curves nobody traced; the cut joins the points where they cross that height and reveals them.

Not yet tested on a real phone, on Windows, or with the DXF opened in Rhino. Needs WebGL 2. Source is in `src/`, no libraries; `python3 junta.py` joins it. Code MIT, images CC BY-NC 4.0, and whatever you draw is yours.
