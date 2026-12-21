-- =============================================================================
--  Veintiuno · Blackjack — seed.sql
--  Datos de prueba. Ejecutar después de schema.sql.
--  Contraseñas de los usuarios demo: hashes bcrypt (no se guardan en claro).
-- =============================================================================

USE Blackjack;

INSERT INTO roles (id_rol, nombre) VALUES
  (1, 'usuario'),
  (2, 'administrador');

INSERT INTO resultados (id_resultado, nombre) VALUES
  (1, 'Victoria'),
  (2, 'Derrota'),
  (3, 'Empate');

INSERT INTO barajas (id_baraja, cantidad) VALUES
  (1, 1),
  (2, 2),
  (4, 4),
  (6, 6),
  (8, 8);

INSERT INTO usuarios (id_usuario, id_rol, nombre, email, fecha_nacimiento, password_hash) VALUES
  (1, 1, 'JugadorDemo', 'jugador@example.test', '2000-04-15', '$2b$12$MOT/gUvKgMLGGKv5wlT5PeYrzFiNTXmQ/HJsHVHTb0lTmDqjcFroK'),
  (2, 1, 'AlexDemo',    'alex@example.test',    '1999-09-10', '$2b$12$BNMurqdpP/0VMOHwE7UoKeWEflH.mhJhT.dKcAGYhv9hTywzpJlVC'),
  (3, 2, 'AdminDemo',   'admin@example.test',   '1995-01-20', '$2b$12$0B6e8ErYI4jDQr6UyHRCXeiJJZv6aRTkS2Mr.NrJR8MXbF/d/j7HG');

INSERT INTO partidas
  (id_partida, id_usuario, id_resultado, id_baraja, nombre, fecha_partida, puntuacion_jugador, puntuacion_banca, manos, notas, origen)
VALUES
  (1,  1, 1, 6, 'Noche de ases',       '2026-06-18 20:42:00', 21, 19, 3, 'Blackjack en la segunda mano. La banca se quedó en 19.', 'ejemplo'),
  (2,  1, 2, 6, 'Ronda rápida',        '2026-06-17 18:10:00', 22, 18, 2, 'Pedí carta con 16 y me pasé por uno.', 'ejemplo'),
  (3,  1, 3, 4, 'Mesa esmeralda',      '2026-06-15 22:31:00', 20, 20, 4, 'Cuatro manos muy igualadas.', 'ejemplo'),
  (4,  1, 1, 6, 'Después del trabajo', '2026-06-12 19:05:00', 20, 24, 5, 'La banca se pasó con 24.', 'ejemplo'),
  (5,  1, 1, 2, 'Blackjack directo',   '2026-06-09 21:22:00', 21, 17, 1, 'As y figura en el reparto inicial.', 'ejemplo'),
  (6,  2, 2, 6, 'Viernes clásico',     '2026-06-06 17:46:00', 18, 20, 3, 'Me planté con 18 y la banca sacó 20.', 'ejemplo'),
  (7,  2, 3, 8, 'Última mano',         '2026-06-02 23:14:00', 19, 19, 2, 'Empate a 19 en la última ronda de la noche.', 'ejemplo'),
  (8,  2, 2, 6, 'Tarde de cartas',     '2026-05-30 16:30:00', 23, 17, 4, 'Dividí un par de 8 y una de las manos se pasó.', 'ejemplo'),
  (9,  1, 1, 1, 'Mesa de práctica',    '2026-06-19 17:30:00', 20, 18, 1, 'Victoria por dos puntos.', 'manual'),
  (10, 2, 2, 2, 'Ronda de junio',      '2026-06-20 18:10:00', 24, 19, 1, 'Me pasé de 21.', 'manual'),
  (11, 1, 3, 4, 'Empate a veinte',     '2026-06-21 19:20:00', 20, 20, 1, 'Ambos con veinte.', 'manual'),
  (12, 2, 1, 6, 'As de corazones',     '2026-06-22 20:05:00', 21, 18, 1, 'Blackjack inicial.', 'jugada'),
  (13, 1, 2, 8, 'Mesa nocturna',       '2026-06-23 22:15:00', 17, 20, 1, 'La banca ganó.', 'jugada'),
  (14, 2, 1, 4, 'Ronda tranquila',     '2026-06-24 16:25:00', 19, 22, 1, 'La banca se pasó.', 'manual'),
  (15, 1, 3, 6, 'Cierre de sesión',    '2026-06-25 21:10:00', 18, 18, 1, 'Empate final.', 'jugada');
