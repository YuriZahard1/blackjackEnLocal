/**
 * db.js — Pool de conexiones a MySQL (mysql2/promise).
 * Las credenciales se leen de .env; nunca llegan al navegador.
 */
const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  // El servidor del aula exige conexión cifrada (TLS). DB_SSL=false para un MySQL local sin TLS.
  ssl: process.env.DB_SSL === "false" ? undefined : { rejectUnauthorized: false },
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || "Blackjack",
  waitForConnections: true,
  connectionLimit: 10,
  // DATETIME/DATE como texto ("2026-06-18 20:42:00") para no desplazar la hora por la zona horaria.
  dateStrings: true,
});

module.exports = pool;
