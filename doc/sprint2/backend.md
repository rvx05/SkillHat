# Backend Documentation

## Overview

The backend of SkillHat is responsible for handling API requests, authentication, business logic, and communication with the database.

It is built using **Node.js** and **Express.js**, and uses **Prisma ORM** to interact with a PostgreSQL database.

---

## Technologies Used

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- JSON Web Token (JWT)
- bcrypt.js
- node-cron

---

## Backend Folder Structure
'''
backend/
├── controllers/
│   ├── serviceRequestController.js
│   └── userController.js
│
├── routes/
│   ├── auth.js
│   ├── users.js
│   └── serviceRequestRoutes.js
│
├── middleware/
├── cron/
│   └── reminderJob.js
│
├── prisma/
│   └── schema.prisma
│
├── index.js
├── prisma.config.ts
├── package.json
├── package-lock.json
└── .gitignore
'''
---

## Folder Explanation

### controllers/

Contains business logic for handling requests.

- **serviceRequestController.js**
  Handles logic for:
  - Creating service requests
  - Managing job scheduling
  - Handling job-related operations

- **userController.js**
  Handles logic for:
  - User profile management
  - Worker verification
  - User-related operations

---

### routes/

Defines API endpoints and connects them to controllers.

- **auth.js**
  - User registration
  - User login

- **users.js**
  - Profile retrieval
  - Profile update
  - Worker verification

- **serviceRequestRoutes.js**
  - Create service requests
  - Handle job-related operations
  - Scheduling logic endpoints

---

### middleware/

Contains reusable middleware functions.

Example:
- JWT authentication middleware
- Request validation

---

### cron/

Contains scheduled background jobs.

- **reminderJob.js**
  - Uses node-cron
  - Sends automated reminders for scheduled jobs
  - Runs periodically in the background

---

### prisma/

Contains database schema and configuration.

- **schema.prisma**
  Defines:
  - User model
  - Roles (CUSTOMER, WORKER, ADMIN)
  - Verification status
  - Additional user fields (bio, phone, avatar, etc.)

---

## Main Server File

### index.js

Entry point of the backend server.

Responsibilities:
- Initialize Express app
- Apply middleware (CORS, JSON parsing)
- Register route handlers
- Start server on specified port

---

## API Structure

Base URL:

http://localhost:5000/api

---

### Authentication APIs

POST /api/auth/register  
Registers a new user

POST /api/auth/login  
Logs in user and returns JWT token

---

### User APIs

GET /api/users/profile  
Fetch logged-in user profile (Protected)

PUT /api/users/profile  
Update user profile

POST /api/users/verify  
Submit worker verification request

---

### Service Request APIs

POST /api/requests  
Create a service request

GET /api/requests  
Fetch service requests

POST /api/requests/accept  
Accept a job (Worker)

---

### Scheduling & Automation (Sprint 2)

- Scheduled job handling
- Job status updates
- Automated reminders using cron jobs

---

## Authentication

The backend uses JWT-based authentication.

### Flow:
1. User logs in
2. Server generates a JWT token
3. Token is stored on frontend
4. Token is sent in request headers

Example:

Authorization: Bearer <token>

Middleware verifies the token before granting access.

---

## Error Handling

Handles common errors:

- 400 → Bad request (invalid input)
- 401 → Unauthorized (no token)
- 403 → Forbidden (invalid token / role)
- 500 → Internal server error

---

## Background Jobs

Using **node-cron**:

- reminderJob.js runs automatically
- Sends reminders for scheduled jobs
- Improves user engagement and reliability

---

## Running the Backend

1. Navigate to backend folder

cd backend

2. Install dependencies

npm install

3. Start server

npm run dev

Server runs at:

http://localhost:5000

---

## Summary

The backend follows a modular architecture:

- Routes → Define API endpoints  
- Controllers → Handle business logic  
- Middleware → Handle authentication and validation  
- Prisma → Manages database interaction  
- Cron jobs → Handle automation  

This structure ensures scalability, maintainability, and clean separation of concerns.
