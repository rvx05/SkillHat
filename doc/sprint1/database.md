
# Database Schema (Prisma)

The backend uses **Prisma ORM** to manage communication with the **PostgreSQL database**.  
Database models are defined in the file:

backend/prisma/schema.prisma

---

## Enums

### Role

Defines the type of user account in the system.
```
| Role     | Description                        |
|----------|------------------------------------|
| CUSTOMER | Regular user who requests services |
| WORKER   | Skilled worker who can accept jobs |
| ADMIN    | System administrator               |
```
---

### VerificationStatus

Represents the verification state of a worker account.
```
| Status   | Description                                   |
|----------|-----------------------------------------------|
| PENDING  | Worker verification submitted but not reviewed|
| APPROVED | Worker verified and approved                  |
| REJECTED | Worker verification rejected                  |
```
---

## User Model

The **User model** represents all users in the system including customers, workers, and administrators.
```
| Field              | Type               | Description                            |
|--------------------|--------------------|----------------------------------------|
| id                 | Int                | Unique user ID                         |
| email              | String             | Unique email address                   |
| password           | String             | Hashed password                        |
| fullName           | String             | User's full name                       |
| role               | Role               | User role (Customer, Worker, Admin)    |
| isVerified         | Boolean            | Indicates whether a worker is verified |
| phone              | String (optional)  | User phone number                      |
| bio                | String (optional)  | Short user description                 |
| avatarUrl          | String (optional)  | Profile picture URL                    |
| certificationUrl   | String (optional)  | Worker certification document          |
| verificationStatus | VerificationStatus | Current worker verification state      |
| createdAt          | DateTime           | Account creation timestamp             |
| updatedAt          | DateTime           | Last update timestamp                  |
```
---

## Database Responsibilities

The PostgreSQL database stores:

- User account information
- Authentication data
- Worker verification status
- Profile information
- Worker certification documents
