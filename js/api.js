/**
 * api.js — Cliente de la API REST (backend Express + MySQL).
 * Sustituye a mockData.js: las partidas de ejemplo vienen ahora de la base de datos.
 *
 * Si la web se sirve desde Express (puerto 3000) se usa la misma URL;
 * si se abre con Live Server (5500) o como archivo, se apunta a localhost:3000.
 */
(function (BJ) {
  "use strict";

  var sameOrigin = window.location.port === "3000";
  BJ.API_URL = sameOrigin ? "/api" : "http://localhost:3000/api";

  /** GET a la API. Lanza un Error con .status si la respuesta no es 2xx o no hay conexión. */
  async function getJSON(path) {
    var response;
    try {
      response = await fetch(BJ.API_URL + path, { headers: { Accept: "application/json" } });
    } catch (networkError) {
      var offline = new Error("No se pudo conectar con el servidor.");
      offline.status = 0;
      throw offline;
    }

    var data = await response.json().catch(function () { return null; });
    if (!response.ok) {
      var error = new Error((data && data.error) || "Error " + response.status);
      error.status = response.status;
      throw error;
    }
    return data;
  }

  /** "2026-06-18 20:42:00" (DATETIME de MySQL) → milisegundos en hora local. */
  function toTimestamp(value) {
    return new Date(String(value).replace(" ", "T")).getTime();
  }

  /** Adapta una fila de la API al formato de partida que usa el resto del frontend. */
  function fromApi(row) {
    return {
      id: String(row.id),
      name: row.name,
      playedAt: toTimestamp(row.playedAt),
      result: row.result,
      playerScore: row.playerScore,
      dealerScore: row.dealerScore,
      hands: row.hands,
      decks: row.decks,
      notes: row.notes,
      source: row.source,
      userName: row.userName,
      remote: true, // viene de MySQL (solo lectura en este hito)
    };
  }

  /** ¿El id corresponde a una partida de la base de datos (numérico)? */
  BJ.isRemoteId = function (id) {
    return /^\d+$/.test(String(id));
  };

  BJ.fetchMatches = async function () {
    var rows = await getJSON("/partidas");
    return rows.map(fromApi);
  };

  BJ.fetchMatch = async function (id) {
    return fromApi(await getJSON("/partidas/" + encodeURIComponent(id)));
  };
})(window.BJ = window.BJ || {});
