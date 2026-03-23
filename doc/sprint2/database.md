# Database Documentation

## Overview

SkillHat uses a **PostgreSQL database** managed through **Prisma ORM**.

The database stores all important application data such as:
- Users
- Service Requests (jobs)
- Notifications

In **Sprint 2**, new models like **ServiceRequest** and **Notification** were added to support job creation, scheduling, and reminders.

---

## Technologies Used

- PostgreSQL – Relational database
- Prisma ORM – Database access and schema management

---

## Database Schema Structure

The database consists of the following main models:

1. User
2. ServiceRequest
3. Notification

---

## Enums

### Role
Defines the type of user.

- CUSTOMER
- WORKER
- ADMIN

---

### VerificationStatus
Used for worker verification.

- PENDING
- APPROVED
- REJECTED

---

### JobStatus
Represents the state of a job.

- PENDING
- ASSIGNED
- IN_PROGRESS
- COMPLETED
- CANCELLED

---

## Models

---

### User

Stores all user information.

**Fields:**
- id – Unique user ID
- email – User email (unique)
- password – Hashed password
- fullName – User's name
- role – CUSTOMER / WORKER / ADMIN
- isVerified – Whether user is verified
- phone – Contact number (optional)
- bio – User description (optional)
- avatarUrl – Profile image (optional)
- certificationUrl – Worker documents
- verificationStatus – Worker approval status
- createdAt – Account creation time
- updatedAt – Last update time

**Relationships:**
- One user can create many service requests (as customer)
- One user can accept many jobs (as worker)
- One user can have many notifications

---

### ServiceRequest (NEW – Sprint 2)

Represents a job request created by a customer.

**Fields:**
- id – Unique job ID
- title – Job title
- description – Job details
- category – Type of service (e.g., plumbing, electrical)
- latitude, longitude – Job location
- address – Optional address

**Customer Relationship:**
- customerId → links to User
- customer → the user who created the request

**Worker Relationship:**
- workerId → assigned worker (optional)
- worker → user who accepts the job

**Status & Scheduling:**
- status – JobStatus (PENDING, COMPLETED, etc.)
- scheduledDate – When job is scheduled
- reminderSent – Whether reminder was sent

**Timestamps:**
- createdAt
- updatedAt

**Indexes:**
- status (for faster filtering)
- workerId (for quick lookup)

---

### Notification (NEW – Sprint 2)

Stores notifications for users.

**Fields:**
- id – Notification ID
- message – Notification text
- isRead – Whether notification is read
- userId – Linked user
- createdAt – Timestamp

**Relationship:**
- Each notification belongs to one user

---

## Relationships Summary

- A **User (Customer)** → can create many ServiceRequests
- A **User (Worker)** → can accept many ServiceRequests
- A **ServiceRequest** → belongs to one customer and optionally one worker
- A **User** → can have many Notifications

---

## Database Flow (Simple Explanation)

1. A user registers → stored in User table  
2. A customer creates a job → stored in ServiceRequest  
3. A worker accepts the job → workerId is updated  
4. Job status changes → updated in ServiceRequest  
5. Notifications are created → stored in Notification  
6. Reminder system updates reminderSent when executed  

---

## Sprint 1 vs Sprint 2 Changes

### Sprint 1
- User model
- Roles and verification system

### Sprint 2 (NEW)
- ServiceRequest model (core job system)
- Notification model (alerts + reminders)
- JobStatus enum
- Scheduling fields (scheduledDate, reminderSent)

---

## Error Handling & Data Integrity

- Unique constraint on email prevents duplicates
- Relations ensure valid user-job connections
- Optional fields allow flexible user profiles
- Default values prevent null errors (e.g., status, timestamps)

---

## Future Improvements

- Add Payment model
- Add Rating/Review system
- Add Chat messages model
- Add Admin moderation tables

---
