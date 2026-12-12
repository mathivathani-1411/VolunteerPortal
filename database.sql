-- ============================================================
-- Volunteer Activity & Participation Portal - Database Schema
-- Database: volunteer_portal
-- MySQL 8.x
-- ============================================================

CREATE DATABASE IF NOT EXISTS volunteer_portal
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE volunteer_portal;

-- ------------------------------------------------------------
-- Table: users
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id       BIGINT       NOT NULL AUTO_INCREMENT,
    name     VARCHAR(120) NOT NULL,
    email    VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL,
    role     VARCHAR(10)  NOT NULL DEFAULT 'USER',
    PRIMARY KEY (id),
    UNIQUE KEY uk_users_email (email),
    CONSTRAINT chk_users_role CHECK (role IN ('ADMIN', 'USER'))
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Table: activities
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS activities (
    id             BIGINT       NOT NULL AUTO_INCREMENT,
    title          VARCHAR(200) NOT NULL,
    description    TEXT         NOT NULL,
    category       VARCHAR(100) NOT NULL,
    location       VARCHAR(200) NOT NULL,
    activity_date  DATETIME     NOT NULL,
    max_volunteers INT          NOT NULL,
    created_at     DATETIME     NOT NULL,
    PRIMARY KEY (id)
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- Table: registrations
-- One registration row per (user, activity) pair.
-- status: PENDING | APPROVED | REJECTED | CANCELLED
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS registrations (
    id            BIGINT      NOT NULL AUTO_INCREMENT,
    user_id       BIGINT      NOT NULL,
    activity_id   BIGINT      NOT NULL,
    status        VARCHAR(10) NOT NULL DEFAULT 'PENDING',
    registered_at DATETIME    NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uk_reg_user_activity (user_id, activity_id),
    KEY idx_reg_user (user_id),
    KEY idx_reg_activity (activity_id),
    KEY idx_reg_status (status),
    CONSTRAINT fk_reg_user     FOREIGN KEY (user_id)
        REFERENCES users (id)     ON DELETE CASCADE,
    CONSTRAINT fk_reg_activity FOREIGN KEY (activity_id)
        REFERENCES activities (id) ON DELETE CASCADE,
    CONSTRAINT chk_reg_status CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED', 'CANCELLED'))
) ENGINE=InnoDB;

-- ============================================================
-- Sample data
-- ============================================================

-- Sample activities (the admin can also create these via the UI)
INSERT INTO activities (title, description, category, location, activity_date, max_volunteers, created_at)
VALUES
('Community Park Cleanup', 'Help clean up litter and tidy the walking trails in Riverside Park. Gloves and bags provided.', 'Environment', 'Riverside Park, Gate 2', DATE_ADD(NOW(), INTERVAL 7 DAY), 20, NOW()),
('After-School Tutoring', 'Tutor children aged 10-14 in math and reading. Training provided for new volunteers.', 'Education', 'Lincoln Community Center', DATE_ADD(NOW(), INTERVAL 10 DAY), 8, NOW()),
('Food Bank Sorting', 'Sort and pack donated food items for families in need. Weekend morning shift.', 'Community', 'Hope Food Bank, Warehouse B', DATE_ADD(NOW(), INTERVAL 5 DAY), 15, NOW()),
('Blood Donation Camp', 'Assist with registration and refreshments at the blood donation camp.', 'Health', 'City General Hospital', DATE_ADD(NOW(), INTERVAL 14 DAY), 10, NOW()),
('Beach Conservation Drive', 'Plant dune grass and remove plastic waste along the coastline.', 'Environment', 'Sunny Beach, North End', DATE_ADD(NOW(), INTERVAL 21 DAY), 25, NOW());

-- NOTE: User passwords are BCrypt-hashed by the application.
-- The first ADMIN account is created automatically on backend startup
-- using admin.email / admin.password from application.properties.
