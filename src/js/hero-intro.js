/*
 * Secuencia de entrada del hero de portada (solo Home).
 * Orden: brochazo -> "Natalia Pérez" a máquina -> "Fisioterapia" a máquina
 * -> párrafo de apoyo -> la navbar nace como un círculo con el
 * símbolo NP y se abre hacia los dos lados revelando el menú -> solo entonces aparece el botón de reserva como un
 * círculo con un icono de calendario que
 * nace en el centro y se abre hacia los dos lados revelando el texto.
 * Las clases se añaden de forma acumulativa sobre <body class="home">;
 * el CSS correspondiente vive en css/home.css.
 */
(function () {
  "use strict";

  var body = document.body;
  if (!body.classList.contains("home")) return;

  function start() {
    // El efecto "máquina de escribir" necesita el ancho real de cada
    // texto (no el 100% del contenedor) para no recortarlo ni dejar
    // hueco de más. Se mide ya con la tipografía definitiva cargada.
    [".hero__name .type", ".hero__discipline .type"].forEach(function (sel) {
      var el = document.querySelector(sel);
      if (el) el.style.setProperty("--w", el.scrollWidth + 2 + "px");
    });

    // La navbar empieza como un círculo (su alto) y crece hasta su ancho
    // real. Como el CSS ya la ha estrechado, se mide su tamaño final
    // forzando un instante el ancho normal. El símbolo NP debe quedar en el
    // centro del círculo: se mide cuánto hay que desplazarlo.
    var logo = document.querySelector(".site-nav__logo");
    var nav = document.querySelector(".site-nav");
    if (logo && nav) {
      nav.style.width = "100%";
      nav.style.overflow = "visible";
      var navRect = nav.getBoundingClientRect();
      // Se centra la imagen del símbolo, no la caja del enlace (lleva 8px de
      // relleno a la izquierda).
      var logoImg = logo.querySelector("img") || logo;
      var logoRect = logoImg.getBoundingClientRect();
      nav.style.width = "";
      nav.style.overflow = "";
      var logoCenter = logoRect.left - navRect.left + logoRect.width / 2;
      nav.style.setProperty("--nav-w", navRect.width + "px");
      nav.style.setProperty("--nav-h", navRect.height + "px");
      logo.style.setProperty("--logo-shift", navRect.height / 2 - logoCenter + "px");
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

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      body.classList.add("intro-done");
      return;
    }

    // [nombre de la clase, ms de espera desde el paso anterior]
    var STEPS = [
      ["intro-brush", 0],
      ["intro-name", 750],
      ["intro-disc", 650],
      ["intro-lead", 800],
      ["intro-stamp", 700],
      ["intro-chrome", 650],
      ["intro-cta", 800],
      ["intro-cta-open", 650],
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

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(start);
  } else {
    start();
  }
})();
