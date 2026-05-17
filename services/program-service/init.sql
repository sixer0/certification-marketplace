-- Program DB
CREATE DATABASE IF NOT EXISTS platform_program_db;
USE platform_program_db;

CREATE TABLE IF NOT EXISTS schemes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    version VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS programs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    scheme_id INT,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    duration_days INT,
    quota INT,
    status ENUM('draft', 'active', 'completed', 'cancelled') DEFAULT 'draft',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (scheme_id) REFERENCES schemes(id)
);

CREATE TABLE IF NOT EXISTS schedules (
    id INT AUTO_INCREMENT PRIMARY KEY,
    program_id INT NOT NULL,
    start_date DATE,
    end_date DATE,
    instructor_id INT,
    location VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (program_id) REFERENCES programs(id)
);

-- Seed some schemes
INSERT INTO schemes (name, description, version) VALUES
('Digital Marketing Professional', 'Certification for digital marketing experts', '1.0'),
('Cyber Security Specialist', 'Foundational cyber security certification', '2.1');

-- Seed some programs
INSERT INTO programs (scheme_id, title, description, duration_days, quota, status) VALUES
(1, 'Digital Marketing Boot Camp Q2', 'Intensive 30-day training', 30, 50, 'active'),
(2, 'Cyber Security Fundamentals', 'Foundational 15-day training', 15, 30, 'active');
