Sprint 2 Standups

--------------------------------------------------

### *Standup 1 – March 14*
*Rahul*
*   *What did you work on since the last standup?*
    Designed the unified Prisma schema for the ServiceRequest and Notification models to support the full job lifecycle (SH-7 to SH-12).
*   *What do you commit to next?*
    Implement the POST /api/service-requests endpoint (SH-7) and the geospatial search logic.
*   *When do you think you'll be done?*
    Mar 16.
*   *Do you have any blockers?*
    None.

---

Angad  
*What did you work on since the last standup?*
- Updated the database schema to support job assignment and scheduling. Researched the Haversine formula for the geospatial search logic.

*What do you commit to next?*
- Implement the ⁠ GET /nearby ⁠ endpoint and the atomic transaction logic for accepting jobs (SH-8).

*When do you think you'll be done?*
- March 16.

*Do you have any blockers?*
- No blockers.


---

Khushi  
What did you work on since the last standup?  

-Set up the React-Leaflet environment and researched how to handle map rendering with Next.js Server Side Rendering (SSR).

What do you commit to next?

-Build the Map component and the "Create Service Request" form for SH-7.

When do you think you'll be done?  

-March 16.

Do you have any blockers? 

-Need to ensure the map component loads dynamically to avoid window errors.

---

Saurav  
What did you work on since the last standup?  
- Fixed the verificationStatus logic for workers (SH-6) to ensure certification URLs are stored correctly. Started designing the geospatial search query for the marketplace.
  
What do you commit to next?  
- Implement the backend endpoint for finding nearby jobs and the atomic logic for accepting them (SH-8).

When do you think you'll be done?  
- March 16

Do you have any blockers?  
- No blockers.

---

Dev  
What did you work on since the last standup?  
Worked on Sprint 2 planning document and updated product backlog to reflect completed and remaining stories.  

What do you commit to next?  
Prepare schedule document (network diagram) and burndown chart.  

When do you think you'll be done?  
By Mar 18.  

Do you have any blockers?  
No blockers.  

--------------------------------------------------

### *Standup 2 — Mar 18*
*Rahul*
*   *What did you work on since the last standup?*
    Completed the Service Request creation logic (SH-7). Implemented the Job Status State Machine (SH-10) to handle transitions from Assigned to Completed.
*   *What do you commit to next?*
    Build the automated reminder system using Cron jobs (SH-12).
*   *When do you think you'll be done?*
    Mar 21.
*   *Do you have any blockers?*
    No blockers.

---

Angad  
*What did you work on since the last standup?*
- Completed the backend for SH-8, including the raw SQL for radius search and race-condition handling for job acceptance.

*What do you commit to next?*
- Start implementing the ⁠ GET /upcoming ⁠ endpoint to handle future scheduled jobs (SH-11).

*When do you think you'll be done?*
- March 21.

*Do you have any blockers?*
- No blockers.


---

Khushi  
What did you work on since the last standup?  

-Completed the frontend for SH-7, including the form validation and map pin logic. Started designing the Active Job Dashboard components.

What do you commit to next?  

-Implement the Job Status UI (SH-10) to allow workers to update job progress from "Assigned" to "Completed".

When do you think you'll be done?  

-March 21.

Do you have any blockers?  

-No blockers.

---

Saurav  
What did you work on since the last standup?  
- Completed the backend for SH-8, including the race-condition handling for job acceptance. Started working on the scheduling logic for upcoming jobs (SH-11).

What do you commit to next?  
- Finalize the GET /upcoming endpoint (SH-11) and assist with the background notification logic (SH-12).

When do you think you'll be done?  
- March 21

Do you have any blockers?  
- No blockers.

---

Dev  
What did you work on since the last standup?  
Completed Sprint 1 retrospective (SR1.md) and worked on schedule document draft.  

What do you commit to next?  
Finalize schedule.pdf and begin burndown chart documentation.  

When do you think you'll be done?  
By Mar 21.  

Do you have any blockers?  
Made the schedule document (network diagram) and burndown chart but commit is left. 


--------------------------------------------------

### *Standup 3 — Mar 21*
*Rahul*
*   *What did you work on since the last standup?*
    Implemented the background Cron service for automated reminders and the Notification API (SH-12). Verified all endpoints via Postman.
*   *What do you commit to next?*
    Assist the frontend team with integrating the Map and Status APIs.
*   *When do you think you'll be done?*
    Mar 23.
*   *Do you have any blockers?*
    No blockers.

Angad  
*What did you work on since the last standup?*
- Finalized the logic for SH-11, enabling filtering of upcoming jobs by role (Worker vs Customer) and date. Verified all endpoints with Postman.

*What do you commit to next?*
- Assist the frontend team with integrating the job list data.

*When do you think you'll be done?*
- March 23.

*Do you have any blockers?*
- No blockers.

---

Khushi  
What did you work on since the last standup?  

-Finished the Job Status Dashboard (SH-10). Implemented the Notification Bell component (SH-12) with polling logic to fetch alerts.

What do you commit to next?  

-Perform integration testing to ensure the frontend state syncs correctly with backend updates.

When do you think you'll be done?

-March 23.

Do you have any blockers?

-No blockers.

---

Saurav  
What did you work on since the last standup?  
- Completed the backend for SH-11 (Scheduling) and helped integrate the notification triggers into the job scheduler (SH-12).

What do you commit to next?  
- Perform integration testing to ensure the schedule and notification systems work together seamlessly.

When do you think you'll be done?  
- March 23

Do you have any blockers?  
- No blockers.

---

Dev  
What did you work on since the last standup?  
Completed burndown chart and finalized schedule documentation.  

What do you commit to next?  
Finalize all documentation and update README.  

When do you think you'll be done?  
By Mar 23.  

Do you have any blockers?  
No blockers. 
---
