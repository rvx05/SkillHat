# Release Planning Meeting (RPM)

This document records the Release Planning Meeting for the **SkillHat** project.  
The meeting defines the release goal, project scope, key features, and development timeline.

---

## Project
**SkillHat**

---

## Release Planning Meeting  
**Date:** 28 February, 2026

---

## Participants

The following team members participated in the Release Planning Meeting and contributed to defining the project goals and scope.

- Khushi & Saurav – Frontend Development  
- Rahul & Angad – Backend Development    
- Dev Patel     – Documentation & Project Coordination  

---

# Release Goal

The goal of this release is to develop the **first functional version of the SkillHat platform**.

This release focuses on establishing the **core system architecture** and implementing the main authentication and account management features required for the platform.

By the end of this release, the system should support:

- User account registration
- Account login using JWT authentication
- Worker registration
- Worker verification submission
- User profile management
- Basic frontend interface
- Backend API communication
- Database storage for user information

This release establishes the **technical foundation** required for future development of the platform.

---

# Scope of the Project

The scope of this release is defined through several key **epics and features**.

---

## Epic 1 – User Account Management

This epic focuses on creating the basic account system required for the platform.

**Key Features**

- User account registration
- Secure user login
- Role-based user accounts
- User profile retrieval
- User profile update functionality
- Storage of user credentials in the database

---

## Epic 2 – Worker Registration

This epic enables workers to register on the platform.

**Key Features**

- Worker registration form
- Storage of worker information in the database
- Assignment of worker role during registration

---

## Epic 3 – Worker Verification

This epic ensures that worker accounts can be verified before they can operate on the platform.

**Key Features**

- Worker verification submission
- Worker verification status stored in the database
- Ability to update worker verification state
- Support for verified and non-verified workers

---

## Epic 4 – Core System Architecture

This epic establishes the technical infrastructure of the platform.

**Key Features**

- Frontend built using **Next.js**
- Backend server built using **Node.js** and **Express**
- API communication between frontend and backend
- Database management using **PostgreSQL**
- Database access using **Prisma ORM**

---

# Planned Deliverables

The following deliverables are expected by the end of this release.

- Functional frontend interface
- Backend API server running with Express
- PostgreSQL database configured for the application
- Prisma ORM integrated with the backend
- User registration functionality
- Account login functionality
- Worker registration functionality
- Worker verification submission
- User profile retrieval and update functionality
- Initial system architecture documentation

---

# Risks and Considerations

The team identified several potential risks during development:

- Integration challenges between frontend and backend
- Database schema adjustments during development
- Authentication security considerations
- Limited development time within the sprint

The team will monitor these risks during development and address them during sprint meetings.

---

# Summary

The Release Planning Meeting defined the **release goal, project scope, development timeline, and expected deliverables** for the first version of the SkillHat platform.

The team agreed to prioritize:

- Core authentication features
- Worker registration and verification
- User profile management
- Initial system architecture

This release will establish the **foundation required for future development** of the platform.
