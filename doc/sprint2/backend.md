## Overview

The backend of SkillHat is responsible for handling API requests, business logic, authentication, and communication with the database.

It is built using **Node.js** and **Express.js**, and uses **Prisma ORM** to interact with a PostgreSQL database.

---

## Technologies Used

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- JSON Web Token (JWT) for authentication
- bcrypt.js for password hashing
- node-cron for automated background tasks

---

## Backend Folder Structure

backend/
├── controllers/
├── routes/
├── middleware/
├── cron/
├── prisma/
│   └── schema.prisma
│
├── index.js
├── package.json
├── package-lock.json
├── prisma.config.ts
└── .gitignore

---

## Folder Explanation

### controllers/
Contains the business logic for handling requests.
Each controller processes incoming requests and interacts with the database.

---

### routes/
Defines API endpoints and connects them to controllers.
Example:
- Auth routes (login, register)
- User routes (profile, verification)
- Service request routes

---

### middleware/
Contains reusable middleware functions.

Example:
- Authentication middleware (JWT verification)
- Request validation

---

### cron/
Contains scheduled background jobs.

Example:
- Automated reminders using node-cron
- Scheduled job processing

---

### prisma/
Contains Prisma ORM configuration and database schema.

#### schema.prisma
Defines:
- User model
- Roles (Customer, Worker, Admin)
- Verification status
- Other database fields

---

## Main Server File

### index.js

This is the entry point of the backend server.

Responsibilities:
- Initialize Express app
- Configure middleware (CORS, JSON parsing)
- Register API routes
- Start server on defined port

---

## API Structure

Base URL:

http://localhost:5000/api

### Authentication Routes

POST /auth/register  
Registers a new user

POST /auth/login  
Logs in a user and returns a JWT token

---

### User Routes

GET /users/profile  
Fetch user profile (protected)

PUT /users/profile  
Update user profile

POST /users/verify  
Submit worker verification documents

---

### Service Request Routes (Sprint 2)

POST /requests  
Create a new service request

GET /requests  
Fetch available requests

POST /requests/accept  
Worker accepts a job

---

### Job & Scheduling (Sprint 2)

- Job status updates
- Scheduled jobs
- Automated reminders (node-cron)

---

## Authentication

The backend uses JWT-based authentication.

Flow:
1. User logs in
2. Server generates JWT token
3. Token is stored on frontend
4. Token is sent in Authorization header:

Authorization: Bearer <token>

Middleware verifies token before allowing access to protected routes.

---

## Error Handling

The backend handles errors such as:

- Invalid input (400)
- Unauthorized access (401)
- Forbidden actions (403)
- Server errors (500)

---

## Background Jobs

Using node-cron:

- Sends automated reminders for scheduled jobs
- Runs at defined intervals
- Helps improve user experience

---

## Running the Backend

1. Navigate to backend folder

cd backend

2. Install dependencies

npm install

3. Run server

npm run dev

Server runs at:

http://localhost:5000

---

## Summary

The backend is designed using a modular structure:

- Routes handle endpoints
- Controllers handle logic
- Middleware handles security
- Prisma handles database operations
- Cron jobs handle automation

This structure ensures scalability, maintainability, and clean code organization.
