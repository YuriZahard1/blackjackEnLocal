/**
 * server.js — Servidor Express de Veintiuno.
 *  · API REST de lectura en /api (datos de MySQL).
 *  · Además sirve el frontend (carpeta padre) en http://localhost:3000.
 */
require("dotenv").config();

const path = require("path");
const express = require("express");
const cors = require("cors");
const pool = require("./src/config/db");
const partidasRoutes = require("./src/routes/partidas.routes");
const catalogosRoutes = require("./src/routes/catalogos.routes");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// CORS: solo los orígenes indicados en .env (p. ej. Live Server en el puerto 5500).
const allowedOrigins = (
  process.env.CORS_ORIGINS || "http://localhost:5500,http://127.0.0.1:5500"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
app.use(cors({ origin: allowedOrigins, methods: ["GET"] }));
app.use(express.json());

// ───────── API ─────────
app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.status(200).json({ status: "ok", database: "conectada" });
  } catch (error) {
    res.status(500).json({ status: "error", database: "sin conexión" });
  }
});
app.use("/api/partidas", partidasRoutes);
app.use("/api", catalogosRoutes);

// Ruta de la API inexistente → 404 en JSON
app.use("/api", (req, res) => {
  res.status(404).json({ error: "Ruta no encontrada." });
});

// ───────── Frontend estático ─────────
const FRONTEND_DIR = path.join(__dirname, "..");
app.use("/backend", (req, res) => res.status(404).end()); // no exponer el código del servidor
app.use("/database", (req, res) => res.status(404).end());
app.use(express.static(FRONTEND_DIR, { dotfiles: "deny" }));

// Error no controlado → 500
app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Error interno del servidor." });
});

app.listen(PORT, () => {
  console.log(`Servidor de Veintiuno en http://localhost:${PORT}`);
});
