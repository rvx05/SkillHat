# Backend Documentation

## Overview

The backend of SkillHat handles all application logic, API requests, authentication, and database communication.

It is built using:

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL

In Sprint 2, new features like service requests and automated reminders were added.

---

## Technologies Used

- Node.js – Runtime environment
- Express.js – Backend framework
- Prisma ORM – Database ORM
- PostgreSQL – Database
- node-cron – For scheduled background jobs (reminders)

---

## Backend Folder Structure
```
backend/
├── controllers/
│   ├── userController.js
│   └── serviceRequestController.js
│
├── routes/
│   ├── auth.js
│   ├── users.js
│   └── serviceRequestRoutes.js
│
├── middleware/
│   └── authMiddleware.js
│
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
```
---

## Folder Explanation

### controllers/
Contains the logic for handling API requests.

- **userController.js**
  - Handles user-related logic
  - Registration, login, worker verification
  - Handles reminder-related logic (Sprint 2)

- **serviceRequestController.js**
  - Handles creation and management of service requests
  - Supports scheduling-related logic (Sprint 2)

---

### routes/
Defines API endpoints and connects them to controllers.

- **auth.js**
  - Login and authentication routes

- **users.js**
  - User registration and worker verification routes

- **serviceRequestRoutes.js**
  - Routes for creating and managing service requests

---

### middleware/

- **authMiddleware.js**
  - Protects routes using JWT authentication
  - Ensures only authorized users can access certain endpoints

---

### cron/

- **reminderJob.js**
  - Uses node-cron to run scheduled background tasks
  - Sends automated reminders for scheduled jobs (Sprint 2 feature)

---

### prisma/

- **schema.prisma**
  - Defines database models (User, etc.)
  - Includes roles and verification status

---

### index.js

- Main server entry point
- Starts Express server
- Connects routes and middleware
- Initializes cron jobs

---

## Key Features (Sprint 1 + Sprint 2)

### Authentication
- User registration
- Login with JWT
- Protected routes using middleware

### Worker Features
- Worker registration
- Worker verification (partially completed in Sprint 1, improved in Sprint 2)

### Service Requests (NEW – Sprint 2)
- Customers can create service requests
- Requests include job details and scheduling logic

### Scheduled Jobs & Reminders (NEW – Sprint 2)
- Background jobs using node-cron
- Automated reminders for scheduled services

---

## API Example

### GET /

Returns server status.

**Response**
```json
{ "message": "SkillHat Backend is working" }
