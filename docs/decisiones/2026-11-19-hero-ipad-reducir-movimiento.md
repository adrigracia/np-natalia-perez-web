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

4. Entrada del botón de reserva más suave (`home.css`, `hero-intro.js`,
   `?v=17`): la usuaria la veía dura. `cta-stamp` pasa de 420ms con
   recorrido completo y rebote a 900ms con fundido, un deslizamiento corto
   (40% de `--cta-slide`) y curva `cubic-bezier(0.22, 1, 0.36, 1)`, sin
   pasarse de su sitio. La apertura a píldora pasa de 600 a 800ms y el
   texto aparece más despacio. Pasos del script: `intro-cta-open` +800ms
   (antes 580) e `intro-done` +1000ms (antes 700). La navbar no se ha
   tocado: la usuaria señaló solo el botón como brusco. No se pudo abrir
   svgator (bloquea el acceso automático), así que no hay referencia de
   plantilla; se eligió el estilo "suave y sin rebote".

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
