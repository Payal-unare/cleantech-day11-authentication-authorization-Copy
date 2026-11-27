# CleanTech Day 11 - Authentication and Authorization

## Overview
A learning project demonstrating authentication and role-based authorization using Express.js and PostgreSQL.

## Technologies
- Node.js
- Express.js
- PostgreSQL
- bcryptjs
- jsonwebtoken
- dotenv
- Postman

## Features
- User registration
- Secure password hashing
- User login with JWT
- Protected API endpoint
- Role-based admin authorization
- PostgreSQL database integration

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/health | Database health check |
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login and receive JWT |
| GET | /api/protected | Access with valid token |
| GET | /api/admin | Admin-only access |

## Run Locally
1. Install dependencies: npm install
2. Configure environment variables in .env
3. Create the users table using sql/01_create_users_table.sql
4. Start the server: npm run dev

## Documentation
- docs/auth-flow.md
- docs/api-test-report.md
- docs/security-checklist.md

## Security
Never commit .env, passwords, or JWT tokens.
