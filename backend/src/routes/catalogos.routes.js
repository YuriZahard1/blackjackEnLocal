const { Router } = require("express");
const { listarResultados, listarBarajas } = require("../controllers/catalogos.controller");

const router = Router();

router.get("/resultados", listarResultados);
router.get("/barajas", listarBarajas);

module.exports = router;
