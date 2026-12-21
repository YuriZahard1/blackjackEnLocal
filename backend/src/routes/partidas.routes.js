const { Router } = require("express");
const { listarPartidas, obtenerPartida, obtenerEstadisticas } = require("../controllers/partidas.controller");

const router = Router();

router.get("/", listarPartidas);
// Antes de "/:id" para que "estadisticas" no se interprete como un id.
router.get("/estadisticas", obtenerEstadisticas);
router.get("/:id", obtenerPartida);

module.exports = router;
