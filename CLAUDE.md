# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Status
The project is currently in the design phase. The repository contains the Product Requirements Document (PRD) and no implementation code has been written yet. Refer to `PRD/certification-platform.md` for detailed requirements and specifications.

## Intended Technology Stack
- **Frontend**: React.js, Next.js, Tailwind CSS
- **Backend**: Node.js, Express.js / NestJS
- **Database**: MySQL
- **Infrastructure**: Docker, Docker Compose
- **Storage**: Internal File Server / NAS

## High-Level Architecture
The platform is designed as a microservices architecture to ensure scalability, modularity, and ease of deployment (especially for on-premise).

### Core Services to be Implemented
- **API Gateway**: Request routing, auth validation, rate limiting.
- **Auth Service**: Login/logout, JWT management, RBAC.
- **User & Participant Service**: Profile and membership management.
- **Program Service**: Training and certification scheme management.
- **Registration Service**: Registration and approval workflows.
- **Payment Service**: Invoicing, payment tracking, and gateway integration.
- **Assessment Service**: Scoring and competency workflows.
- **Certificate Service**: PDF generation and QR verification.
- **Document Service**: Secure file management and storage.
- **Notification Service**: WhatsApp and Email notifications.
- **Reporting Service**: Dashboards and analytics.

## Development Guidelines
- **Philosophy**: Build modular business services, not a giant monolith.
- **Principles**:
    - Independent and scalable services.
    - API-first communication.
    - Loosely coupled domains.
    - Data separation per service (schema-per-domain in MySQL).
