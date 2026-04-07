# SkillHat

**Hyper-local, Real-time Gig Marketplace connecting homeowners with skilled tradespeople.**

<!--![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![Tech Stack](https://img.shields.io/badge/stack-PERN-blue)
![License](https://img.shields.io/badge/license-MIT-green)-->

---

## Table of Contents
1. [Motivation & Project Description](#-motivation--project-description)
2. [Tech Stack](#-tech-stack)
3. [Installation & Setup](#-installation--setup)
4. [Contribution Guidelines](#-contribution-guidelines)
<!--5. [Project Documents](#-project-documents)-->

---

## Motivation & Project Description

**Why SkillHat exists:**
Finding reliable help for urgent domestic issues (like a burst pipe or a power outage) is currently inefficient. Agencies have long lead times, and classified ads lack verification. **SkillHat** bridges this gap by utilizing geolocation technology to connect customers with verified skilled workers in their immediate vicinity.

**What it does:**
SkillHat is a full-stack web application designed to facilitate real-time connections. 
- **For Customers:** It solves the problem of urgency by allowing instant requests for nearby help, complete with real-time tracking and secure payments.
- **For Workers:** It solves the problem of visibility by pushing job alerts to them based on their current location, maximizing their earning potential.

Our goal is to create a transparent, trust-based ecosystem where speed meets quality through a robust rating and verification system.

---

## Tech Stack

**Frontend:**
- **Framework:** Next.js (React)
- **Styling:** Tailwind CSS
<!-- **State Management:** Context API / Zustand-->

**Backend:**
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** PostgreSQL (via Neon Tech)
- **ORM:** Prisma
- **Real-time:** Socket.io

---

## Installation & Setup

Follow these instructions to set up the development environment locally.

### Prerequisites
Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or higher)
- [Git](https://git-scm.com/)
- A PostgreSQL connection string

### Step 1: Clone the Repository
```bash
git clone https://github.com/EECS3311W26/SkillHat.git
cd SkillHat
```

### Step 2: Install Dependencies

This project uses a monorepo structure (frontend and backend). You must install dependencies for both.

Frontend:
```bash
cd frontend
npm install
```

Backend:
Open a new terminal tab:
```bash
cd backend
npm install
```

### Step 3: Environment Configuration

Create a .env file in the backend directory.
```bash
# Inside /backend
touch .env
```

Add the following variables (ask the team lead for the actual values):
```bash
PORT=5000
DATABASE_URL="postgres://user:password@cloud-host:5432/skillhat_db"
JWT_SECRET="your_secret_key"
```

### Step 4: Database Migration

Initialize the database using Prisma.
```bash
# Inside /backend
npx prisma generate
npx prisma db push
```

### Step 5: Run the Application

You need to run both the backend and frontend terminals simultaneously.

#### Terminal 1 (Backend):
```bash
cd backend
npm run dev
# Backend should run on http://localhost:5000
```
#### Terminal 2 (Frontend):
```bash
cd frontend
npm run dev
# Frontend should run on http://localhost:5000
```

### Contribution Guidelines

We follow a strict Git workflow to ensure code quality and prevent conflicts.
#### 1. Issue Tracking

Before writing code, ensure there is a card on the Product Backlog (Trello/GitHub Projects) assigned to you.
#### 2. Branching Strategy

Never push directly to main. Create a new branch for every feature or fix:

- Feature: feature/feature-name (e.g., feature/login-page)
- Bugfix: fix/bug-name (e.g., fix/map-rendering)

```bash
git checkout -b feature/my-new-feature
```

### 3. Commit Messages

Write clear, descriptive commit messages.

```bash
git commit -m "Added user authentication middleware"
```

### 4. Pull Requests (PR)

1. Push your branch to GitHub: git push origin feature/my-new-feature
2. Open a Pull Request against the main branch.
3. Request a code review from at least one other team member.
4. Once approved, merge the PR.

## Documentation

Detailed project documentation is available in the `/doc` folder.

The Sprint 1 documentation includes the following files:

- **RPM.md** – Release Planning Meeting document describing the release goal, scope of the project, and meeting participants.
- **SR1.md** – Sprint report describing the progress and deliverables completed during Sprint 1.
- **api.md** – API documentation listing the available backend endpoints and how they are used.
- **backend.md** – Backend architecture, server setup, and route structure.
- **database.md** – Database schema and model description implemented using Prisma ORM.
- **frontend.md** – Frontend architecture and folder structure of the Next.js application.
- **system-design.md** – System design document including architecture description and CRC cards.
- **standups.md** – Sprint standup updates documenting team progress and blockers.
- **sprint1.md** – Overview of the Sprint 1 work and deliverables.
- **sprint1_rubric.md** – Sprint 1 evaluation rubric used for grading.

The Sprint 2 documentation includes the following files:

- **PB.md** – Updated Product Backlog including refined and newly added user stories for upcoming work.  
- **SR1.md** – Sprint 1 Retrospective documenting team reflections, improvements, and lessons learned.  
- **sprint2.md** – Sprint 2 planning document outlining sprint goals, selected user stories, and task breakdown.  
- **standups.md** – Standup logs capturing team progress, commitments, and blockers throughout the sprint.  
- **backend.md** – Updates to backend architecture, including new routes, services, or logic implemented in Sprint 2.  
- **frontend.md** – Frontend updates including new components, pages, and UI improvements.  
- **database.md** – Changes and updates to the database schema and models.  
- **Burndown Chart.pdf** – Burndown chart visualizing sprint progress, velocity, and comparison with planned work.  
- **schedule.md** – Description and analysis of task dependencies and sprint scheduling.  
- **schedule.pdf** – Network diagram illustrating task dependencies and the critical path for the sprint.  
- **sprint2_rubric.md** – Sprint 2 evaluation rubric outlining grading criteria.

The Sprint 3 documentation includes the following files:

- **PB.md** – Updated Product Backlog including refined and newly added user stories for upcoming work.  
- **SR2.md** – Sprint 2 Retrospective documenting team reflections, improvements, and lessons learned.  
- **sprint3.md** – Sprint 3 planning document outlining sprint goals, selected user stories, and task breakdown.  
- **standups.md** – Standup logs capturing team progress, commitments, and blockers throughout the sprint.  
- **backend.md** – Updates to backend architecture, including new routes, services, or logic implemented in Sprint 3.  
- **frontend.md** – Frontend updates including new components, pages, and UI improvements.  
- **database.md** – Changes and updates to the database schema and models.  
- **Burndown Chart.pdf** – Burndown chart visualizing sprint progress, velocity, and comparison with planned work.  
- **schedule.md** – Description and analysis of task dependencies and sprint scheduling.  
- **schedule.pdf** – Network diagram illustrating task dependencies and the critical path for the sprint.  
- **sprint3_rubric.md** – Sprint 3 evaluation rubric outlining grading criteria.

All documentation is written in **Markdown format** so it can be easily viewed directly on GitHub.
<!-- Project Documents

For detailed information regarding the project planning and architecture, please refer to the following documents:

    Summary & Objectives – Overview of users, scenarios, and design principles.
    Product Backlog – User stories and feature prioritization for Release 1.
    Competition Analysis – Analysis of market competitors.
    Personas – Detailed profiles of our target users.
    Process – Team roles, meeting schedules, and decision-making framework.
    Definition of Done – Criteria for completing user stories.
-->
