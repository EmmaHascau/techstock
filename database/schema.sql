SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS techstock
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE techstock;

DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE products (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  category_id INT UNSIGNED NULL,
  name VARCHAR(100) NOT NULL,
  in_stock BOOLEAN NOT NULL DEFAULT FALSE,
  `condition` ENUM('new', 'refurbished', 'service') NOT NULL DEFAULT 'new',
  price DECIMAL(10, 2) NOT NULL,
  quantity INT UNSIGNED NOT NULL DEFAULT 0,
  description VARCHAR(300) NOT NULL DEFAULT '',
  added_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_products_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_products_category
    FOREIGN KEY (category_id) REFERENCES categories (id) ON DELETE SET NULL,
  INDEX idx_products_user (user_id)
);

INSERT INTO categories (name) VALUES ('Accessories'), ('Phone Parts'), ('IT Peripherals');

INSERT INTO users (id, nume, email, parola_hash) VALUES
  (1, 'Ana Demo', 'ana@techstock.local', '$2b$10$iafmJUt5H9eoVId7xL5fWOKEPz4nh893OLsDQRg2GtWSGEfqfglcu'),
  (2, 'Bogdan Demo', 'bogdan@techstock.local', '$2b$10$iafmJUt5H9eoVId7xL5fWOKEPz4nh893OLsDQRg2GtWSGEfqfglcu');

INSERT INTO products (user_id, category_id, name, in_stock, `condition`, price, quantity, description, added_at) VALUES
  (1, 1, 'Fast Charge 25W Charger', TRUE, 'new', 89, 7, 'USB-C wall charger with 25W fast charging. Compatible with most recent Android phones and iPhones.', '2026-09-14 09:30:00'),
  (1, 2, 'Galaxy S21 OLED Display', FALSE, 'service', 649, 0, 'Replacement OLED screen assembly for Samsung Galaxy S21. Sold out, next delivery expected in two weeks.', '2026-09-21 11:05:00'),
  (1, 1, 'iPhone 15 Pro Silicone Case', TRUE, 'refurbished', 39, 1, 'Inspected and cleaned silicone case, returned unused. Minor packaging wear.', '2026-10-02 14:20:00'),
  (2, 2, 'iPhone 13 Original Battery', TRUE, 'new', 180, 10, 'Original replacement battery for iPhone 13, with adhesive strips included.', '2026-10-11 08:45:00'),
  (2, 3, 'Logitech USB Receiver', TRUE, 'refurbished', 45, 3, 'Unifying receiver for Logitech wireless mice and keyboards.', '2026-10-15 10:00:00'),
  (1, NULL, 'Xiaomi Tempered Glass Protector', TRUE, 'new', 25, 15, '9H tempered glass screen protector, easy-install frame included.', '2026-10-19 16:10:00');
