/**
 * partidas.controller.js — Lectura (READ) de la tabla `partidas`.
 * Se une con usuarios, resultados y barajas para devolver datos legibles.
 */
const pool = require("../config/db");

// Columnas con los nombres que usa el frontend (js/dashboard.js y js/detalle.js).
const SELECT_PARTIDAS = `
  SELECT p.id_partida          AS id,
         p.nombre              AS name,
         p.fecha_partida       AS playedAt,
         r.nombre              AS result,
         p.puntuacion_jugador  AS playerScore,
         p.puntuacion_banca    AS dealerScore,
         p.manos               AS hands,
         b.cantidad            AS decks,
         p.notas               AS notes,
         p.origen              AS source,
         u.nombre              AS userName
    FROM partidas p
    INNER JOIN resultados r ON r.id_resultado = p.id_resultado
    INNER JOIN barajas    b ON b.id_baraja    = p.id_baraja
    INNER JOIN usuarios   u ON u.id_usuario   = p.id_usuario`;

/** GET /api/partidas?resultado=Victoria&q=texto — listado, de más reciente a más antigua. */
async function listarPartidas(req, res) {
  const where = [];
  const params = [];

  if (req.query.resultado) {
    where.push("r.nombre = ?");
    params.push(String(req.query.resultado));
  }
  if (req.query.q) {
    where.push("p.nombre LIKE ?");
    params.push("%" + String(req.query.q) + "%");
  }

  const sql = SELECT_PARTIDAS
    + (where.length ? " WHERE " + where.join(" AND ") : "")
    + " ORDER BY p.fecha_partida DESC";

  try {
    const [rows] = await pool.query(sql, params);
    res.status(200).json(rows);
  } catch (error) {
    console.error("Error al listar partidas:", error.message);
    res.status(500).json({ error: "No se pudieron obtener las partidas." });
  }
}

/** GET /api/partidas/:id — una partida por su id. */
async function obtenerPartida(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "El id de la partida no es válido." });
  }

  try {
    const [rows] = await pool.query(SELECT_PARTIDAS + " WHERE p.id_partida = ?", [id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: "Partida no encontrada." });
    }
    res.status(200).json(rows[0]);
  } catch (error) {
    console.error("Error al obtener la partida:", error.message);
    res.status(500).json({ error: "No se pudo obtener la partida." });
  }
}

/** GET /api/partidas/estadisticas — total y recuento por resultado (LEFT JOIN para incluir los que tienen 0). */
async function obtenerEstadisticas(req, res) {
  try {
    const [rows] = await pool.query(`
      SELECT r.nombre AS result, COUNT(p.id_partida) AS total
        FROM resultados r
        LEFT JOIN partidas p ON p.id_resultado = r.id_resultado
       GROUP BY r.id_resultado, r.nombre`);

    const stats = { total: 0, Victoria: 0, Derrota: 0, Empate: 0 };
    rows.forEach((row) => {
      stats[row.result] = Number(row.total);
      stats.total += Number(row.total);
    });
    res.status(200).json(stats);
  } catch (error) {
    console.error("Error al obtener estadísticas:", error.message);
    res.status(500).json({ error: "No se pudieron obtener las estadísticas." });
  }
}

module.exports = { listarPartidas, obtenerPartida, obtenerEstadisticas };
