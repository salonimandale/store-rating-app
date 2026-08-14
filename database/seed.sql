-- ============================================================
-- Store Rating App - seed.sql
-- MySQL 8+
--
-- Demo login credentials:
-- Admin:       admin@gmail.com / Admin@123
-- Store Owner: owner@gmail.com / Owner@123
-- User:        user@gmail.com  / Password@123
--
-- Passwords are stored as bcrypt hashes.
-- ============================================================

CREATE DATABASE IF NOT EXISTS store_rating_db;
USE store_rating_db;

-- ============================================================
-- USERS TABLE
-- ============================================================

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    address VARCHAR(255),
    role ENUM('admin', 'user', 'store_owner') NOT NULL DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- STORES TABLE
-- ============================================================

CREATE TABLE IF NOT EXISTS stores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    address VARCHAR(255),
    owner_id INT,
    FOREIGN KEY (owner_id)
        REFERENCES users(id)
        ON DELETE SET NULL
);

-- ============================================================
-- RATINGS TABLE
-- ============================================================

CREATE TABLE IF NOT EXISTS ratings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    store_id INT NOT NULL,
    rating INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    UNIQUE KEY unique_user_store_rating (user_id, store_id),

    FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    FOREIGN KEY (store_id)
        REFERENCES stores(id)
        ON DELETE CASCADE,

    CONSTRAINT rating_range CHECK (rating BETWEEN 1 AND 5)
);

-- ============================================================
-- SEED USERS
-- ============================================================

INSERT INTO users (name, email, password, address, role)
SELECT *
FROM (
    SELECT
        'System Administrator' AS name,
        'admin@gmail.com' AS email,
        '$2y$10$c9Rbj0YeDviQNjLZWd3GEeh9v1ISehRuvd218Hwmli8LSGnXpGaT6' AS password,
        'College Campus' AS address,
        'admin' AS role

    UNION ALL

    SELECT
        'Rahul Store Owner Account',
        'owner@gmail.com',
        '$2y$10$zRwiQb1Cm3vg/JFiDIPM2.8zwU.bgk1DA2eygKXUAaoHhVmXRjDUy',
        'Miraj, Maharashtra',
        'store_owner'

    UNION ALL

    SELECT
        'Test Normal User Account',
        'user@gmail.com',
        '$2y$10$aykLuxHBJZpzgwlpY78QS.UsCia30TZb1ScI1z9rz5zVeJa4aupPW',
        'Miraj, Maharashtra',
        'user'
) AS seed_users
WHERE NOT EXISTS (
    SELECT 1
    FROM users
    WHERE users.email = seed_users.email
);

-- ============================================================
-- SEED STORE
-- ============================================================

INSERT INTO stores (name, email, address, owner_id)
SELECT
    'Rahul Store',
    'owner@gmail.com',
    'Miraj, Maharashtra',
    u.id
FROM users u
WHERE u.email = 'owner@gmail.com'
  AND NOT EXISTS (
      SELECT 1
      FROM stores s
      WHERE s.email = 'owner@gmail.com'
  );

-- ============================================================
-- SAMPLE RATINGS
-- ============================================================

INSERT INTO ratings (user_id, store_id, rating)
SELECT
    u.id,
    s.id,
    5
FROM users u
JOIN stores s
    ON s.email = 'owner@gmail.com'
WHERE u.email = 'user@gmail.com'
  AND NOT EXISTS (
      SELECT 1
      FROM ratings r
      WHERE r.user_id = u.id
        AND r.store_id = s.id
  );

-- ============================================================
-- VERIFY DATA
-- ============================================================

SELECT id, name, email, address, role, created_at
FROM users;

SELECT id, name, email, address, owner_id
FROM stores;

SELECT id, user_id, store_id, rating, created_at
FROM ratings;
