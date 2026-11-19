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

4. Entrada del botón de reserva rehecha a partir de un vídeo de
   referencia que aportó la usuaria (plantilla "Discord handle reveal" de
   svgator, grabación de pantalla analizada fotograma a fotograma;
   `home.css?v=19`, `components.css?v=4`). Secuencia:
   - Un punto nace en el **centro de la píldora final**, crece hasta ser
     un círculo (`cta-pop`, 450ms, fundido rápido, sin rebote) y el
     **icono de calendario** aparece dentro.
   - Pausa breve (~200ms) y la píldora **crece hacia los dos lados a la
     vez** (`clip-path: inset(... round 999px)`, 600ms). El icono se va
     desde el centro a la izquierda (`--icon-shift`, medido en JS) y el
     texto se revela de izquierda a derecha (`clip-path` en la etiqueta).
   - **El icono se queda en el estado final**, a la izquierda del texto,
     en todas las páginas (el botón es el mismo include). Su `<svg>` es
     provisional y está en `floating-cta.html`.
   - Pasos del script: `intro-cta-open` +650ms, `intro-done` +850ms.
     Con "Reducir movimiento" aparece directamente el botón completo.
   - (La navbar se rehízo después con el mismo gesto: ver punto 5.)

5. La **navbar** entra con el mismo gesto que el botón (`home.css?v=20`,
   `components.css?v=6`, `hero-intro.js`): un punto nace en el centro, crece
   hasta ser un círculo con el símbolo NP dentro, y la píldora crece hacia
   los dos lados mientras el símbolo pasa a la izquierda y el menú se va
   viendo. Se anima el **ancho** de `.site-nav` (`--nav-w`/`--nav-h`,
   medidos en JS) en vez de un `clip-path`, y el símbolo se centra con
   `--logo-shift` (se mide la imagen, no la caja del enlace, que lleva 8px
   de relleno). `.site-nav__logo` pasa a `flex: none` (se encogía a 0 en
   la fase de círculo). Pasos: `intro-chrome` +650ms, `intro-cta` +800ms.
   Sustituye al "sello" con rebote y a `--stamp-half`/`--logo-offset`.
6. **Sombras desde el principio.** Antes aparecían al final porque el
   `clip-path` las recortaba hasta `intro-done`. En la navbar se resuelve
   animando el ancho (la sombra y el cristal no se recortan). En el botón,
   el recorte pasa al `.btn` interior y el `drop-shadow` al `<a>`
   (`.floating-cta`), que sigue la forma recortada. Un `filter` en un
   ancestro de la navbar rompería su `backdrop-filter`, por eso ahí no se
   usa.

7. **Secuencia más corta y solo la primera vez por sesión**
   (`home.css?v=21`, `hero-intro.js`, `index.html`). La usuaria preguntó si
   eran demasiadas animaciones (duraba ~5,8 s) y aprobó tres cambios:
   - **Navbar y botón entran a la vez** (`intro-stamp` + `intro-cta`, luego
     `intro-chrome` + `intro-cta-open`).
   - **Fuera la máquina de escribir**: "Natalia Pérez", el párrafo y
     "Fisioterapia" entran con fundido + subida de 14px (450ms),
     escalonados (orden: nombre, párrafo, "Fisioterapia"). Se quitan los
     `<span class="type">`, `--w`, `hero-type` y `hero-caret`.
   - **Solo la primera vez en cada sesión** (buena práctica de UX): un
     script en el `<head>` de `index.html` pone `js-intro` en `<html>` solo
     si `sessionStorage["np-intro"]` no es "1"; el script de la secuencia
     lo marca al empezar. Todo el CSS de la secuencia pasó de `html.js` a
     `html.js-intro`, así que al volver a la portada (o recargar) todo se ve
     ya, sin parpadeo. Si `sessionStorage` falla, se reproduce siempre.
   - Total medido: ~2,3 s (brochazo 0, nombre 0,25, párrafo 0,45,
     "Fisioterapia" 0,65, navbar y botón 0,8, fin 2,3). Además la espera a
     la tipografía tiene un tope de 1,2 s.
   - Con "Reducir movimiento" la secuencia se salta y se marca como vista.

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

## 8. Navbar en móvil: el menú ya no se desplaza al expandirse

- Problema (390px): al crecer la píldora, los enlaces aparecían pegados al
  símbolo y se deslizaban hacia la derecha mientras el símbolo iba a la
  izquierda; efecto raro.
- Solución: durante la secuencia el menú queda quieto en su posición final
  (`position:absolute`, `--menu-x` y `--menu-w` medidos en JS) y la píldora
  lo va descubriendo de izquierda a derecha con `clip-path`. Al terminar
  vuelve a `position:static`.
- `home.css?v=22`. Verificado a 390/834/1440, con y sin reducir movimiento.

## 9. Botón flotante: misma distancia abajo y a la derecha

- En móvil/ratón estaba a 16px a la derecha y 24px abajo; ahora 16px y 16px.
  En tablet táctil sigue 60px / 60px. `components.css?v=7`.
