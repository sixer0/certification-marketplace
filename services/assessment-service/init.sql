-- Assessment DB
CREATE DATABASE IF NOT EXISTS platform_assessment_db;
USE platform_assessment_db;

CREATE TABLE IF NOT EXISTS assessments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    program_id INT NOT NULL,
    user_id INT NOT NULL,
    status ENUM('scheduled', 'conducted', 'reviewing', 'completed') DEFAULT 'scheduled',
    scheduled_date DATE,
    conducted_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS assessment_scores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    assessment_id INT NOT NULL,
    competency_name VARCHAR(255) NOT NULL,
    score INT,
    is_competent BOOLEAN DEFAULT FALSE,
    assessor_id INT,
    notes TEXT,
    FOREIGN KEY (assessment_id) REFERENCES assessments(id)
);

CREATE TABLE IF NOT EXISTS assessment_decisions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    assessment_id INT NOT NULL,
    final_decision ENUM('competent', 'not_yet_competent') NOT NULL,
    decision_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    reviewer_id INT,
    FOREIGN KEY (assessment_id) REFERENCES assessments(id)
);
