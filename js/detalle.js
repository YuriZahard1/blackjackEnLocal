/**
 * detalle.js — detalle.html?id=...
 * Ficha detallada de una partida: se lee el id de la URL y se pide a la API
 * (GET /api/partidas/:id) o, si es una partida local, al almacenamiento del navegador.
 */
(function (BJ) {
  "use strict";
  if (BJ.redirecting) return;

  var id = new URLSearchParams(window.location.search).get("id");

  var detail = document.getElementById("detail");
  var loading = document.getElementById("detail-loading");
  var notFound = document.getElementById("not-found");

  var ORIGINS = { ejemplo: "Dato de ejemplo", manual: "Registrada a mano", jugada: "Jugada en la mesa" };

  function showMessage(title, text) {
    loading.hidden = true;
    detail.hidden = true;
    notFound.hidden = false;
    document.getElementById("nf-title").textContent = title;
    document.getElementById("nf-text").textContent = text;
    document.title = title + " · Veintiuno";
  }

  function set(field, text) {
    document.querySelectorAll('[data-field="' + field + '"]').forEach(function (node) { node.textContent = text; });
  }

  function paint(match) {
    loading.hidden = true;
    detail.hidden = false;

    document.title = match.name + " · Veintiuno";
    set("name", match.name);
    set("result", match.result);
    set("date", BJ.formatMatchDate(match.playedAt));
    set("player", match.playerScore);
    set("dealer", match.dealerScore);
    set("hands", match.hands);
    set("decks", match.decks || 6);
    set("owner", match.remote ? match.userName : "Tú (guardada en este navegador)");
    set("origin", ORIGINS[match.source] || (match.example ? ORIGINS.ejemplo : ORIGINS.jugada));
    document.querySelector(".badge").classList.add("badge--" + BJ.TONES[match.result]);

    var note = document.getElementById("detail-note");
    if (match.notes) set("notes", match.notes);
    else note.hidden = true;

    // Las partidas de la base de datos son de solo lectura en este hito: solo se borran las locales.
    var deleteButton = document.getElementById("delete-match");
    if (match.remote) {
      deleteButton.hidden = true;
      document.getElementById("remote-note").hidden = false;
      return;
    }

    deleteButton.addEventListener("click", function () {
      BJ.openModal({
        title: "¿Eliminar esta partida?",
        body: BJ.h("p", {}, "«" + match.name + "» se borrará de tu historial y no se podrá recuperar."),
        actions: [
          { label: "Cancelar", variant: "secondary" },
          {
            label: "Eliminar",
            variant: "danger",
            onClick: function () {
              BJ.deleteMatch(BJ.session, match.id);
              BJ.go("index.html");
            },
          },
        ],
      });
    });
  }

  async function load() {
    if (!id) return showMessage("Partida no encontrada", "No se ha indicado ninguna partida.");
    try {
      var match = await BJ.findMatch(BJ.session, id);
      if (!match) return showMessage("Partida no encontrada", "La partida que buscas no existe o se ha eliminado.");
      paint(match);
    } catch (error) {
      if (error.status === 404 || error.status === 400) {
        showMessage("Partida no encontrada", "La partida que buscas no existe o se ha eliminado.");
      } else {
        showMessage("Sin conexión con el servidor", error.message + " Comprueba que el backend está arrancado (npm run dev en /backend).");
      }
    }
  }

  load();
})(window.BJ = window.BJ || {});
