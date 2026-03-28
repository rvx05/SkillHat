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

- Real-Time Chat  
- Secure Payment  
- Post-Service Rating  
- Worker Rating System  
- Rating-Based Perks  
- Earnings Dashboard  
- View Job History  
- Cancel Job Request  
- Admin Dispute Management  
- Delete Account  
- Dashboard Overview  
  
---

## Task Identification and Traceability

Each task maps to Sprint 3 user stories:

- Story 9 — Real-Time Chat  
- Story 13 — Secure Payment  
- Story 14 — Post-Service Rating  
- Story 15 — Worker Rating System  
- Story 16 — Rating-Based Perks  
- Story 17 — Earnings Dashboard  
- Story 18 — View Job History  
- Story 19 — Cancel Job Request  
- Story 20 — Admin Dispute Management  
- Story 21 — Delete Account  
- Story 22 — Dashboard Overview  

---



## Task Dependency Analysis

### Parallel Tasks
These can be done at the same time:

- Real-Time Chat  
- View Job History  
- Cancel Job Request  
- Delete Account  

---

### Sequential Tasks (Critical Flow)

These must follow order:

- Complete payment  
- Rate worker after job  
- Update worker rating  
- Apply rating-based perks  
- Calculate earnings  
- Display dashboard overview  
- Handle admin disputes  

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
   Story 16: Rating-Based Perks
   ↓
   Story 17: Earnings Dashboard
   ↓
   Story 22: Dashboard Overview
   ↓
   Story 20: Admin Dispute Management
   ↓
   End
```   
## Network Diagram
---


## Critical Path

Secure Payment → Post-Service Rating → Worker Rating System → Rating-Based Perks → Earnings Dashboard → Dashboard Overview → Admin Dispute Management  

---

## Critical Path Justification

- Payments must be completed before earnings can be tracked  
- Ratings can only happen after job completion  
- Worker rating depends on user feedback  
- Perks depend on worker ratings  
- Earnings depend on completed and paid jobs  
- Dashboard aggregates all system data  
- Admin tools depend on completed job records  

Any delay here delays the entire sprint  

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
