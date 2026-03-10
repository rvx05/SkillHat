# Sprint 1 Planning Meeting

**Project:** SkillHat  
**Date:** February 28, 2026   

---

## Meeting Participants

- Khushi Maan
- Saurav Poona
- Rahul Verma
- Dev Patel
- Angad Ahluwalia

---

## Team Capacity

**Total team capacity:** 5 team members

---

## Sprint Goal

By the end of Sprint 1, users or workers can register an account, log in and log out, edit their profile, and workers can verify their identity by providing valid ID.

---

## User Stories for Sprint 1

| Story ID | User Story Title | Included in Sprint 1 | Reason for Inclusion |
|---|---|---:|---|
| US-1 | Account Registration | Yes | Core onboarding functionality required before any user can use the platform |
| US-2 | Worker Registration | Yes | Extends registration flow for workers and supports role-specific onboarding |
| US-3 | Login | Yes | Essential authentication functionality for all registered users |
| US-4 | Logout | Yes | Required to complete the basic authentication cycle securely |
| US-5 | Edit Profile | Yes | Allows users to manage and update their personal information after registration |
| US-6 | Worker Verification | Yes | Enables workers to submit valid ID for trust and verification purposes |

---

## Sprint Scope Decision

The team agreed that Sprint 1 will focus on delivering the foundational authentication and profile management features of SkillHat. These stories were selected because they provide the minimum usable flow for a new user or worker to enter the platform, access an account, manage profile details, and begin the worker verification process.

The team decided to prioritize the stories in the following order:

User story 1: Account Registration  
User story 2: Worker Registration  
User story 3: Login  
User story 4: Logout  
User story 5: Edit Profile  
User story 6: Worker Verification  

---

## Spikes

The team identified the following spikes for Sprint 1:

| Spike ID | Topic | Purpose |
|---|---|---|
| SP-1 | Authentication flow research | Determine the best approach for secure registration, login, logout, and session handling |
| SP-2 | Profile data model research | Define what user and worker profile fields are needed in the system |
| SP-3 | Worker verification workflow research | Decide how workers will upload or submit ID and how verification status will be stored |
| SP-4 | Validation and error handling research | Identify how invalid registration input, failed login, and invalid ID submissions will be handled |

---

## Task Breakdown

### US-1 Account Registration
**Description:** As a user, I want to register an account so that I can access the SkillHat platform.

| Task | Type | Assigned To |
|-----|------|-------------|
| Implement registration form UI with input validation | Frontend | Saurav and Khushi |
| Create backend endpoint to store new user accounts in the database | Backend | Rahul and Angad |

---

### US-2 Worker Registration
**Description:** As a worker, I want to register as a worker so that I can offer my skills on SkillHat.

| Task | Type | Assigned To |
|-----|------|-------------|
| Extend registration UI to allow selecting worker role and entering worker details | Frontend | Saurav and Khushi |
| Implement backend logic to create worker profiles and store worker-specific data | Backend | Rahul and Angad |

---

### US-3 Login
**Description:** As a registered user, I want to log in so that I can access my account.

| Task | Type | Assigned To |
|-----|------|-------------|
| Build login page UI and connect it to authentication request | Frontend | Saurav and Khushi |
| Implement authentication logic to validate credentials and return session/token | Backend | Rahul and Angad |

---

### US-4 Logout
**Description:** As a logged in user, I want to log out so that I can securely exit my account.

| Task | Type | Assigned To |
|-----|------|-------------|
| Add logout button and redirect functionality in the interface | Frontend | Saurav and Khushi |
| Implement backend logout/session termination logic | Backend | Rahul and Angad |

---

### US-5 Edit Profile
**Description:** As a user, I want to edit my profile so that I can update my information.

| Task | Type | Assigned To |
|-----|------|-------------|
| Create edit profile page allowing users to update personal information | Frontend | Saurav and Khushi |
| Implement backend API to update user profile information in database | Backend | Rahul and Angad |

---

### US-6 Worker Verification
**Description:** As a worker, I want to verify my identity by submitting valid ID.

| Task | Type | Assigned To |
|-----|------|-------------|
| Design verification UI allowing workers to submit identification information | Frontend | Saurav and Khushi |
| Implement backend logic to store verification data and update verification status | Backend | Rahul and Angad |

## Dependencies and Notes

- Account Registration must be functional before Login can be tested properly.
- Worker Registration depends on the base Account Registration flow.
- Edit Profile depends on authenticated access.
- Worker Verification depends on Worker Registration and authenticated worker accounts.
- The team agreed to complete the core authentication flow first, then move to profile editing and worker verification.

---

## Deliverables for Sprint 1

By the end of Sprint 1, the team expects to have:

- User account registration implemented
- Worker registration implemented
- Login implemented
- Logout implemented
- Edit profile implemented
- Worker verification submission implemented

---

## Summary of Sprint 1 Planning Decisions

The team agreed that Sprint 1 should focus on delivering the essential user authentication and profile foundation for SkillHat. All five team members participated in the planning meeting, the sprint goal was finalized, the stories for this sprint were clearly selected, the necessary spikes were identified, and each story was broken down into development tasks to be assigned across the team.
