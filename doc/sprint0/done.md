# Definition of Done

This document defines what it means for a user story in SkillHat to be considered complete. A story is only marked as Done when it satisfies all technical, functional, and process expectations described below. This definition applies to every story in the Product Backlog.

---

## 1. Database Persistence

All data created or modified by the feature must be correctly stored in the database and remain consistent across sessions. This includes user accounts, worker verification status, job requests, instant job assignments, ratings, scheduled jobs, reminders, and payment records. Any updates must be retrievable and reflected accurately in the user interface. No feature is considered complete if its data is temporary, inconsistent, or not properly persisted.

---

## 2. Algorithm Update

If a feature affects system logic or platform behavior, the underlying algorithm must be updated accordingly. This includes job matching logic, instant acceptance handling, rating-based worker prioritization, and scheduled job reminders. Any changes to business logic must integrate seamlessly with existing workflows and must not negatively impact other features. Algorithm behavior must be predictable and consistent under normal usage.

---

## 3. UI Feedback

The user interface must clearly communicate system actions and outcomes. Users should receive immediate and understandable feedback when performing actions such as creating requests, accepting jobs, completing services, submitting ratings, or making payments. Errors, confirmations, and status updates must be visible and intuitive. A feature is not considered Done if the system performs correctly but fails to inform the user appropriately.

---

## 4. Testing

Each completed feature must be manually tested to verify correct functionality across the full stack. Edge cases such as invalid inputs, rapid job acceptance conflicts, or incomplete workflows must be checked. The feature must not introduce regressions or break existing system functionality. Critical bugs must be resolved before a story is marked Done.

---

## 5. Code Review

All code changes must be committed to a dedicated feature branch and reviewed by at least one other team member before merging into the main branch. The review must confirm correctness, clarity, and consistency with project standards. Debug code, unused files, and temporary fixes must be removed prior to approval. Only after successful review may the feature be considered complete.

---

A user story may be moved to **Done** only when all five criteria above have been fully satisfied.
