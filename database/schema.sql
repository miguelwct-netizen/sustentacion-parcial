-- ============================================================
-- Base de datos: parcial_api (MySQL / XAMPP)
-- Importar desde phpMyAdmin o con:
--   mysql -u root -e "SOURCE C:/xampp/htdocs/parcial/database/schema.sql"
-- Es idempotente: se puede ejecutar varias veces sin duplicar datos.
-- ============================================================

CREATE DATABASE IF NOT EXISTS parcial_api
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE parcial_api;

-- Catálogo de estados de usuario
CREATE TABLE IF NOT EXISTS status (
  id   INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
);

-- Catálogo de roles
CREATE TABLE IF NOT EXISTS roles (
  id   INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
);

-- Usuarios (password guardado como hash bcrypt)
CREATE TABLE IF NOT EXISTS users (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(150) NOT NULL UNIQUE,
  password   VARCHAR(255) NOT NULL,
  role_id    INT NOT NULL,
  status_id  INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_users_role   FOREIGN KEY (role_id)   REFERENCES roles(id),
  CONSTRAINT fk_users_status FOREIGN KEY (status_id) REFERENCES status(id)
);

-- Datos base (no duplica si ya existen)
INSERT IGNORE INTO status (name) VALUES ('activo'), ('inactivo');
INSERT IGNORE INTO roles  (name) VALUES ('admin'),  ('user');

-- El usuario de prueba se crea con: npm run seed
-- Usuario: admin@parcial.com / admin123
