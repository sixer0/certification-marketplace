# Product Requirements Document (PRD)
# Education & Certification Management Platform
## Microservices Architecture Edition

Version: 1.1  
Status: Draft MVP  
Date: May 2026

---

# 1. Executive Summary

Education & Certification Management Platform adalah platform terintegrasi untuk membantu lembaga pendidikan, pelatihan, dan sertifikasi di Indonesia dalam mengelola seluruh lifecycle program pendidikan dan sertifikasi secara digital.

Platform mencakup:
- manajemen peserta
- administrasi program
- pembayaran
- workflow sertifikasi
- asesmen
- penerbitan sertifikat
- pelaporan
- dokumentasi

Sistem dibangun menggunakan pendekatan microservices architecture agar:
- scalable
- modular
- mudah diintegrasikan
- mudah dikembangkan
- cocok untuk deployment internal/on-premise

---

# 2. Product Vision

Menyediakan platform all-in-one yang membantu lembaga pendidikan dan sertifikasi di Indonesia untuk:
- mendigitalisasi workflow operasional
- mengurangi administrasi manual
- mempercepat proses sertifikasi
- mempermudah pengelolaan pembayaran
- meningkatkan transparansi proses peserta
- mempermudah audit dan pelaporan

---

# 3. Product Positioning

## Product Category
Education & Certification Workflow Platform

---

## Product Type
Enterprise Operational Management System

---

## Target Users
- LPK (Lembaga Pelatihan Kerja)
- LSP (Lembaga Sertifikasi Profesi)
- Training Center
- Akademi Internal Perusahaan
- Yayasan Pendidikan
- Bootcamp
- Lembaga Kursus

---

# 4. Background & Problem Statement

## 4.1 Existing Industry Problems

Banyak lembaga pendidikan dan sertifikasi di Indonesia masih menggunakan:
- spreadsheet
- WhatsApp
- Google Form
- dokumen fisik
- aplikasi terpisah

untuk mengelola:
- registrasi peserta
- pembayaran
- asesmen
- sertifikasi
- dokumentasi

---

## 4.2 Operational Impacts

| Problem | Impact |
|---|---|
| Data tersebar | Sulit monitoring |
| Administrasi manual | Human error tinggi |
| Workflow tidak terstruktur | Proses lambat |
| Pembayaran tidak terintegrasi | Rekonsiliasi sulit |
| Dokumentasi manual | Sulit audit |
| Sertifikat manual | Risiko pemalsuan |

---

# 5. Product Goals

## 5.1 Primary Goals

### Digitalisasi Workflow Sertifikasi
Mengubah proses manual menjadi workflow digital terstruktur.

---

### Centralized Operational Management
Menyimpan seluruh data operasional dalam satu platform.

---

### Financial Management Integration
Mengintegrasikan:
- invoice
- pembayaran
- cicilan
- refund
- laporan keuangan

---

### Compliance & Audit Readiness
Menyediakan:
- audit trail
- dokumentasi rapi
- tracking sertifikat
- histori peserta

---

## 5.2 Success Metrics

| KPI | Target |
|---|---|
| Pengurangan administrasi manual | >70% |
| Waktu verifikasi peserta | <1 hari |
| Waktu penerbitan sertifikat | turun 80% |
| Human error reduction | >60% |
| Pembayaran otomatis terverifikasi | >90% |
| User adoption | >80% staff aktif |

---

# 6. User Personas

## 6.1 Admin Lembaga

### Responsibilities
- manage program
- verifikasi peserta
- monitoring workflow
- administrasi

---

## 6.2 Finance Staff

### Responsibilities
- invoice
- pembayaran
- refund
- laporan keuangan

---

## 6.3 Asesor / Pengajar

### Responsibilities
- asesmen peserta
- scoring
- approval hasil
- review kompetensi

---

## 6.4 Peserta

### Responsibilities
- registrasi
- upload dokumen
- pembayaran
- mengikuti pelatihan

---

## 6.5 Super Admin

### Responsibilities
- manage organisasi
- manage access
- monitoring sistem

---

# 7. Business Workflow

## 7.1 General Certification Workflow

```text
Pendaftaran Peserta
→ Verifikasi Administrasi
→ Pembayaran
→ Penjadwalan
→ Pelatihan
→ Asesmen
→ Review Asesor
→ Keputusan Kompetensi
→ Penerbitan Sertifikat
→ Arsip & Pelaporan
```

---

## 7.2 Registration Workflow

```text
Draft
→ Submitted
→ Verified
→ Payment Pending
→ Payment Complete
→ Approved
→ Active Participant
```

---

## 7.3 Assessment Workflow

```text
Assessment Scheduled
→ Assessment Conducted
→ Assessor Review
→ Competent / Not Yet Competent
→ Certification Approval
→ Certificate Issued
```

---

# 8. High-Level Architecture

## 8.1 Microservices Architecture

```mermaid
graph TD

    FE[Frontend Web App]

    API[API Gateway]

    AUTH[Auth Service]
    USER[User Service]
    PROGRAM[Program Service]
    REG[Registration Service]
    PAYMENT[Payment Service]
    ASSESS[Assessment Service]
    CERT[Certificate Service]
    DOC[Document Service]
    NOTIF[Notification Service]
    REPORT[Reporting Service]

    MYSQL[(MySQL Cluster)]

    STORAGE[(Internal File Storage)]

    WA[WhatsApp Gateway]
    SMTP[SMTP Server]
    PG[Payment Gateway]

    FE --> API

    API --> AUTH
    API --> USER
    API --> PROGRAM
    API --> REG
    API --> PAYMENT
    API --> ASSESS
    API --> CERT
    API --> DOC
    API --> NOTIF
    API --> REPORT

    AUTH --> MYSQL
    USER --> MYSQL
    PROGRAM --> MYSQL
    REG --> MYSQL
    PAYMENT --> MYSQL
    ASSESS --> MYSQL
    CERT --> MYSQL
    REPORT --> MYSQL

    DOC --> STORAGE

    PAYMENT --> PG
    NOTIF --> WA
    NOTIF --> SMTP
```

---

# 9. Architecture Principles

| Principle | Description |
|---|---|
| Modular Services | Service terpisah berdasarkan domain |
| Independent Scaling | Scale per service |
| API First | Semua komunikasi via API |
| Fault Isolation | Error tidak menjatuhkan seluruh sistem |
| On-Prem Friendly | Mendukung internal server deployment |
| Low Coupling | Minim dependency antar service |

---

# 10. Core Services

# 10.1 API Gateway Service

## Responsibilities
- request routing
- authentication validation
- rate limiting
- API aggregation
- request logging

---

# 10.2 Authentication Service

## Responsibilities
- login/logout
- JWT management
- RBAC
- session management

---

## Main Features
- access token
- refresh token
- role validation
- session expiration

---

# 10.3 User & Participant Service

## Responsibilities
- participant management
- instructor management
- assessor management
- profile management

---

## Features
- participant biodata
- document ownership
- participant history
- organization membership

---

# 10.4 Program Service

## Responsibilities
- training management
- certification scheme
- scheduling
- quota management

---

## Features
- create/edit program
- assign instructor
- participant quota
- class scheduling

---

# 10.5 Registration Service

## Responsibilities
- registration workflow
- approval workflow
- eligibility validation

---

## Features
- online registration
- document validation
- waiting list
- status tracking

---

# 10.6 Payment Service

## Responsibilities
- invoice generation
- payment tracking
- payment reconciliation
- refund handling

---

## Features
- payment gateway integration
- installment support
- payment webhook
- finance reporting

---

## Supported Payment Types
- Bank Transfer
- Virtual Account
- QRIS
- E-wallet
- Manual Transfer

---

# 10.7 Assessment Service

## Responsibilities
- assessment scheduling
- assessor scoring
- competency workflow

---

## Features
- digital assessment form
- competency checklist
- remediation workflow
- assessor review

---

# 10.8 Certificate Service

## Responsibilities
- certificate generation
- validation
- numbering
- QR verification

---

## Features
- PDF certificate
- QR verification
- digital signature support
- expiration tracking

---

# 10.9 Document Service

## Responsibilities
- document upload
- file management
- secure file access

---

## Supported Files
- PDF
- DOCX
- JPG
- PNG

---

## Internal Storage Structure

```text
/storage
    /participants
    /certificates
    /assessments
    /payments
    /programs
```

---

# 10.10 Notification Service

## Responsibilities
- WhatsApp notification
- email notification
- reminders
- broadcast messages

---

## Notification Events
- registration approved
- payment reminder
- assessment schedule
- certificate issued

---

# 10.11 Reporting Service

## Responsibilities
- dashboard
- analytics
- export reporting
- operational reporting

---

## Features
- PDF export
- Excel export
- KPI dashboard
- financial reporting

---

# 11. Functional Requirements

# 11.1 Authentication & Authorization

## Features
- login/logout
- RBAC
- multi-role access
- organization-based access

---

## Roles

| Role | Access |
|---|---|
| Super Admin | Full Access |
| Admin | Operational Management |
| Finance | Payment & Finance |
| Assessor | Assessment |
| Participant | Self Service |

---

# 11.2 Multi-Organization Support

System harus mendukung:
- multiple organizations
- isolated data
- separate branding
- separate operational data

---

# 11.3 Notification System

## Supported Channels
- Email
- WhatsApp

---

## Notification Types
- payment reminders
- registration updates
- schedule reminders
- certificate notifications

---

# 12. Non-Functional Requirements

## 12.1 Performance

| Requirement | Target |
|---|---|
| Dashboard load | <2 sec |
| Concurrent users | 1000+ |
| Certificate generation | <10 sec |
| Payment verification | realtime |

---

## 12.2 Scalability

System harus support:
- horizontal scaling
- independent service deployment
- isolated scaling per service

---

## 12.3 Security

### Authentication
- JWT
- refresh token
- RBAC

---

### API Security
- rate limiting
- gateway validation
- audit logs

---

### File Security
- signed access
- private storage
- access validation

---

## 12.4 Reliability

| Requirement | Target |
|---|---|
| System uptime | 99.5% |
| Backup frequency | Daily |
| Failed request recovery | Automatic retry |

---

# 13. Database Architecture

## 13.1 Primary Database

### Database Engine
MySQL

---

## 13.2 Database Strategy

### Shared MySQL Cluster
Setiap service memiliki schema/tables sendiri.

---

## Example Database Domains

```text
auth_db
participant_db
program_db
payment_db
assessment_db
certificate_db
```

---

## 13.3 Database Principles

| Principle | Description |
|---|---|
| Domain Separation | Data dipisah per service |
| Shared Infrastructure | Shared MySQL cluster |
| Independent Schema | Schema per domain |
| Easier Backup | Centralized backup |

---

# 14. Internal Storage Architecture

## Storage Type
- Internal Server Storage
- NAS
- Mounted Volume

---

## Storage Goals
- data tetap internal
- compliance friendly
- low operational cost
- faster local access

---

## File Access Flow

```mermaid
sequenceDiagram

    User->>API Gateway: Request File
    API Gateway->>Document Service: Validate Access
    Document Service->>Storage: Retrieve File
    Storage-->>Document Service: File Stream
    Document Service-->>User: Signed Download
```

---

# 15. Technology Stack

# Frontend
- React.js
- Next.js
- Tailwind CSS

---

# Backend
- Node.js
- Express.js / NestJS

---

# Database
- MySQL

---

# Storage
- Internal File Server
- NAS

---

# Infrastructure
- Docker
- Docker Compose

---

# Future Infrastructure
- Kubernetes
- Redis
- RabbitMQ

---

# 16. Deployment Architecture

## Environment
- Ubuntu Server
- Internal Network
- SSL HTTPS

---

## Infrastructure Components

| Component | Deployment |
|---|---|
| Frontend | Docker |
| API Gateway | Docker |
| Services | Docker |
| MySQL | Internal VM |
| Storage | Mounted NAS |

---

# 17. External Integrations

## Payment Gateway
- Midtrans
- Xendit

---

## Communication
- WhatsApp Gateway
- SMTP Email

---

## Future Integrations
- LMS
- Zoom
- HRIS
- ERP

---

# 18. MVP Scope

## Included
✅ Participant management  
✅ Program management  
✅ Registration workflow  
✅ Payment management  
✅ Assessment workflow  
✅ Certificate generation  
✅ Reporting dashboard  
✅ Multi-role access  
✅ MySQL architecture  
✅ Internal storage system  
✅ Microservices architecture  

---

## Excluded
❌ Mobile apps  
❌ AI analytics  
❌ Kubernetes orchestration  
❌ LMS full learning engine  
❌ Video conference platform  

---

# 19. Future Roadmap

## Phase 2
- LMS integration
- Online examination
- QR certificate portal
- WhatsApp automation
- Digital signature integration

---

## Phase 3
- AI recommendation
- Competency analytics
- Multi-branch support
- Franchise management
- Native mobile apps

---

# 20. Technical Philosophy

## Golden Rule

> “Build modular business services, not a giant monolith.”

Setiap service harus:
- independent
- scalable
- maintainable
- domain-focused
- loosely coupled

agar platform mudah berkembang dalam jangka panjang.