/* ==========================================================================
   ANFIB.IA — efectos.js
   Aparición suave de los bloques al entrar en pantalla (fade + leve subida).
   Es decorativo y progresivo: si este JS no carga, NADA se oculta y la
   revista se ve completa igual.
   ========================================================================== */

(function () {
  "use strict";

  /* Respetamos a quien pidió menos movimiento: no animamos. */
  var sinMovimiento = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (sinMovimiento) return;

  /* Si el navegador no soporta IntersectionObserver, no hacemos nada
     (todo queda visible, que es el estado por defecto). */
  if (!("IntersectionObserver" in window)) return;

  document.addEventListener("DOMContentLoaded", function () {
    /* Ojo: el mástil y la nota destacada de portada ya entran animados desde
       portada.css, así que acá sólo revelamos lo que está más abajo. */
    var seleccion = [
      ".corta",
      ".cortas__encabezado",
      ".nota__head",
      ".nota__figura",
      ".nota__texto"
    ].join(",");

    var bloques = Array.prototype.slice.call(document.querySelectorAll(seleccion));
    if (!bloques.length) return;

    bloques.forEach(function (el) { el.classList.add("reveal-init"); });

    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("reveal-on");
          observador.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    bloques.forEach(function (el) { observador.observe(el); });
  });
})();
