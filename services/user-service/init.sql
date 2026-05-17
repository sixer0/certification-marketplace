CREATE DATABASE IF NOT EXISTS platform_participant_db;
USE platform_participant_db;

CREATE TABLE IF NOT EXISTS organizations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS participant_profiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    nik VARCHAR(20) UNIQUE,
    birth_date DATE,
    gender ENUM('M', 'F'),
    phone VARCHAR(20),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS org_memberships (
    user_id INT NOT NULL,
    org_id INT NOT NULL,
    role VARCHAR(50),
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, org_id),
    FOREIGN KEY (org_id) REFERENCES organizations(id)
);

-- Seed some organizations
INSERT INTO organizations (name, address) VALUES
('LPK Maju Jaya', 'Jakarta, Indonesia'),
('LSP Sertifikasi Profesional', 'Bandung, Indonesia');
