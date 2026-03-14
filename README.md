# MediCare Hospital Management System

Full-stack Hospital Management System built with Angular 17, Node.js/Express, and MySQL.

## Tech Stack
- **Frontend**: Angular 17 (standalone components, lazy loading)
- **Backend**: Node.js + Express REST API
- **Database**: MySQL
- **Auth**: JWT with role-based access control

## Roles
| Role | Default Login |
|------|--------------|
| Admin | admin@hospital.com / Admin@123 |
| Doctor | Created by admin |
| Patient | Self-register at /register |

## Quick Start

### 1. Database Setup
```bash
# Create tables
mysql -u root -p < backend/config/schema.sql
```

### 2. Backend — install, configure, seed
```bash
cd backend
npm install
cp .env.example .env
# Edit .env — set DB_HOST, DB_USER, DB_PASSWORD, JWT_SECRET

npm run seed    # populates all demo data + hashed passwords
npm run dev     # starts API on port 3000
```

### 3. Frontend
```bash
cd frontend
npm install
ng serve        # runs on http://localhost:4200
```

## Demo Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@hospital.com | Admin@123 |
| Doctor | james.wilson@hospital.com | Doctor@123 |
| Doctor | sarah.mitchell@hospital.com | Doctor@123 |
| Doctor | emily.parker@hospital.com | Doctor@123 |
| Patient | john.smith@email.com | Patient@123 |
| Patient | mary.johnson@email.com | Patient@123 |
| Patient | emma.davis@email.com | Patient@123 |

> All credentials are also shown as clickable quick-fill buttons on the login page.

## API Endpoints

### Auth
- `POST /api/auth/register` — Patient registration
- `POST /api/auth/login` — Login (all roles)
- `GET /api/auth/profile` — Get current user profile

### Doctors
- `GET /api/doctors` — List all doctors (public, filterable)
- `POST /api/doctors` — Add doctor (admin)
- `PUT /api/doctors/:id` — Update doctor (admin)
- `DELETE /api/doctors/:id` — Deactivate doctor (admin)

### Appointments
- `POST /api/appointments` — Book appointment (patient)
- `GET /api/appointments/my` — Patient's appointments
- `GET /api/appointments/doctor` — Doctor's appointments
- `GET /api/appointments/all` — All appointments (admin)
- `PUT /api/appointments/:id/status` — Update status (doctor/admin)
- `PUT /api/appointments/:id/cancel` — Cancel appointment

### Prescriptions
- `POST /api/prescriptions` — Create prescription (doctor)
- `GET /api/prescriptions/my` — Patient's prescriptions

### Reports
- `POST /api/reports` — Upload report (doctor/admin)
- `GET /api/reports/my` — Patient's reports
- `GET /api/reports/:id/download` — Download report

### Departments & Services
- `GET /api/departments` — List departments (public)
- `GET /api/services` — List services (public)
- CRUD endpoints for admin

## Features
- JWT authentication with role-based access (Admin/Doctor/Patient)
- Online appointment booking with email confirmation
- Doctor search by department/specialization
- Prescription management
- Medical report upload/download
- Patient feedback system
- Emergency ambulance request button
- Responsive UI for all screen sizes
