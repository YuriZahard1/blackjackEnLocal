/**
 * dashboard.js — index.html
 * Pinta las tarjetas con las partidas de la API (MySQL) + las partidas locales del usuario,
 * con buscador y filtros en tiempo real y estadísticas.
 */
(function (BJ) {
  "use strict";
  if (BJ.redirecting) return;

  var grid = document.getElementById("match-grid");
  var emptyState = document.getElementById("empty-state");
  var apiNotice = document.getElementById("api-notice");
  var live = document.getElementById("live-status");
  var search = document.getElementById("search");
  var template = document.getElementById("match-card-template");
  var skeletonTemplate = document.getElementById("match-card-skeleton");
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  var resetButton = document.getElementById("reset-filters");

  var allMatches = [];
  var query = "";
  var filter = "all";

  // ───────── Cabecera del resumen ─────────
  document.getElementById("session-title").textContent = BJ.isGuest ? "Resumen de la sesión" : "Resumen de tu cuenta";
  document.getElementById("session-note").textContent = BJ.isGuest
    ? "Modo invitado: tus partidas locales se borrarán al cerrar la sesión."
    : "Partidas de la base de datos y las que registras en este navegador.";

  function renderStats(matches) {
    var countBy = function (result) {
      return matches.filter(function (match) { return match.result === result; }).length;
    };
    document.querySelector('[data-stat="total"]').textContent = matches.length;
    document.querySelector('[data-stat="wins"]').textContent = countBy("Victoria");
    document.querySelector('[data-stat="losses"]').textContent = countBy("Derrota");
    document.querySelector('[data-stat="draws"]').textContent = countBy("Empate");
  }

  // ───────── Tarjetas (clonando la <template> del HTML) ─────────
  function handsText(n) {
    return n + " " + (n === 1 ? "mano" : "manos");
  }

  function buildCard(match) {
    var card = template.content.firstElementChild.cloneNode(true);
    var set = function (field, text) { card.querySelector('[data-field="' + field + '"]').textContent = text; };

    card.querySelector(".badge").classList.add("badge--" + BJ.TONES[match.result]);
    set("result", match.result);
    set("date", BJ.formatMatchDate(match.playedAt));
    set("name", match.name);
    set("owner", match.remote ? match.userName : "Tú · en este navegador");
    set("player", match.playerScore);
    set("dealer", match.dealerScore);
    set("hands", handsText(match.hands));
    card.querySelector('[data-field="link"]').href = "pages/detalle.html?id=" + encodeURIComponent(match.id);
    return card;
  }

  function showSkeletons(count) {
    var items = [];
    for (var i = 0; i < count; i++) items.push(skeletonTemplate.content.firstElementChild.cloneNode(true));
    grid.replaceChildren.apply(grid, items);
    grid.setAttribute("aria-busy", "true");
    live.textContent = "Cargando partidas…";
  }

  // ───────── Filtrado en tiempo real ─────────
  function render() {
    filterButtons.forEach(function (btn) {
      var active = btn.dataset.filter === filter;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    var term = query.trim().toLowerCase();
    var visible = allMatches.filter(function (match) {
      var matchesFilter = filter === "all" || match.result === filter;
      return matchesFilter && match.name.toLowerCase().includes(term);
    });

    grid.replaceChildren.apply(grid, visible.map(buildCard));
    grid.removeAttribute("aria-busy");
    grid.hidden = visible.length === 0;
    emptyState.hidden = visible.length > 0;
    live.textContent = "Mostrando " + visible.length + " de " + allMatches.length + " partidas";
  }

  search.addEventListener("input", function () {
    query = search.value;
    render();
  });

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filter = btn.dataset.filter;
      render();
    });
  });

  resetButton.addEventListener("click", function () {
    query = "";
    filter = "all";
    search.value = "";
    render();
  });

  // ───────── Carga inicial desde la API ─────────
  async function load() {
    showSkeletons(6);
    var data = await BJ.getAllMatches(BJ.session);
    allMatches = data.matches;

    apiNotice.hidden = !data.apiError;
    if (data.apiError) {
      apiNotice.querySelector("[data-field='api-error']").textContent = data.apiError.message;
    }

    renderStats(allMatches);
    render();
  }

  document.getElementById("retry-api").addEventListener("click", load);
  load();
})(window.BJ = window.BJ || {});
