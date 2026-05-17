-- Auth DB
DROP DATABASE IF EXISTS platform_auth_db;
CREATE DATABASE platform_auth_db;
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

INSERT INTO roles (name, description) VALUES
('Super Admin', 'Full access to all system settings and data'),
('Admin', 'Operational management of programs and participants'),
('Finance', 'Management of payments, invoices and financial reporting'),
('Assessor', 'Conducting assessments and scoring participants'),
('Participant', 'Self-service access to registration and certificates');

INSERT INTO users (email, password, name, role_id) VALUES
('admin@platform.com', '$2a$10$S9A7bK2vHhL.S3g1J1i3NuF도3iL4P.8u6L5K.5yG4.H5yG4.H5yG4.', 'Super Admin', 1);

-- Participant DB
DROP DATABASE IF EXISTS platform_participant_db;
CREATE DATABASE platform_participant_db;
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

INSERT INTO organizations (name, address) VALUES
('LPK Maju Jaya', 'Jakarta, Indonesia'),
('LSP Sertifikasi Profesional', 'Bandung, Indonesia');

-- Program DB
DROP DATABASE IF EXISTS platform_program_db;
CREATE DATABASE platform_program_db;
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

-- Registration DB
DROP DATABASE IF EXISTS platform_registration_db;
CREATE DATABASE platform_registration_db;
USE platform_registration_db;

CREATE TABLE IF NOT EXISTS registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    program_id INT NOT NULL,
    status ENUM('draft', 'submitted', 'verified', 'payment_pending', 'payment_complete', 'approved', 'active') DEFAULT 'draft',
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS registration_documents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    registration_id INT NOT NULL,
    document_type VARCHAR(100),
    file_path VARCHAR(512) NOT NULL,
    status ENUM('pending', 'verified', 'rejected') DEFAULT 'pending',
    verified_at TIMESTAMP NULL,
    FOREIGN KEY (registration_id) REFERENCES registrations(id)
);

CREATE TABLE IF NOT EXISTS waitlists (
    id INT AUTO_INCREMENT PRIMARY KEY,
    registration_id INT NOT NULL,
    position INT,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (registration_id) REFERENCES registrations(id)
);

-- Document DB
DROP DATABASE IF EXISTS platform_document_db;
CREATE DATABASE platform_document_db;
USE platform_document_db;

CREATE TABLE IF NOT EXISTS documents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    file_name VARCHAR(255) NOT NULL,
    file_path VARCHAR(512) NOT NULL,
    mime_type VARCHAR(100),
    size_bytes BIGINT,
    owner_id INT,
    category ENUM('participant', 'certificate', 'assessment', 'payment', 'program'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS document_access_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    document_id INT NOT NULL,
    user_id INT NOT NULL,
    accessed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (document_id) REFERENCES documents(id)
);

-- Payment DB
DROP DATABASE IF EXISTS platform_payment_db;
CREATE DATABASE platform_payment_db;
USE platform_payment_db;

CREATE TABLE IF NOT EXISTS invoices (
    id INT AUTO_INCREMENT PRIMARY KEY,
    registration_id INT NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'IDR',
    status ENUM('unpaid', 'paid', 'partial', 'refunded') DEFAULT 'unpaid',
    due_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    invoice_id INT NOT NULL,
    payment_method VARCHAR(50),
    transaction_id VARCHAR(255) UNIQUE,
    amount_paid DECIMAL(15, 2) NOT NULL,
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('pending', 'success', 'failed') DEFAULT 'pending',
    FOREIGN KEY (invoice_id) REFERENCES invoices(id)
);

CREATE TABLE IF NOT EXISTS refunds (
    id INT AUTO_INCREMENT PRIMARY KEY,
    payment_id INT NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,
    reason TEXT,
    status ENUM('pending', 'approved', 'processed', 'rejected') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (payment_id) REFERENCES payments(id)
);

-- Assessment DB
DROP DATABASE IF EXISTS platform_assessment_db;
CREATE DATABASE platform_assessment_db;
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

-- Certificate DB
DROP DATABASE IF EXISTS platform_certificate_db;
CREATE DATABASE platform_certificate_db;
USE platform_certificate_db;

CREATE TABLE IF NOT EXISTS certificates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    certificate_number VARCHAR(100) NOT NULL UNIQUE,
    user_id INT NOT NULL,
    program_id INT NOT NULL,
    issue_date DATE NOT NULL,
    expiry_date DATE,
    file_path VARCHAR(512) NOT NULL,
    status ENUM('draft', 'issued', 'revoked') DEFAULT 'issued',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS verification_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    certificate_id INT NOT NULL,
    verifier_ip VARCHAR(45),
    verified_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (certificate_id) REFERENCES certificates(id)
);

CREATE TABLE IF NOT EXISTS signatures (
    id INT AUTO_INCREMENT PRIMARY KEY,
    certificate_id INT NOT NULL,
    signer_id INT NOT NULL,
    signature_hash TEXT NOT NULL,
    signed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (certificate_id) REFERENCES certificates(id)
);

-- Notification DB
DROP DATABASE IF EXISTS platform_notification_db;
CREATE DATABASE platform_notification_db;
USE platform_notification_db;

CREATE TABLE IF NOT EXISTS notification_templates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    channel ENUM('email', 'whatsapp') NOT NULL,
    template_name VARCHAR(100) NOT NULL UNIQUE,
    subject VARCHAR(255),
    body TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    template_id INT,
    status ENUM('pending', 'sent', 'failed') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (template_id) REFERENCES notification_templates(id)
);

CREATE TABLE IF NOT EXISTS notification_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    notification_id INT NOT NULL,
    channel ENUM('email', 'whatsapp') NOT NULL,
    provider_response TEXT,
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (notification_id) REFERENCES notifications(id)
);

INSERT INTO notification_templates (channel, template_name, subject, body) VALUES
('email', 'REG_APPROVED', 'Registration Approved!', 'Hello {{name}}, your registration for {{program}} has been approved.'),
('whatsapp', 'REG_APPROVED', NULL, 'Halo {{name}}, pendaftaran Anda untuk {{program}} telah disetujui!'),
('email', 'PAYMENT_REMINDER', 'Payment Reminder', 'Hello {{name}}, your payment for {{program}} is due soon.'),
('whatsapp', 'PAYMENT_REMINDER', NULL, 'Halo {{name}}, jangan lupa lakukan pembayaran untuk {{program}} ya!'),
('email', 'CERT_ISSUED', 'Your Certificate is Ready!', 'Hello {{name}}, your certificate for {{program}} is now available.'),
('whatsapp', 'CERT_ISSUED', NULL, 'Selamat {{name}}! Sertifikat {{program}} Anda sudah terbit. Cek di portal!');

-- Reporting DB
DROP DATABASE IF EXISTS platform_reporting_db;
CREATE DATABASE platform_reporting_db;
USE platform_reporting_db;

CREATE TABLE IF NOT EXISTS report_configs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    report_name VARCHAR(100) NOT NULL,
    config_json JSON,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS cached_reports (
    id INT AUTO_INCREMENT PRIMARY KEY,
    report_type VARCHAR(50) NOT NULL,
    data JSON NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NULL
);