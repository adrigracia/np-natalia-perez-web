# Hero: secuencia de entrada al cargar la home

**Rama:** `claude/web-design-proposals-297bda`
**Archivos implicados:** `src/index.html`, `src/css/home.css`,
`src/js/hero-intro.js`, `src/_includes/floating-cta.html`.

## Qué se pidió

Tras descartar varias propuestas de rediseño visual completo (ver más
abajo), la usuaria pidió, en pasos sucesivos sobre el hero de la home:

1. Una secuencia de entrada al cargar la página, en vez de que todo
   aparezca a la vez.
2. Que el hero quepa en cualquier alto de pantalla sin que la siguiente
   sección asome ni que el botón de reserva se solape con el contenido.
3. Refinar cómo aparecen la navbar y el botón de reserva al final.
4. Ajustes de pulido sobre esos efectos (difuminado, centrado, rebote,
   orden de aparición).

## Decisión: por qué no se rediseñó visualmente

Se propusieron tres direcciones de rediseño (maquetas en un Artifact
aparte, no en el repo) y la usuaria las rechazó todas, pero pidió seguir
iterando sobre el diseño actual con cambios puntuales dirigidos por
ella. Desde entonces el trabajo es sobre el hero existente, no un
rediseño.

## Qué se construyó (estado final de esta sesión)

Todo el efecto vive bajo `<body class="home">` + `<html class="js">`
(añadida por un script inline en el `<head>` de `index.html`), así que
**no afecta a `natalia.html`, `legal.html` ni `politicas-centro.html`**,
que comparten los parciales `nav.html` y `floating-cta.html` pero no la
clase `home`.

Orden de la secuencia (clases añadidas de forma acumulativa sobre
`body`, temporizadas desde `hero-intro.js`):

1. `intro-brush` — el brochazo del hero se revela de derecha a izquierda
   con una máscara de degradado (`mask-image`, no `clip-path`: un
   `clip-path` recto dejaba un filo demasiado duro).
2. `intro-name` — "Natalia Pérez" se escribe a máquina (ancho real del
   texto medido por JS tras cargar la fuente, no `width:100%`: medir
   antes de que la fuente cargase recortaba el texto).
3. `intro-disc` — "Fisioterapia" se escribe a máquina igual.
4. `intro-lead` — el párrafo de apoyo aparece con un fundido.
5. `intro-stamp` — el símbolo "NP" de la navbar aparece solo, en el
   centro de la pantalla, sin fondo, con un pequeño rebote
   (`@keyframes nav-stamp`).
6. `intro-chrome` — la píldora de la navbar se abre hacia los dos lados
   (`clip-path`) mientras el símbolo se desliza a su sitio real a la
   izquierda; el menú (enlaces + botón "Natalia") se revela a la vez.
7. `intro-cta` — **solo entonces**, el botón de reserva entra como un
   círculo que se desliza desde la derecha y rebota un poco al llegar a
   su sitio (`@keyframes cta-stamp`, no `transition`: ver bug más abajo).
8. `intro-cta-open` — el círculo se ensancha hacia la derecha hasta
   formar la píldora completa, revelando el texto "Reserva tu cita".
9. `intro-done` — estado final / red de seguridad: fuerza el resultado
   completo por si algo falla a mitad de la secuencia.

Con `prefers-reduced-motion: reduce`, el script salta directo a
`intro-done` y todo aparece sin animación. Sin JavaScript, nada de esto
se aplica (las reglas van bajo `html.js`) y la página se ve completa
desde el principio.

### El ajuste de altura del hero

`.hero` pasó a `min-height: calc(100svh - var(--nav-height))` (con
`dvh` como mejora progresiva) para que ocupe siempre la pantalla
completa — antes, en pantallas altas (iPhone 14 y similares), el hero
terminaba antes de llenar la pantalla y la siguiente sección asomaba
junto al botón flotante. Se resta `--nav-height` porque `.page-body` ya
reserva ese hueco arriba; sin restarlo, el hero se pasaba de la
pantalla justo esa cantidad.

Entre el nombre y "Fisioterapia" hay un contenedor nuevo
(`.hero__lead-wrap`, `flex:1`) que reparte el hueco sobrante: centra el
párrafo en vertical y deja "Fisioterapia" siempre pegada abajo, cerca
del botón, sea cual sea el alto de pantalla (~19px de margen,
comprobado de 375 a 1024px de alto).

Los paddings verticales de `.hero` (móvil y escritorio) usan
`clamp(mínimo, Nsvh, valor-original)`: en pantallas normales no cambia
nada; solo se comprimen en pantallas muy bajas (móvil en horizontal).

## Dos bugs reales encontrados y corregidos

1. **Texto del botón visible antes de tiempo.** El texto "Reserva tu
   cita" empieza a 25px del borde y el círculo de la fase "bola" mide
   ~22-25px de radio, así que el propio recorte ya dejaba ver las
   primeras letras. Se separó en `.floating-cta__label`, oculto por
   opacidad aparte del `clip-path` del botón.

2. **El botón se deslizaba solo al cargar, antes de tiempo.** La
   distancia de deslizamiento (`--cta-slide`) se mide y se fija por JS
   nada más cargar. Al declarar la `transition` de `transform` en el
   estado base del botón, el navegador interpretaba ese primer ajuste
   del valor (antes de que arrancara la secuencia) como un cambio a
   animar, y el botón ya se había deslizado a su sitio mucho antes de
   que le tocara el turno. Se resolvió pasando el rebote de
   `transition` a `@keyframes` (como ya se hacía para el rebote del
   logo), que no tiene este problema porque solo se dispara al aplicar
   la clase, nunca por cambios de valor de fondo.

## Pendiente / abierto

- La usuaria reporta que en iPad el hero (o algo de esta secuencia) se
  ve mal. Sin diagnosticar todavía — a revisar en la próxima sesión que
  toque esto, probablemente orientación/viewport de iPad en Safari.
- El botón flotante "Reserva tu cita" puede solaparse visualmente con
  "Fisioterapia" en pantallas muy bajas (menos de ~400px de alto) —
  comportamiento preexistente del botón fijo original, no introducido
  por esta secuencia; no se ha tocado a petición de la usuaria.

## Flujo de trabajo de esta sesión (para las que vengan)

- Cada cambio pedido se aplicó como un commit local separado en esta
  rama, nunca se hizo push a `origin` hasta que la usuaria lo pidió
  explícitamente para poder trabajar desde el iPad.
- La rama ya está subida a GitHub (`origin/claude/web-design-proposals-297bda`)
  y Vercel genera una preview automática para ella. `main` y la web
  publicada no se han tocado en ningún momento.
