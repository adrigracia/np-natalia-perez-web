# Hero en iPad: "Reducir movimiento" y horizontal

**Rama:** `claude/web-design-proposals-297bda`
**Archivos implicados:** `src/css/home.css`, `src/index.html` (`?v=16`).

## Qué se pidió

Que el hero se vea bien en iPad (pendiente abierto de la bitácora del
2026-11-15). La usuaria lo vio en Brave sobre iPad en horizontal: menú
muy pequeño, brochazo desplazado a la derecha con el borde izquierdo
cortado y ninguna animación al cargar.

## Causa real

El iPad tiene activado **Reducir movimiento** (iPadOS → Accesibilidad →
Movimiento). Con eso `hero-intro.js` salta directo a `intro-done` y el
bloque `@media (prefers-reduced-motion: reduce)` de `home.css` fuerza el
estado final. Ese bloque tenía `width: auto` y `transform: none` en
todos los elementos de la secuencia, y rompía dos cosas:

- `.site-nav`: perdía `width: 100%` y se encogía al ancho de su contenido.
- `.hero__brush`: perdía su `width` (110% / 185%) y el
  `translateX(-50%)` con el que se centra, y se pintaba a su tamaño
  natural empezando en el centro de la pantalla.

Se reproduce emulando `prefers-reduced-motion: reduce` en Chrome.

## Qué se cambió

1. Bloque de reduced-motion reescrito: `width: auto` solo en los textos
   `.type`; el brochazo solo pierde la máscara y la animación (conserva
   `width` y `transform`); el resto de elementos no tocan `width`.
2. iPad en horizontal (768–1199px de ancho, `orientation: landscape`):
   el párrafo de apoyo se montaba sobre el borde inferior del brochazo
   porque el brochazo crece con el ancho y el hero es poco alto. Ahora
   `.hero__lead-wrap` reserva el alto del brochazo (`28vw`, que sale de
   110% × 226/866 del SVG) y el párrafo se ensancha a 560px para ocupar
   menos líneas. No afecta a móvil, iPad vertical ni escritorio.

3. Botón flotante "Reserva tu cita" en tablets táctiles
   (`@media (min-width: 768px) and (pointer: coarse)` en
   `components.css`): pasa de `right: 16px; bottom: 24px` a 60px y 60px (la usuaria
   eligió 60px en ambos lados tras probar con 40px).
   Con ratón y en móvil no cambia. Lo comparten todas las páginas.

4. Entrada del botón de reserva rehecha (`home.css`, `components.css`,
   `floating-cta.html`, `hero-intro.js`; `home.css?v=18`,
   `components.css?v=3`). La usuaria la veía dura y pidió que fuese como
   la plantilla "Discord handle reveal" de svgator (un círculo con icono
   que aparece y se abre). No se pudo ver la plantilla (el sitio bloquea
   el acceso automático), así que se siguió su descripción:
   - El botón ya no se desliza desde la derecha: aparece **en su sitio**,
     como círculo pegado a su esquina derecha, con fundido y un leve
     crecimiento (`cta-pop`, 650ms, sin rebote).
   - El círculo lleva un **icono de calendario** (SVG en
     `floating-cta.html`, oculto por defecto en `components.css`).
   - Se abre **hacia la izquierda** (`clip-path` anclado a la derecha,
     800ms) mientras el icono se desvanece y entra el texto.
   - Ya no se mide `--cta-slide` en JS. Pasos: `intro-cta-open` +800ms,
     `intro-done` +1000ms. La navbar no se ha tocado.
   - El icono es provisional: si se quiere otro (o quitarlo), solo hay
     que cambiar el `<svg>` de `floating-cta.html`.

## Decisiones

- Con "Reducir movimiento" activado **no se reproducen las animaciones**
  a propósito (accesibilidad). Para verlas hay que desactivar ese ajuste.
- En escritorio (≥1200px) el párrafo sigue solapando el borde del
  brochazo, igual que antes: no se ha tocado.

## Pendiente

- No se ha podido probar en WebKit/Safari real, solo Chrome con
  emulación de viewport. Confirmar en el iPad tras subir la rama.
- Queda para la fase de accesibilidad el solape del botón flotante con
  "Fisioterapia" en pantallas de menos de ~400px de alto.
