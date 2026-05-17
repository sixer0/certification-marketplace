CREATE DATABASE IF NOT EXISTS platform_auth_db;
USE platform_auth_db;

CREATE TABLE IF NOT EXISTS roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    description TEXT
);

CREATE TABLE IF NOT EXISTS permissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT
);

CREATE TABLE IF NOT EXISTS role_permissions (
    role_id INT,
    permission_id INT,
    PRIMARY KEY (role_id, permission_id),
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
    FOREIGN KEY (permission_id) REFERENCES permissions(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    role_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (role_id) REFERENCES roles(id)
);

-- Initial Roles
INSERT INTO roles (name, description) VALUES
('Super Admin', 'Full access to all system settings and data'),
('Admin', 'Operational management of programs and participants'),
('Finance', 'Management of payments, invoices and financial reporting'),
('Assessor', 'Conducting assessments and scoring participants'),
('Participant', 'Self-service access to registration and certificates');

-- Initial Super Admin User (password is 'password123' hashed with bcrypt)
-- Note: In a real scenario, use a seed script.
-- For this MVP setup, we can create the user via a bootstrap script or manual insert.
INSERT INTO users (email, password, name, role_id) VALUES
('admin@platform.com', '$2a$10$S9A7bK2vHhL.S3g1J1i3NuF3iL4P.8u6L5K.5yG4.H5yG4.H5yG4.', 'Super Admin', 1);
