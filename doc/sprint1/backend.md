# Backend Documentation

## Overview

The backend handles application logic, API requests, authentication, and database communication.

It is built using **Node.js** and **Express.js** and uses **Prisma ORM** to interact with a **PostgreSQL database**.

The backend exposes REST API endpoints for user authentication, profile management, and worker verification.

---

# Technologies Used

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- JSON Web Tokens (JWT)
- bcrypt (for password hashing)

---

# Backend Folder Structure
```

backend/

├── prisma/  
│   └── schema.prisma  

├── routes/  
│   ├── auth.js  
│   └── users.js  

├── index.js  
├── prisma.config.ts  
├── package.json  
├── package-lock.json  
└── .gitignore  
```

---

# Folder Explanation

### prisma/

Contains the database schema and configuration for **Prisma ORM**.

**schema.prisma**

Defines the database models used by the application such as the **User model**.

---

### routes/

Contains the API route handlers used by the backend.

**auth.js**

Handles authentication related functionality:

- User registration
- User login
- Password hashing using bcrypt
- JWT token generation

**users.js**

Handles user related operations:

- Fetching user profile
- Updating user profile
- Worker verification submission

---

### index.js

Main server entry point.

Responsibilities:

- Creates the Express server
- Registers middleware (CORS, JSON parsing)
- Connects route modules
- Starts the backend server

---

### prisma.config.ts

Contains configuration settings for Prisma.

---

### package.json

Defines project dependencies and scripts used to run the backend.

---

### package-lock.json

Locks dependency versions to ensure consistent installations.

---

### .gitignore

Specifies files and folders that Git should ignore.

---

# API Health Check

The backend includes a basic route to confirm the server is running.

### GET /

Response


{ "message": "SkillHat Backend is working" }


---

# Running the Backend

### 1. Navigate to the backend directory


cd backend


### 2. Install dependencies


npm install


### 3. Start the development server


npm run dev


---

# Backend Server URL

The backend server runs at:


http://localhost:5000


---

# Main API Endpoints

| Method | Endpoint | Description |
|------|------|-------------|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | User login and JWT authentication |
| GET | /api/users/profile | Retrieve logged-in user profile |
| PUT | /api/users/profile | Update user profile |
| POST | /api/users/verify | Submit worker verification request |
