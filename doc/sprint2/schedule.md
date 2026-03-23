# Network Diagram and Critical Path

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
|
v
[Worker Verification Fix]
|
v
[Service Request Creation]
|
v
[Job Acceptance]
|
v
[Job Status Updates]
|
v
[Scheduling Logic]
|
v
[Reminder System]
|
v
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

At the end of Sprint 2, the team successfully completed all planned core features.

### Completed Work
- Worker verification flow was fixed and improved  
- Service request creation (UI + backend API) was implemented  
- Job acceptance logic was completed  
- Job status update system was implemented  
- Scheduling functionality for future jobs was added  
- Automated reminder system using cron jobs was successfully integrated  

### Challenges Faced
- Integrating frontend and backend took longer than expected  
- Some bugs in worker verification required additional fixes  
- Scheduling and reminder logic required careful testing to handle edge cases  

### How Challenges Were Addressed
- Team members collaborated closely to debug issues  
- Backend APIs were tested independently before frontend integration  
- Extra time was spent near the end of the sprint to complete remaining tasks  

### Lessons Learned
- Start critical backend features earlier in the sprint  
- Improve coordination between frontend and backend development  
- Test features in smaller parts instead of all at once  

### Final Outcome

All major Sprint 2 tasks were completed by March 23, 2026.  
The critical path identified earlier accurately reflected the most important sequence of tasks.  

The team was able to stay on schedule by completing independent tasks in parallel and prioritizing core features early.
