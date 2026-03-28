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

Real-Time Chat  
Secure Payment  
Post-Service Rating  
Worker Rating System  
Rating-Based Perks  
Earnings Dashboard  
View Job History  
Cancel Job Request  
Admin Dispute Management  
Delete Account  
Dashboard Overview  

---

## Task Identification and Traceability

Each task maps to Sprint 3 user stories:

Story 9 — Real-Time Chat  
Story 13 — Secure Payment  
Story 14 — Post-Service Rating  
Story 15 — Worker Rating System  
Story 16 — Rating-Based Perks  
Story 17 — Earnings Dashboard  
Story 18 — View Job History  
Story 19 — Cancel Job Request  
Story 20 — Admin Dispute Management  
Story 21 — Delete Account  
Story 22 — Dashboard Overview  

---

## Implementation Mapping

Branch naming: feature/SH-XX-description  
Commit format: SH-XX short description  
Tasks assigned to team members  

This ensures traceability from story → code → feature  

---

## Task Dependency Analysis

### Parallel Tasks
These can be done at the same time:

Real-Time Chat  
View Job History  
Cancel Job Request  
Delete Account  

---

### Sequential Tasks (Critical Flow)

These must follow order:

Complete payment  
Rate worker after job  
Update worker rating  
Apply rating-based perks  
Calculate earnings  
Display dashboard overview  
Handle admin disputes  

---

## Network Diagram
```
Start
│
├── Story 6: Worker Verification Fix
│ └── Fix verification logic and API
│
├── Story 7: Create Service Request
│ ├── Service request UI
│ └── POST /api/jobs endpoint
│
├── Story 8: Instant Job Acceptance
│ ├── Accept job button
│ └── Job assignment logic
│
├── Story 10: Job Status Updates
│ ├── Status update UI
│ └── PATCH /jobs/:id/status endpoint
│
└── Story 11 & 12: Scheduling + Reminders
└── Scheduling logic implementation
    ↓
    Store scheduled job
    ↓
    Display scheduled jobs
    ↓
    Reminder system implementation
    ↓
    Notification before job
    ↓
    End
```   
## Network Diagram
---

## Critical Path

Secure Payment → Post-Service Rating → Worker Rating System → Rating-Based Perks → Earnings Dashboard → Dashboard Overview → Admin Dispute Management  

---

## Critical Path Justification

Payments must be completed before earnings can be tracked  
Ratings can only happen after job completion  
Worker rating depends on user feedback  
Perks depend on worker ratings  
Earnings depend on completed and paid jobs  
Dashboard aggregates all system data  
Admin tools depend on completed job records  

Any delay here delays the entire sprint  
---

## Critical Path

Secure Payment → Post-Service Rating → Worker Rating System → Rating-Based Perks → Earnings Dashboard → Dashboard Overview → Admin Dispute Management  

---

## Critical Path Justification

Payments must be completed before earnings can be tracked  
Ratings can only happen after job completion  
Worker rating depends on user feedback  
Perks depend on worker ratings  
Earnings depend on completed and paid jobs  
Dashboard aggregates all system data  
Admin tools depend on completed job records  

Any delay here delays the entire sprint  
