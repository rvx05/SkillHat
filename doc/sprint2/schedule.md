# Network Diagram and Critical Path (schedule)

## Sprint Information

**Sprint:** Sprint 2  
**Sprint Duration:** March 10 – March 23, 2026  
**Team Members:** 
Dev,
Saurav,
Rahul,
Angad,
Khushi

---

## Overview

This document describes the task dependency network for Sprint 2 and identifies the critical path for the sprint. The goal is to understand how development tasks depend on each other, determine which sequence of tasks is most time-sensitive, and ensure the sprint stays on schedule.

---

## Sprint 2 Tasks Considered in the Schedule

The following tasks are planned for Sprint 2 based on selected user stories:

- Fix Worker Verification flow (bug fixes and improvements)
- Create Service Request UI
- POST /api/jobs (Create Service Request endpoint)
- Instant Job Acceptance logic
- Job assignment handling (first worker gets job)
- Job Status Update system
- Status update API (PATCH /jobs/:id/status)
- Scheduled Jobs UI
- Scheduling logic for future jobs
- Automated Reminder logic
- Notification system (reminders before job)

---

## Task Dependency Analysis

Many Sprint 2 tasks can be developed in parallel.

For example:
- Worker verification fixes  
- Service request UI  
- Job acceptance logic  

These can start early without depending on other tasks.

However, some features have strong dependencies, especially scheduling and job flow.

The scheduling and job lifecycle tasks follow a sequence:

- A job must first be created  
- Then accepted by a worker  
- Then status updates can be applied  
- Scheduled jobs depend on job creation  
- Reminders depend on scheduled jobs  

Because these tasks depend on each other, they form the most time-sensitive chain in the sprint.

---

## Network Diagram

```
Start
│
├── Story 6: Worker Verification Fix
│   └── Fix verification logic and API
│
├── Story 7: Create Service Request
│   ├── Service request UI
│   └── POST /api/jobs endpoint
│
├── Story 8: Instant Job Acceptance
│   ├── Accept job button
│   └── Job assignment logic
│
├── Story 10: Job Status Updates
│   ├── Status update UI
│   └── PATCH /jobs/:id/status endpoint
│
└── Story 11 & 12: Scheduling + Reminders
    └── Scheduling logic implementation
        ↓
       Store scheduled job
        ↓
       Display scheduled jobs (UI)
        ↓
       Reminder system implementation
        ↓
       Notification before job time
        ↓
       End
```

---

## Critical Path

The critical path identified for Sprint 2 is:

Service Request Creation  
→ Job Acceptance  
→ Job Status Updates  
→ Scheduling Logic  
→ Reminder System  

This sequence forms the critical path because:

- Jobs must exist before they can be accepted  
- Jobs must be accepted before status updates  
- Scheduling depends on job creation  
- Reminders depend on scheduled jobs  

Any delay in these steps will directly affect the sprint timeline.

---

## Plan for Staying on Schedule

To reduce delays:

- Backend and frontend tasks will be divided among team members  
- Independent tasks (UI, verification fixes) will be done in parallel  
- Core job flow (create → accept → update → schedule) will be prioritized early  
- APIs will be tested before frontend integration  

The team will:

- Use GitHub for task tracking  
- Conduct regular standups  
- Communicate blockers early  

---

## Sprint Outcome and Reflection

**[TO BE UPDATED AT SPRINT END]**

At the end of Sprint 2, this section will include:

- Confirmation of completed tasks  
- Any delays in the critical path  
- Challenges faced during development  
- Improvements for future sprints  

## How the Team Stayed on Schedule

To ensure the sprint stayed on track:

- Critical path tasks were started early in the sprint  
- Independent tasks (UI, fixes) were completed in parallel  
- Backend APIs were implemented before frontend integration  
- Regular standups helped identify blockers early  

This approach minimized delays and ensured steady progress throughout the sprint.
