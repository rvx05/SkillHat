# Network Diagram and Critical Path (schedule.md)

## Sprint Information

- **Sprint:** Sprint 2  
- **Sprint Duration:** March 10 – March 23, 2026  
- **Team Members:** Dev, Saurav, Rahul, Angad, Khushi  

---

## Overview

This document describes the task dependency network for Sprint 2 and identifies the critical path.

The goal is to understand how tasks depend on each other, determine the most time-sensitive sequence, and ensure the sprint stays on schedule.

---

## Sprint 2 Tasks Considered

- Fix Worker Verification (bug fixes and improvements)  
- Service Request UI (Create Job UI)  
- POST `/api/jobs` endpoint  
- Instant Job Acceptance logic  
- Job assignment handling (first worker gets job)  
- Job Status Update system  
- PATCH `/jobs/:id/status` endpoint  
- Scheduled Jobs UI  
- Scheduling logic implementation  
- Automated Reminder logic  
- Notification system  

---

## Task Identification and Traceability

Each task maps to Sprint 2 user stories:

- **Story 6** — Worker Verification (Fix)  
- **Story 7** — Create Service Request  
- **Story 8** — Instant Job Acceptance  
- **Story 10** — Job Status Updates  
- **Story 11** — Scheduled Jobs  
- **Story 12** — Automated Reminders  

### Implementation Mapping

- Branch naming: `feature/SH-XX-description`  
- Commit format: `SH-XX short description`  
- Tasks assigned to team members  

This ensures traceability from **story → code → feature**

---

## Task Dependency Analysis

### Parallel Tasks

These can be done at the same time:

- Worker verification fixes  
- Service request UI  
- Job acceptance UI  
- Job status UI  

### Sequential Tasks (Critical Flow)

These must follow order:

1. Create job  
2. Accept job  
3. Update job status  
4. Apply scheduling  
5. Send reminders  

---

## Network Diagram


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
## Network Diagram

```
graph TD

Start --> V[Worker Verification Fix]

Start --> SR[Service Request UI]
SR --> API[POST /api/jobs]

API --> JA[Job Acceptance]
JA --> ASSIGN[Assign Worker]

ASSIGN --> STATUS[Job Status Updates]
STATUS --> PATCH[PATCH /jobs/:id/status]

PATCH --> SCHED[Scheduling Logic]
SCHED --> STORE[Store Scheduled Job]

STORE --> DISPLAY[Display Scheduled Jobs]

DISPLAY --> REMINDER[Reminder System]
REMINDER --> NOTIFY[Send Notification]

NOTIFY --> End
```
---

## Critical Path

**Service Request Creation → Job Acceptance → Job Status Updates → Scheduling Logic → Reminder System**

---

## Critical Path Justification

- Jobs must be created before acceptance  
- Jobs must be accepted before status updates  
- Scheduling depends on job creation  
- Reminders depend on scheduling  

Any delay here delays the entire sprint.

---

## Plan for Staying on Schedule

- Backend and frontend work split across team  
- Independent tasks done in parallel  
- Core job flow prioritized early  
- APIs tested before frontend integration  

Team practices:

- GitHub tracking  
- Regular standups  
- Early blocker communication  

---

## Timeline Overview

- **March 10–12:** Planning  
- **March 13–16:** Backend development  
- **March 17–20:** Frontend integration  
- **March 21–23:** Testing and documentation  

---

## Sprint Outcome and Reflection

Most planned features were completed, including:

- Service request creation  
- Job acceptance  
- Job status updates  
- Scheduling system  

The critical path was accurate, especially for scheduling and reminders which required sequential development.

Some integration issues occurred but were resolved through testing and communication.

The sprint stayed on schedule due to parallel development.

---

## Lessons Learned

- Plan dependencies early  
- Break complex features into steps  
- Do backend first for smoother integration  
- Keep communication frequent  
