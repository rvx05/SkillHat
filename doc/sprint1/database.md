
# Database Documentation

SkillHat uses PostgreSQL as the database and Prisma ORM for database access.

## Database Schema Location

backend/prisma/schema.prisma

This file defines database models used by the application.

## User Model
```
model User {
 id         Int      @id @default(autoincrement())
 email      String   @unique
 password   String
 fullName   String
 role       Role     @default(CUSTOMER)
 isVerified Boolean  @default(false)
 createdAt  DateTime @default(now())
 updatedAt  DateTime @updatedAt
}

## Role Enum

enum Role {
 CUSTOMER
 WORKER
 ADMIN
}
```
These roles determine the type of user in the system.
```
CUSTOMER  
Users requesting services.

WORKER  
Users providing services.

ADMIN  
System administrators.
```
