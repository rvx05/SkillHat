# Sprint 2 Planning Meeting (sprint2.md)

**Sprint:** Sprint 2  
**Planning Meeting Date:** March 10, 2026  
**Sprint Duration:** March 10 – March 23, 2026  

---

## Participants

- Khushi Maan  
- Saurav Poona  
- Rahul Verma  
- Dev Patel  
- Angad Ahluwalia  

---

## Sprint Summary

The goal of Sprint 2 is to extend the SkillHat system beyond the authentication foundation built in Sprint 1.  

By the end of this sprint, users should be able to create service requests, allow workers to accept jobs instantly, track job status updates, support scheduled jobs, and implement reminder functionality.  

This sprint focuses on building the **core job flow system** (request → accept → update → schedule), which is essential for the main functionality of the platform.

---

## Sprint 1 Retrospective Summary

At the start of the Sprint 2 planning meeting, the team reviewed the results of Sprint 1.

The team agreed that Sprint 1 successfully established the foundation of the system, including user registration, login, profile management, and worker verification.

Several improvements were identified:
- Better coordination between frontend and backend integration  
- More consistent standup updates  
- Earlier testing of APIs before UI integration  

All Sprint 1 user stories (1–6) were completed successfully, and no work was carried forward.

---

## Selected Sprint 2 User Stories

The following user stories were selected for Sprint 2:

- Story 6 — Worker Verification (Fixing & Improvements)  
- Story 7 — Create Service Request  
- Story 8 — Instant Job Acceptance  
- Story 10 — Job Status Updates  
- Story 11 — Scheduled Jobs  
- Story 12 — Automated Reminders  

These stories were selected because they implement the **core marketplace functionality** of SkillHat.

---

## Team Capacity

The team discussed availability and agreed to distribute work across backend, frontend, and documentation.

| Team Member | Expected Capacity | Main Focus |
|------------|-----------------|-----------|
| Rahul | Medium–High | Backend APIs, job creation, job status |
| Angad | Medium | Backend logic, scheduling, reminders |
| Khushi | Medium–High | Frontend UI (requests, dashboard, status) |
| Saurav | Medium | Frontend integration, API connection |
| Dev | Medium | Documentation, planning, diagrams |

Each team member will contribute to at least one major feature.

---

## Spikes

The team identified areas requiring research before implementation:

**Job Flow Design**  
Determine how job creation, acceptance, and status updates interact in the system.

**Scheduling Logic**  
Investigate how future jobs should be stored and triggered at the correct time.

**Reminder System**  
Explore how notifications or reminders can be implemented before scheduled jobs.

These spikes will reduce uncertainty for complex features.


---

## Process Agreements for Sprint 2

The team agreed to follow these practices:

- Use feature branches for all development  
- Link commits to story IDs  
- Use pull requests before merging  
- Post regular standup updates  
- Begin implementation early in the sprint  
- Test APIs before frontend integration  

---

## Trello Plan

The team will track all Sprint 2 work using Trello.

- Each story will be broken into tasks  
- Tasks will be assigned to team members  
- Progress will be updated regularly  
- Activities will match assigned members  

---

## Expected Outcome of Sprint 2

By the end of Sprint 2, SkillHat should support:

- Service request creation  
- Instant job acceptance  
- Job status tracking  
- Scheduled jobs  
- Reminder functionality  

These features will complete the **core workflow of the platform**.

---

## Meeting Conclusion

The team confirmed the Sprint 2 goal, selected user stories, task assignments, and responsibilities.  

All team members participated in the planning meeting and agreed on the sprint scope and execution plan.

---

## Task Breakdown

The team divided user stories into implementation tasks:

| Story | Task | Assigned To |
|------|------|------------|
| 6 — Worker Verification Fix | Fix verification logic and API | Rahul & Angad |
| 7 — Create Service Request | Service request UI |Khushi & Saurav |
|  | POST /api/jobs endpoint | Rahul & Angad |
| 8 — Instant Job Acceptance | Accept job button (UI) | Khushi & Saurav |
|  | Job assignment logic | Rahul & Angad |
| 10 — Job Status Updates | Status update UI | Khushi & Saurav |
|  | PATCH /jobs/:id/status endpoint | Rahul & Angad |
| 11 — Scheduled Jobs | Scheduling logic | Rahul & Angad |
|  | Store scheduled jobs in database | Rahul & Angad |
|  | Display scheduled jobs UI | Khushi & Saurav |
| 12 — Automated Reminders | Reminder system logic | Rahul & Angad |
|  | Notification handling | Khushi & Saurav |

---

## Documentation and Administrative Tasks

| Task | Deliverable | Assigned To |
|------|------------|------------|
| Sprint 1 retrospective | SR1.md | Dev |
| Sprint 2 planning document | sprint2.md | Dev |
| Product backlog update | PB.md | Dev |
| System design updates | system-design.md | Dev|
| Burndown chart | burndown.pdf | Dev |
| Network diagram | schedule.pdf | Dev |
| README updates | README.md | Dev |
| Standups | standups.md | Dev |

