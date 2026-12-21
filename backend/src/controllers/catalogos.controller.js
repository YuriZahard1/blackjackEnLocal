/**
 * catalogos.controller.js — Lectura de las tablas de catálogo (resultados y barajas).
 */
const pool = require("../config/db");

async function listarResultados(req, res) {
  try {
    const [rows] = await pool.query("SELECT id_resultado AS id, nombre AS name FROM resultados ORDER BY id_resultado");
    res.status(200).json(rows);
  } catch (error) {
    console.error("Error al listar resultados:", error.message);
    res.status(500).json({ error: "No se pudieron obtener los resultados." });
  }
}

async function listarBarajas(req, res) {
  try {
    const [rows] = await pool.query("SELECT id_baraja AS id, cantidad AS decks FROM barajas ORDER BY cantidad");
    res.status(200).json(rows);
  } catch (error) {
    console.error("Error al listar barajas:", error.message);
    res.status(500).json({ error: "No se pudieron obtener las barajas." });
  }
}

module.exports = { listarResultados, listarBarajas };
