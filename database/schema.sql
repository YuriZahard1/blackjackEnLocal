-- =============================================================================
--  Veintiuno · Blackjack — schema.sql
--  Modelo físico (DDL) en MySQL 8 a partir del modelo lógico en 3FN.
--
--  Entidades:  roles · usuarios · resultados · barajas · partidas
--  Relaciones: roles 1:N usuarios · usuarios 1:N partidas
--              resultados 1:N partidas · barajas 1:N partidas
-- =============================================================================

DROP DATABASE IF EXISTS Blackjack;
CREATE DATABASE Blackjack CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE Blackjack;

-- ─────────────────────────────────────────────────────────────────────────────
-- Catálogo de roles de usuario (usuario / administrador)
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE roles (
  id_rol  TINYINT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre  VARCHAR(20)      NOT NULL,
  PRIMARY KEY (id_rol),
  UNIQUE KEY uq_roles_nombre (nombre)
) ENGINE=InnoDB;

-- ─────────────────────────────────────────────────────────────────────────────
-- Usuarios registrados. La contraseña se guarda solo como hash (bcrypt).
-- Un rol no se puede borrar mientras tenga usuarios (RESTRICT).
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE usuarios (
  id_usuario        INT UNSIGNED     NOT NULL AUTO_INCREMENT,
  id_rol            TINYINT UNSIGNED NOT NULL DEFAULT 1,
  nombre            VARCHAR(20)      NOT NULL,
  email             VARCHAR(254)     NOT NULL,
  fecha_nacimiento  DATE             NOT NULL,
  password_hash     VARCHAR(255)     NOT NULL,
  creado_en         TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_usuario),
  UNIQUE KEY uq_usuarios_nombre (nombre),
  UNIQUE KEY uq_usuarios_email (email),
  KEY idx_usuarios_rol (id_rol),
  CONSTRAINT fk_usuarios_rol FOREIGN KEY (id_rol)
    REFERENCES roles (id_rol) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT chk_usuarios_nombre CHECK (CHAR_LENGTH(nombre) >= 3)
) ENGINE=InnoDB;

-- ─────────────────────────────────────────────────────────────────────────────
-- Catálogo de resultados posibles de una partida
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE resultados (
  id_resultado  TINYINT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre        VARCHAR(10)      NOT NULL,
  PRIMARY KEY (id_resultado),
  UNIQUE KEY uq_resultados_nombre (nombre)
) ENGINE=InnoDB;

-- ─────────────────────────────────────────────────────────────────────────────
-- Catálogo de configuraciones de mesa (número de barajas)
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE barajas (
  id_baraja  TINYINT UNSIGNED NOT NULL AUTO_INCREMENT,
  cantidad   TINYINT UNSIGNED NOT NULL,
  PRIMARY KEY (id_baraja),
  UNIQUE KEY uq_barajas_cantidad (cantidad),
  CONSTRAINT chk_barajas_cantidad CHECK (cantidad IN (1, 2, 4, 6, 8))
) ENGINE=InnoDB;

-- ─────────────────────────────────────────────────────────────────────────────
-- Partidas (entidad principal).
--  · Si se borra un usuario, se borran sus partidas (CASCADE): no quedan huérfanas.
--  · Un resultado o una baraja no se pueden borrar si alguna partida los usa (RESTRICT).
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE partidas (
  id_partida          INT UNSIGNED     NOT NULL AUTO_INCREMENT,
  id_usuario          INT UNSIGNED     NOT NULL,
  id_resultado        TINYINT UNSIGNED NOT NULL,
  id_baraja           TINYINT UNSIGNED NOT NULL,
  nombre              VARCHAR(40)      NOT NULL,
  fecha_partida       DATETIME         NOT NULL,
  puntuacion_jugador  TINYINT UNSIGNED NOT NULL,
  puntuacion_banca    TINYINT UNSIGNED NOT NULL,
  manos               TINYINT UNSIGNED NOT NULL,
  notas               VARCHAR(200)     NOT NULL DEFAULT '',
  origen              ENUM('manual', 'jugada', 'ejemplo') NOT NULL DEFAULT 'manual',
  PRIMARY KEY (id_partida),
  KEY idx_partidas_resultado (id_resultado),
  KEY idx_partidas_baraja (id_baraja),
  KEY idx_partidas_usuario_fecha (id_usuario, fecha_partida),
  CONSTRAINT fk_partidas_usuario FOREIGN KEY (id_usuario)
    REFERENCES usuarios (id_usuario) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_partidas_resultado FOREIGN KEY (id_resultado)
    REFERENCES resultados (id_resultado) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_partidas_baraja FOREIGN KEY (id_baraja)
    REFERENCES barajas (id_baraja) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT chk_partidas_nombre CHECK (CHAR_LENGTH(nombre) >= 3),
  CONSTRAINT chk_partidas_jugador CHECK (puntuacion_jugador <= 31),
  CONSTRAINT chk_partidas_banca CHECK (puntuacion_banca <= 31),
  CONSTRAINT chk_partidas_manos CHECK (manos BETWEEN 1 AND 20)
) ENGINE=InnoDB;
