# 03 · Secciones — NP Natalia Perez Fisioterapeuta

> Recorrido de la web de arriba abajo. Por cada sección: qué es, qué contiene y qué pasa (intención e interacción), no cómo se ve al píxel.

Por cada sección se define:
- **Propósito:** qué hace por el objetivo del sitio.
- **Contenido:** qué elementos lleva.
- **Interacción:** qué pasa al hover, clic o scroll.
- **Referencia:** de qué referencia sale, si aplica.
- **En móvil / sin animación:** cómo se comporta (el táctil no tiene hover; respetar reduced-motion).

---

## Estructura del sitio (mapa)
```
/ (una página, se recorre en scroll)
├─ Cabecera + menú: Valoración; Tarifas; Contacto; Natalia (Acceso a página página)
├─ Portada (hero)
├─ Introducción
├─ Valoración inicial (se llama: Valoración, desde el menú ancla)
└─ Tarifas y bonos (se llama: Tarifas, desde el menú ancla)
└─ Sección diferencial
└─ Talleres y comunidad (se llama: Talleres, desde el menú ancla)
└─ Oferta de lanzamiento (se llama: Ofertas, desde el menú ancla)
└─ Footer

Quiero que en pantallas grandes **el scroll vaya por secciones** (cada una ocupa la pantalla y el scroll "asienta" en la siguiente), de forma suave y agradable, no a saltos bruscos. En móvil, scroll normal.

---
PAGINA: HOME
## Sección-Navbar-fija y común a todas las páginas(anclas a las secciones, ninguno de los textos por los que empieza la sección puede comenzar viéndose detrás del menú)
- Propósito: Fija arriba, minimal: a la izquierda **mi nombre escrito** (logo = "NP" en svg)
- Contenido: ***Menú* 
- Interacción: link en formato ancla a las secciones
- Referencia:
- Móvil / sin hamburgues: mantine los links de ancla para dirigirse a las secciones. Estas anclas se maquetan desde la derecha dentro del menú.

## Sección-presentación (hero)
- Propósito: deben aparecer los elementos animados al entrar a la web
* Contenido 1: Texto: Natalia Pérez.
- Interacción: aparece arriba desde la izquierda al entrar a la web.
* Contenido 2: Texto: Fisioterapeuta.
- Interacción: aparece desde la abajo a la derecha al entrar a la web.
* Contenido 3: párrafo estrecho que aparece en medio de contenido 1 y 2.
- Referencia: https://aircenter.space/
- Móvil / reduced-motion: a de ser lo más parecido a desktop y tablet.

## Sección-informativa
- Propósito: Aquí explicaría el problema que resuelve la propuesta.
- Contenido: escritorio: imagen a la izquierda y texto a la derecha. Móvil: títuo 
- Interacción: aparecen cuando se hace scroll.
- Referencia:
- Móvil / reduced-motion: al no poder dividir la pantalla deberá adaptarse la imagen para que aparezca arriva en vez de a la izquierda y el texto abajo en vez de a la derecha. Lo más importante es el texto en vez de la imagen.

## Sección-validación
- Propósito: Explicar su valor diferencial como fisioterapeuta
- Contenido: Texto explicativo, como es denso e importante
- Interacción:
- Referencia:
- Móvil / reduced-motion: adaptar el texto al móvil.

## Sercción-tarifas
- Propósito: dar a conocer los servicios de Natalia Perez mediante las tarifas y los bonos.
- Contenido: El contenido está maquetado en 4 tarjetas 
- Interacción: las cards van apareciendo según se hace scroll, van maquetadas de dos en dos.
- Referencia:
- Móvil / reduced-motion: en móvil se tiene que adaptar para ver las tarjetas de una en una.

## Sección-diferencial
- Propósito: hacer una cambio de información más ligera.
- Contenido: dos textos y una imagen, texto uno a la izquierda, imagen en medio, texto 2 a la derecha. Se superponen un poco para dar dinamismo. 
- Interacción: los elementos van apareciendo según se hace scroll, van maquetadas de dos en dos.
- Referencia:
- Móvil / reduced-motion: en móvil se tiene que adaptar para ver las tarjetas de una en una.

## Sección: Seccion-oferta
- Propósito: que los usuarios conozcan la oferta de apertura que durará dos meses, desde que se publique la web, ahora en septiembre, hasta que termine octubre, será un espacio temporal.
- Contenido:  background de un círculo y el texto encima.
- Interacción: El círculo se debe dibujar mientras se el usuario hace scroll y se rellena como si alguien estuviera dibujando con un pincel, nada mas terminar de rellenarse el círculo el texto aparece º
- Referencia:
- Móvil / reduced-motion: 

  
## Sección: Footer
- Propósito: minimalista.
- Contenido: EL que hay en figma.
- Interacción: breve, para que el usuario tenga acceso al contacto de whatsapp y la página con el aviso legal.
- Referencia:
- Móvil / reduced-motion: que quepa toda la información.

---
PAGINA: Natalia
- Figma página Natalia.
- Está diseñada solo en Desktop, pero tu puedes hacer que se adapte correctamente a móvil y tablet.

---
Páginas legales
- Tienes los textos para crearlas contexto plano desde el documento: textos-legales-natalia-perez-fisioterapia.md

---
Banner cookies
- Tienes los textos en el archivo: ventana-cookies.md
- La ventana tiene que ocupar lo menos posible y ser lo más minimalista posible.

---

## Comportamientos globales
- **Scroll: por secciones: cuando es tablet y desktop, porque el contenido suele caber perfectamente, en caso del móvil el móvil el scroll ayuda a subir la sección pero debe dejar continuar hacer scroll normal hasta que termine la sección. Esto pasará con la Sección Tarifas y bonos, y Valoración. Las animaciones acompañan la jerarquía en vez de decorar.

- **Botón: Reservar, siempre visible** se verá a la derecha abajo a la derecha de la pantalla siempre fijo y desde que entramos en la web.

- **Accesibilidad:** La web debe poder navegarse completamente mediante teclado, mostrar de forma visible el elemento que tiene el foco y respetar la preferencia del sistema prefers-reduced-motion. Cuando esta opción esté activada, se deberán reducir o eliminar las animaciones y movimientos no esenciales, como efectos de entrada, parallax, desplazamientos automáticos o transiciones excesivas.

- Menú por anclas más páginas: La web en una home que e puede navegar por anclas y hacer scroll, pero combina que tiene un link a una página, esta tendrá sus animaciones y no habrá anclas desde el menú, pero cuando accedemos a un contenido de ancla desde esta página tiene que haber un efecto de transición suave, es decir: no puede cargar la web desde arriba e ir rápidamente al ancla, eso hace un efecto que molesta a l usuario, debería poder hacer un efecto de abrir directamente esa página dese esa sección (solo cuando vamos desde una página externa a las anclas).


