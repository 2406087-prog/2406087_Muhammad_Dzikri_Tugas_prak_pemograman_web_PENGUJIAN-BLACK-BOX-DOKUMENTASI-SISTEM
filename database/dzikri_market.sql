-- Skema database Dzikri Market untuk MySQL (Laragon 8.4)
-- Cara impor: HeidiSQL / phpMyAdmin / Laragon Terminal
--   mysql -u root < database/dzikri_market.sql
--
-- Akun demo yang disertakan:
--   username: m.dzikri
--   password: dzikri23  (tersimpan sebagai hash bcrypt)

CREATE DATABASE IF NOT EXISTS `db_dzikri_market`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `db_dzikri_market`;

CREATE TABLE IF NOT EXISTS `User` (
  `id`        INT NOT NULL AUTO_INCREMENT,
  `name`      VARCHAR(191) NOT NULL,
  `username`  VARCHAR(191) NOT NULL,
  `password`  VARCHAR(191) NOT NULL,
  `role`      VARCHAR(191) NOT NULL DEFAULT 'Pembeli',
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  UNIQUE INDEX `User_username_key` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `User` (`name`, `username`, `password`, `role`)
VALUES (
  'M. Dzikri',
  'm.dzikri',
  '$2b$10$L5Ze/l3cD8N4nx0fd1.smupuimERy.NRlwlofPp5K2dZypgCN6CGG',
  'Admin'
)
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);
