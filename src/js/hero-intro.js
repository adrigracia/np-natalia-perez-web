/*
 * Secuencia de entrada del hero de portada (solo Home).
 * Orden: brochazo -> "Natalia Pérez" a máquina -> "Fisioterapia" a máquina
 * -> párrafo de apoyo -> navbar y botón "Reserva tu cita" juntos.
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
      ["intro-chrome", 700],
      ["intro-done", 500]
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
