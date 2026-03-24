# Sprint Retrospective 1 (SR1)

**Project:** SkillHat  
**Sprint:** Sprint 1  

---

## Participants

- Khushi Maan  
- Saurav Poona  
- Rahul Verma  
- Dev Patel  
- Angad Ahluwalia  
---

## Sprint Summary

The goal of Sprint 1 was to build the foundational authentication system for SkillHat.  
By the end of the sprint, users should be able to register accounts (customer and worker), log in securely, update profile information, and allow workers to submit verification details.

---

## What Went Well

Sprint 1 successfully established the core backend and frontend foundation of the SkillHat application.  

The team implemented authentication functionality including user registration, login, and role-based access using JWT authentication and password hashing. The backend was built using Express.js, PostgreSQL, and Prisma ORM, allowing secure handling of user data.

Worker-specific functionality was also completed. Workers can register and submit verification details, and their accounts are marked as unverified until approval. This lays the foundation for a trust-based system.

On the frontend, the team successfully set up the Next.js project structure and implemented key pages such as login, registration, dashboard, and worker verification. These pages were connected to backend APIs.

Team collaboration was effective during this sprint. Tasks were divided into backend and frontend responsibilities and tracked through GitHub and project boards. This helped maintain clear responsibilities.

Standup updates helped track progress and ensured that all team members were aligned with sprint goals.

---

## What Could Be Improved

Some integration between frontend and backend took longer than expected. Connecting API endpoints with frontend components required additional debugging and testing.

Better planning of API structure earlier in the sprint could have reduced rework later.

---

## Habits to Maintain

- Dividing work into backend and frontend tasks and documentation  
- Using GitHub for version control and collaboration  
- Conducting regular standup updates  
- Implementing features incrementally and testing them  

---

## Fresh Approaches for the Upcoming Sprint

For Sprint 2, the team plans to:

- Improve frontend-backend integration planning before implementation  
- Ensure all team members consistently update standups  
- Use feature branches and pull requests for better code management  
- Test APIs earlier before frontend integration  

---

## Habits to Eliminate

- Delaying integration testing between frontend and backend  
- Making changes without updating documentation  
- Working in isolation without syncing progress regularly  

---

## Unfinished Work

All planned Sprint 1 user stories (1–6) were completed successfully.  
However, the worker verification issue (SH-6) required additional fixes during the sprint and will be resolved in sprint2.

---

## Satisfactions & Setbacks

**Satisfactions:**  
The authentication system (registration, login, worker verification) was implemented successfully and connected with the database. Both frontend and backend were able to communicate correctly.

**Setbacks:**  
Frontend and backend integration took more time than expected, especially while handling API connections and debugging errors.
