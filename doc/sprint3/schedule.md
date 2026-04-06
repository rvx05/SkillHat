# Network Diagram and Critical Path

## Sprint Information
Sprint: Sprint 3  
Sprint Duration: March 24 – April 6, 2026  
Team Members: Dev, Saurav, Rahul, Angad, Khushi  

---

## Overview
This document describes the task dependency network for Sprint 3 and identifies the critical path.

The goal is to understand how remaining backlog features depend on each other, determine the most time-sensitive sequence, and ensure the project is completed on schedule.

---

## Sprint 3 Tasks Considered

- Secure Payment  
- Post-Service Rating  
- Worker Rating System  
- View Job History  
- Cancel Job Request  
- Delete Account  
- Dashboard Overview  
  
---

## Task Identification and Traceability

Each task maps to Sprint 3 user stories:

- Story 13 — Secure Payment  
- Story 14 — Post-Service Rating  
- Story 15 — Worker Rating System  
- Story 18 — View Job History  
- Story 19 — Cancel Job Request  
- Story 21 — Delete Account  
- Story 22 — Dashboard Overview  

---



## Task Dependency Analysis

### Parallel Tasks
These can be done at the same time:

- View Job History  
- Cancel Job Request  
- Delete Account  

---

### Sequential Tasks (Critical Flow)

These must follow order:

- Complete payment  
- Rate worker after job  
- Update worker rating  
- Display dashboard overview  

---

## Network Diagram
```
Start
│
├── Story 9: Real-Time Chat
│ └── Messaging system
│
├── Story 18: View Job History
│ └── Display past jobs
│
├── Story 19: Cancel Job Request
│ └── Cancel pending job
│
├── Story 21: Delete Account
│ └── Remove user data
│
└── Core Flow
└── Story 13: Secure Payment
   ↓
   Story 14: Post-Service Rating
   ↓
   Story 15: Worker Rating System
   ↓
   Story 22: Dashboard Overview
   ↓
   End
```   




## Critical Path

Secure Payment → Post-Service Rating → Worker Rating System → Dashboard Overview 

---

## Critical Path Justification

- Payments must be completed before ratings can be given 
- Ratings can only happen after job completion  
- Worker rating depends on user feedback  
- Dashboard aggregates all system data  
- Any delay here delays the entire sprint  

---

## Plan for Staying on Schedule

- Backend and frontend work split across team  
- Independent tasks done in parallel  
-  Core dependent features prioritized early  
- APIs tested before frontend integration  

Team practices:

- GitHub tracking  
- Regular standups  
- Early blocker communication  

---

## Timeline Overview

- March 24–27: Parallel features (Chat, Cancel Job, Delete Account, Job History)  
- March 28–31: Payment and Rating systems  
- April 1–3: Earnings dashboard and overview  
- April 4–6: Admin tools, testing, and documentation  

---

## Sprint Outcome and Reflection

Most planned features are expected to be completed, including:

- Payment system  
- Rating system  
- Dashboard features  
- User management features  

The critical path is expected to be accurate, especially for payment and rating features which require strict sequencing.

Some integration challenges may occur but will be resolved through testing and communication.

The sprint is expected to stay on schedule due to parallel development.

---

## Lessons Learned

- Plan dependencies early  
- Prioritize critical features first  
- Test continuously during development  
- Maintain strong communication across the team  
