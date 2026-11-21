/*
 * Secuencia de entrada del hero de portada (solo Home, solo la primera vez
 * de cada sesión; ~2,3 s).
 * Orden: brochazo -> "Natalia Pérez", párrafo y "Fisioterapia" con fundido y
 * subida, escalonados -> a la vez, la navbar y el botón de reserva nacen como
 * un círculo (con el símbolo NP / un icono de calendario), se abren hacia los
 * dos lados y revelan su contenido.
 * Las clases se añaden de forma acumulativa sobre <body class="home">;
 * el CSS correspondiente vive en css/home.css.
 */
(function () {
  "use strict";

  var body = document.body;
  if (!body.classList.contains("home")) return;
  // Solo la primera vez de cada sesión: el script del <head> pone js-intro
  // en <html> únicamente si aún no se ha visto. Si no está, la página ya se
  // ve completa y no hay nada que hacer.
  if (!document.documentElement.classList.contains("js-intro")) return;

  function start() {
    // La navbar empieza como un círculo (su alto) y crece hasta su ancho
    // real. Como el CSS ya la ha estrechado, se mide su tamaño final
    // forzando un instante el ancho normal. El símbolo NP debe quedar en el
    // centro del círculo: se mide cuánto hay que desplazarlo.
    var logo = document.querySelector(".site-nav__logo");
    var nav = document.querySelector(".site-nav");
    var menu = document.querySelector(".site-nav__menu");
    if (logo && nav && menu) {
      // Se mide la disposición FINAL (la normal, sin las reglas de la
      // secuencia) forzando un instante esos estilos en línea.
      var forced = [
        [nav, { width: "100%", height: "auto", overflow: "visible" }],
        [menu, { position: "static", width: "auto", flexWrap: "wrap", transform: "none" }]
      ];
      var saved = forced.map(function (f) {
        var o = {};
        Object.keys(f[1]).forEach(function (k) { o[k] = f[0].style[k]; f[0].style[k] = f[1][k]; });
        return o;
      });
      var navRect = nav.getBoundingClientRect();
      // Se centra la imagen del símbolo, no la caja del enlace (lleva 8px de
      // relleno a la izquierda).
      var logoImg = logo.querySelector("img") || logo;
      var logoRect = logoImg.getBoundingClientRect();
      var menuRect = menu.getBoundingClientRect();
      forced.forEach(function (f, i) {
        Object.keys(f[1]).forEach(function (k) { f[0].style[k] = saved[i][k]; });
      });
      var navCenter = navRect.left + navRect.width / 2;
      var logoCenter = logoRect.left - navRect.left + logoRect.width / 2;
      nav.style.setProperty("--nav-w", navRect.width + "px");
      nav.style.setProperty("--nav-h", navRect.height + "px");
      logo.style.setProperty("--logo-shift", navRect.height / 2 - logoCenter + "px");
      menu.style.setProperty("--menu-x", menuRect.left - navCenter + "px");
      menu.style.setProperty("--menu-w", Math.ceil(menuRect.width) + "px");
    }

    // El círculo del botón de reserva necesita su alto real (para ser un
    // círculo perfecto): aparece como círculo en su esquina y se abre hacia
    // la izquierda.
    var cta = document.querySelector(".floating-cta");
    if (cta) {
      var ctaRect = cta.getBoundingClientRect();
      cta.style.setProperty("--cta-h", ctaRect.height + "px");
      // El icono empieza en el centro del círculo (centro del botón) y
      // acaba a la izquierda: se mide cuánto hay que desplazarlo.
      var icon = cta.querySelector(".floating-cta__icon");
      if (icon) {
        var iconRect = icon.getBoundingClientRect();
        cta.style.setProperty(
          "--icon-shift",
          ctaRect.left + ctaRect.width / 2 - (iconRect.left + iconRect.width / 2) + "px"
        );
      }
    }

    try {
      sessionStorage.setItem("np-intro", "1");
    } catch (e) {}

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      body.classList.add("intro-done");
      return;
    }

    // [nombre de la clase, ms de espera desde el paso anterior]
    // Duración total: unos 2,3 s. La navbar y el botón entran a la vez.
    var STEPS = [
      ["intro-brush", 0],
      ["intro-name", 250],
      ["intro-lead", 200],
      ["intro-disc", 200],
      ["intro-stamp", 150],
      ["intro-cta", 0],
      ["intro-chrome", 650],
      ["intro-cta-open", 0],
      ["intro-done", 850]
    ];

    STEPS.reduce(function (delay, step) {
      delay += step[1];
      setTimeout(function () {
        body.classList.add(step[0]);
      }, delay);
      return delay;
    }, 0);
  }

  // Se espera a la tipografía (para medir bien la navbar), pero como mucho
  // 1,2 s: no se retiene la portada por una fuente lenta.
  var started = false;
  function once() {
    if (started) return;
    started = true;
    start();
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(once);
    setTimeout(once, 1200);
  } else {
    once();
  }
})();
