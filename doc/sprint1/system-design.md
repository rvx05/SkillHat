
# System Design Document

## 1. Overview

SkillHat is a web application that helps people find skilled workers for different jobs.  
Users can create an account, log in, update their profile, and workers can request verification.

The system is built using a **frontend**, **backend**, and **database**.  
Each part has a different job and they work together to run the application.

---

## 2. System Environment

The system runs using the following tools and technologies.

| Tool | Purpose |
|-----|-----|
| **Node.js** | Runs the backend server |
| **Express.js** | Handles API requests |
| **Next.js** | Builds the frontend website |
| **PostgreSQL** | Stores data |
| **Prisma ORM** | Connects backend with database |
| **JWT** | Used for login authentication |
| **GitHub** | Stores the project code |

The backend server runs at:

**http://localhost:5000**

The frontend sends requests to the backend using this address.

---

## 3. System Architecture

The system has four main parts.

User  
↓  
Frontend (Next.js)  
↓  
Backend Server (Express.js)  
↓  
Database (PostgreSQL)

### User

The user interacts with the website.

Examples:
- Register account
- Login
- View profile
- Update profile

### Frontend (Next.js)

The frontend is the **website that users see**.

Responsibilities:
- Show pages
- Take user input
- Send requests to backend
- Display results

Example pages:
- Login page
- Register page
- Profile page

### Backend (Express.js)

The backend handles the **logic of the application**.

Responsibilities:
- Process user requests
- Handle login and registration
- Verify workers
- Communicate with the database

Example API routes:

- **POST /api/auth/register**
- **POST /api/auth/login**
- **GET /api/users/profile**
- **PUT /api/users/profile**
- **POST /api/users/verify**

### Database (PostgreSQL)

The database stores all the information.

Examples of stored data:

- User accounts
- Passwords
- Worker verification status
- Profile information

**Prisma ORM** is used to connect the backend to the database.

---

## 4. System Components

The system is divided into smaller parts.

### Auth Routes

Responsibilities:

- Register new users
- Login users
- Create authentication tokens

### User Routes

Responsibilities:

- Get user profile
- Update user profile
- Submit worker verification

### Prisma ORM

Responsibilities:

- Connect backend to database
- Send database queries
- Manage database models

---

## 5. Error Handling

The system handles common errors.

### Missing Input

If the user does not fill all fields:

**400 Bad Request**  
Please fill in all fields

### Login Error

If email or password is incorrect:

**401 Unauthorized**  
Invalid email or password

### Unauthorized Access

If a user tries to access a protected route without logging in:

**401 Unauthorized**

### Server Error

If something goes wrong on the server:

**500 Internal Server Error**

---

## 6. CRC Cards

CRC Cards explain the main classes in the system.

---

### Class: Frontend

**Parent Class:** None  
**Subclasses:** None  

**Responsibilities:**

- Show website pages
- Take user input
- Send requests to backend

**Collaborators:**

- Backend Server
- User

---

### Class: Backend Server

**Parent Class:** None  
**Subclasses:** None  

**Responsibilities:**

- Receive requests
- Process application logic
- Send responses to frontend

**Collaborators:**

- Auth Routes
- User Routes
- Prisma ORM

---

### Class: Auth Routes

**Parent Class:** Express Router  
**Subclasses:** None  

**Responsibilities:**

- Register users
- Login users
- Create authentication tokens

**Collaborators:**

- Backend Server
- Prisma ORM

---

### Class: User Routes

**Parent Class:** Express Router  
**Subclasses:** None  

**Responsibilities:**

- Get user profile
- Update profile
- Submit verification request

**Collaborators:**

- Backend Server
- Prisma ORM

---

### Class: Prisma ORM

**Parent Class:** None  
**Subclasses:** None  

**Responsibilities:**

- Connect to database
- Run database queries
- Manage data models

**Collaborators:**

- Auth Routes
- User Routes

---

## 7. Architecture Diagram

The architecture diagram should include the following structure:

User  
↓  
Frontend (Next.js)  
↓  
Backend API (Express.js)  
↓  
Auth Routes / User Routes  
↓  
Prisma ORM  
↓  
PostgreSQL Database

This diagram can be created using **Draw.io**.

---

## 8. Summary

SkillHat uses a **modern full-stack architecture**.

Main components:

- **Frontend (Next.js)**
- **Backend (Express.js)**
- **ORM (Prisma)**
- **Database (PostgreSQL)**

Each component has its own responsibility and works together to make the system function correctly.

<img width="941" height="517" alt="Untitled Diagram drawio (1)" src="https://github.com/user-attachments/assets/1b149050-06c4-4399-a7fc-5c7ac3f2419b" />


