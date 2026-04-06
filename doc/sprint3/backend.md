# Backend Documentation

## Overview

The backend of SkillHat handles all application logic, API requests, authentication, and database communication.

It is built using:

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
---

## Backend Folder Structure

```
backend/
├── controllers/
│   ├── userController.js
│   ├── serviceRequestController.js
│   ├── reviewController.js
│   ├── notificationController.js
│   └── dashboardController.js
│
├── routes/
│   ├── auth.js
│   ├── users.js
│   ├── serviceRequestRoutes.js
│   ├── reviewRoutes.js
│   ├── notifications.js
│   └── dashboardRoutes.js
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
Contains logic for handling API requests.

#### userController.js
- Handles user registration and login  
- Handles profile updates  
- Handles worker verification  
- Handles account deletion  

#### serviceRequestController.js
- Handles creation of service requests  
- Manages job lifecycle (create, update, cancel)  
- Supports scheduling logic  

---

### routes/
Defines API endpoints and connects them to controllers.

#### auth.js
- Handles login and authentication routes  

#### users.js
- User registration  
- Profile management  
- Worker verification  
- Account deletion  

#### serviceRequestRoutes.js
- Create service requests  
- Update job status  
- Cancel job requests  

#### notifications.js
- Handles notification-related endpoints  
- Supports reminder notifications  

#### reviewRoutes.js (NEW – Sprint 3)
- Submit ratings for workers  
- Fetch review data  

#### dashboardRoutes.js (NEW – Sprint 3)
- Fetch dashboard overview data  
- Aggregates job and user statistics  

---

### middleware/

#### authMiddleware.js
- Protects routes using JWT authentication  
- Ensures only authorized users can access protected endpoints  

---

### cron/

#### reminderJob.js
- Uses **node-cron** for background execution  
- Sends automated reminders for scheduled jobs  

---

### prisma/

#### schema.prisma
- Defines database models such as:
  - User  
  - ServiceRequest  
  - Review  
- Includes roles, verification status, and relationships  

---

### index.js
Main server entry point.

Responsibilities:

- Starts Express server  
- Connects all routes  
- Applies middleware  
- Initializes background jobs (cron)  

---

## Key Features (Sprint 1 + Sprint 2 + Sprint 3)

### Authentication
- User registration  
- Login with JWT  
- Protected routes using middleware  

---

### Worker Features
- Worker registration  
- Worker verification system  

---

### Service Requests
- Create service requests  
- Job assignment and acceptance  
- Cancel job requests  

---

### Scheduled Jobs & Reminders
- Background jobs using node-cron  
- Automated reminders for scheduled services  

---

### Reviews & Ratings (NEW – Sprint 3)
- Customers can rate workers after job completion  
- Ratings are stored and retrieved via API  

---

### Dashboard Overview (NEW – Sprint 3)
- Displays aggregated user data  
- Shows job-related statistics  
- Provides overview of active and completed jobs  

---

### Notifications (NEW – Sprint 3)
- Sends reminders for upcoming jobs  
- Supports notification endpoints  

---

### Account Management (NEW – Sprint 3)
- Users can delete their account  
- User data is removed from the system  

---

## API Example

### GET /

Returns backend server status.

#### Response
```json
{
  "message": "SkillHat Backend is working"
}```