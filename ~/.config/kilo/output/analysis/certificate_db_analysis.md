# Certificate Database Analysis Report

## Current State Analysis

After inspecting `init-all.sql` (D:\Portfolio\Certification-Marketplace\init-all.sql), I found that the `certificate_db` schema is **NOT currently defined** in the initialization script.

### Existing Databases in init-all.sql:
1. `platform_auth_db` - Authentication and authorization
2. `platform_participant_db` - Participant profiles and organization memberships
3. `platform_program_db` - Schemes, programs, and schedules
4. `platform_registration_db` - Registrations, documents, and waitlists
5. `platform_document_db` - Document storage and access logs
6. `platform_payment_db` - Invoices, payments, and refunds
7. `platform_assessment_db` - Assessments, scores, and decisions

The `certificate_db` is mentioned in the PRD documentation but missing from the actual database initialization script.

## PRD Requirements for certificate_db

Based on the PRD documentation (`certification-platform.md`), the `certificate_db` should support:

1. **Certificates** - Certificate generation, validation, numbering, and QR verification
2. **Verification Logs** (QRLog) - Tracking certificate verification attempts
3. **Tracking** - Expiration tracking and certificate lifecycle management

### Key Features from PRD:
- PDF certificate generation
- QR verification system
- Digital signature support
- Expiration tracking
- Certificate numbering
- Validation workflow

## Proposed SQL Schema for certificate_db

Here is the proposed SQL schema to be added to `init-all.sql`:

```sql
-- Certificate DB
CREATE DATABASE IF NOT EXISTS platform_certificate_db;
USE platform_certificate_db;

CREATE TABLE IF NOT EXISTS certificates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    certificate_number VARCHAR(100) NOT NULL UNIQUE,
    participant_id INT NOT NULL,
    program_id INT NOT NULL,
    assessment_id INT,
    issued_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expiry_date DATE NULL,
    status ENUM('active', 'expired', 'revoked', 'suspended') DEFAULT 'active',
    certificate_template VARCHAR(255),
    digital_signature TEXT,
    qr_code_data TEXT,
    issued_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (participant_id) REFERENCES platform_participant_db.participant_profiles(id),
    FOREIGN KEY (program_id) REFERENCES platform_program_db.programs(id),
    FOREIGN KEY (assessment_id) REFERENCES platform_assessment_db.assessments(id),
    FOREIGN KEY (issued_by) REFERENCES platform_auth_db.users(id)
);

CREATE TABLE IF NOT EXISTS certificate_verification_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    certificate_id INT NOT NULL,
    verified_by VARCHAR(255),
    verification_method ENUM('qr_scan', 'manual_lookup', 'api_call') DEFAULT 'qr_scan',
    verification_result ENUM('valid', 'invalid', 'expired', 'revoked') NOT NULL,
    ip_address VARCHAR(45),
    user_agent TEXT,
    verified_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (certificate_id) REFERENCES certificates(id)
);

CREATE TABLE IF NOT EXISTS certificate_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    participant_id INT NOT NULL,
    program_id INT NOT NULL,
    assessment_id INT,
    request_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('pending', 'approved', 'rejected', 'issued') DEFAULT 'pending',
    reviewed_by INT,
    reviewed_at TIMESTAMP NULL,
    certificate_id INT,
    FOREIGN KEY (participant_id) REFERENCES platform_participant_db.participant_profiles(id),
    FOREIGN KEY (program_id) REFERENCES platform_program_db.programs(id),
    FOREIGN KEY (assessment_id) REFERENCES platform_assessment_db.assessments(id),
    FOREIGN KEY (reviewed_by) REFERENCES platform_auth_db.users(id),
    FOREIGN KEY (certificate_id) REFERENCES certificates(id)
);

-- Indexes for performance
CREATE INDEX idx_certificates_participant ON certificates(participant_id);
CREATE INDEX idx_certificates_program ON certificates(program_id);
CREATE INDEX idx_certificates_status ON certificates(status);
CREATE INDEX idx_certificates_number ON certificates(certificate_number);
CREATE INDEX idx_verification_logs_certificate ON certificate_verification_logs(certificate_id);
CREATE INDEX idx_verification_logs_timestamp ON certificate_verification_logs(verified_at);
CREATE INDEX idx_requests_participant ON certificate_requests(participant_id);
CREATE INDEX idx_requests_status ON certificate_requests(status);
```

## Implementation Notes

1. **Foreign Key References**: The schema assumes other databases exist and uses cross-database references where appropriate (though MySQL doesn't support cross-database foreign keys directly, these are shown for documentation purposes).

2. **Certificate Numbering**: The `certificate_number` field should follow a specific format (e.g., CERT-{YEAR}-{PROGRAM}-{SEQUENTIAL}) which can be handled by application logic or triggers.

3. **QR Code Data**: Stores the data encoded in the QR code (typically a verification URL or token).

4. **Status Tracking**: Certificates can be active, expired, revoked, or suspended.

5. **Verification Logging**: Every verification attempt is logged for audit and security purposes.

6. **Request Workflow**: Certificate requests track the approval process before issuance.

## Recommendation

Add the above schema to `init-all.sql` after the assessment database section and before the document DB section to maintain logical flow.

The schema provides:
- Certificate issuance and tracking
- Verification logging for security and audit
- Request management workflow
- Proper relationships with participant, program, and assessment data
- Indexes for common query patterns