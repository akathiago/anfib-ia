/* ==========================================================================
   ANFIB.IA — main.js
   Utilidades mínimas. Mejora progresiva: si este archivo no carga, la revista
   se sigue viendo y leyendo igual.
   ========================================================================== */

(function () {
  "use strict";

  /* --- Año automático en footer y metadatos --------------------------------
     Cualquier elemento con [data-fecha] muestra el año actual.
     Así no hay que actualizar "2026" a mano cada enero. */
  function ponerAnio() {
    var anio = new Date().getFullYear();
    var nodos = document.querySelectorAll("[data-fecha]");
    for (var i = 0; i < nodos.length; i++) {
      nodos[i].textContent = anio;
    }
  }

  /* --- Marcar el link activo en la navegación ------------------------------
     Si estás en una nota, el "← Portada" no necesita nada; esto resalta el
     enlace de la sección actual cuando coincide con el archivo abierto. */
  function marcarNavActiva() {
    var archivo = window.location.pathname.split("/").pop() || "index.html";
    var links = document.querySelectorAll(".cabecera__nav a");
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute("href") || "";
      if (href.indexOf(archivo) !== -1 && archivo !== "index.html") {
        links[i].setAttribute("aria-current", "page");
      }
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    ponerAnio();
    marcarNavActiva();
  });
})();
