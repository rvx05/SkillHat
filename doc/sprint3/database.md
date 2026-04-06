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

- User  
- ServiceRequest  
- Notification  
- Review  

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

### User
Stores all user information.

#### Fields:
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
- averageRating – Worker average rating  
- totalReviews – Total number of reviews  
- createdAt – Account creation time  
- updatedAt – Last update time  

#### Relationships:
- One user can create many service requests (as customer)  
- One user can accept many jobs (as worker)  
- One user can have many notifications  
- One user can give reviews  
- One user can receive reviews  

---

### ServiceRequest (Sprint 2)
Represents a job request created by a customer.

#### Fields:
- id – Unique job ID  
- title – Job title  
- description – Job details  
- category – Type of service  
- latitude, longitude – Job location  
- address – Optional address  

#### Customer Relationship:
- customerId → links to User  
- customer → the user who created the request  

#### Worker Relationship:
- workerId → assigned worker (optional)  
- worker → user who accepts the job  

#### Status & Scheduling:
- status – JobStatus (PENDING, ASSIGNED, etc.)  
- scheduledDate – When job is scheduled  
- reminderSent – Whether reminder was sent  

#### Timestamps:
- createdAt  
- updatedAt  

#### Indexes:
- status (for faster filtering)  
- workerId (for quick lookup)  

---

### Notification (Sprint 2)
Stores notifications for users.

#### Fields:
- id – Notification ID  
- message – Notification text  
- isRead – Whether notification is read  
- userId – Linked user  
- createdAt – Timestamp  

#### Relationship:
- Each notification belongs to one user  

---

### Review (NEW – Sprint 3)
Stores ratings and feedback for workers.

#### Fields:
- id – Review ID  
- rating – Rating value (1–5)  
- comment – Optional feedback  
- jobId – Related service request  
- reviewerId – User giving the review  
- revieweeId – Worker receiving the review  
- createdAt – Timestamp  

#### Constraints:
- One review per job per reviewer  

#### Relationships:
- A review belongs to one service request  
- A user (customer) can give many reviews  
- A worker can receive many reviews  

---

## Relationships Summary

- A User (Customer) → can create many ServiceRequests  
- A User (Worker) → can accept many ServiceRequests  
- A ServiceRequest → belongs to one customer and optionally one worker  
- A User → can have many Notifications  
- A ServiceRequest → can have reviews  
- A User → can give and receive reviews  

---

## Database Flow (Simple Explanation)

1. A user registers → stored in User table  
2. A customer creates a job → stored in ServiceRequest  
3. A worker accepts the job → workerId is updated  
4. Job status changes → updated in ServiceRequest  
5. Notifications are created → stored in Notification  
6. Reminder system updates reminderSent when executed  
7. After job completion → review is submitted → stored in Review  
8. Worker rating is updated using reviews  

---

## Sprint 1 vs Sprint 2 vs Sprint 3 Changes

### Sprint 1
- User model  
- Roles and verification system  

### Sprint 2 (NEW)
- ServiceRequest model (core job system)  
- Notification model (alerts + reminders)  
- JobStatus enum  
- Scheduling fields (scheduledDate, reminderSent)  

### Sprint 3 (NEW)
- Review model (rating system)  
- Worker rating tracking (averageRating, totalReviews)  

---

## Error Handling & Data Integrity

- Unique constraint on email prevents duplicates  
- Relations ensure valid user-job connections  
- One review per job per user prevents duplicates  
- Optional fields allow flexible profiles  
- Default values prevent null errors (status, timestamps, booleans)  

---

## Future Improvements

- Secure Payment model  
- Real-time Chat system  
- Admin moderation tools  
- Advanced analytics for dashboard  