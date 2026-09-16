# Prompt para la IA: efecto de aparición de texto (reveal por líneas al hacer scroll)

Contexto: encontré este patrón en un sitio de referencia (trevornoah.com) y quiero implementar un efecto equivalente en mi web. No es un plugin de terceros (no usa GSAP SplitText ni Splitting.js) — es una construcción propia con IntersectionObserver + CSS. Uso esto solo como referencia de estructura y timing, no para copiar el texto ni el diseño del sitio original.

## Comportamiento deseado

Un bloque de texto (un `<h2>` o párrafo) se divide en líneas. Cada línea está oculta/recortada al cargar la página. Cuando el bloque entra en el viewport (con un margen de disparo, ej. cuando está ~15% dentro de la pantalla), las líneas se revelan una tras otra con un pequeño retraso entre ellas (efecto stagger), usando una animación de tipo "clip" (como si una máscara se fuera abriendo) o de fade, a elegir.

## Estructura HTML esperada

```html
<div class="reveal-block" data-split-type="lines">
  <h2 class="statement" data-split-wrapper>
    <span aria-hidden="true" data-split-item style="--line-index: 0;">Línea uno</span>
    <span aria-hidden="true" data-split-item style="--line-index: 1;">Línea dos</span>
    <span aria-hidden="true" data-split-item style="--line-index: 2;">Línea tres</span>
    <span class="sr-only">Línea uno Línea dos Línea tres</span>
  </h2>
</div>
```

Puntos clave de esta estructura:
- El texto real y visible para lectores de pantalla vive en el `span.sr-only` (oculto visualmente, accesible).
- Cada línea visual es un `span` separado con `aria-hidden="true"` y una variable CSS `--line-index` que indica su posición, usada luego para escalonar el delay de la animación.
- El "split" en líneas normalmente se genera con JS en tiempo de carga (midiendo dónde rompe el texto de forma natural), no a mano.

## Lógica JS (idea general)

1. Al cargar la página (o cuando cambian las fuentes/el ancho de viewport), medir el texto y envolver cada línea visual en un `span[data-split-item]`, asignando `--line-index` según el orden.
2. Crear un `IntersectionObserver` sobre el contenedor `.reveal-block`, con un `rootMargin` que simule ese disparo "15% antes de entrar del todo".
3. Cuando el observer detecta que el bloque entra en pantalla, añadir una clase `is-inview` al contenedor (una sola vez, o repetible si quieres que se reproduzca cada vez que reaparece).

## CSS (patrón equivalente, ajusta timing/curva a tu gusto)

```css
[data-split-item] {
  display: block;
  position: relative;
  clip-path: inset(0 0 100% 0);
  transform: translateY(20%);
}

.is-inview [data-split-item] {
  animation: split-clip-reveal 0.8s cubic-bezier(0.22, 0.68, 0.32, 1) forwards;
  animation-delay: calc(var(--line-index) * 0.08s);
}

@keyframes split-clip-reveal {
  to {
    clip-path: inset(0 0 0% 0);
    transform: translateY(0);
  }
}
```

Si prefieres la variante fade en vez de clip, cambia la propiedad animada por `opacity` (de 0 a 1) más un `translateY` suave, en vez de `clip-path`.

## Accesibilidad (no negociable)

- Las líneas visuales (`data-split-item`) deben llevar `aria-hidden="true"`.
- Debe existir un único elemento con el texto completo y sin dividir (clase `sr-only`/visualmente oculta) para que lectores de pantalla lean la frase entera y no cada línea suelta.
- Si el usuario tiene `prefers-reduced-motion: reduce`, desactivar la animación (mostrar el texto directamente, sin clip ni delay).

## Mi stack / restricciones

_(Completa esto antes de enviar el prompt: ej. "React + Tailwind, sin librerías de animación", o "HTML/CSS/JS vanilla", o "uso GSAP y quiero la versión con ScrollTrigger")._

## Petición final

Impleméntame este efecto de aparición de texto por líneas, con stagger y accesibilidad correcta, siguiendo el patrón de arriba, adaptado a mi stac
.
