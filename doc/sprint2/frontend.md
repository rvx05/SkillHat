# Frontend System Design – TaskPilot

## 1. Overview

The TaskPilot frontend is a web-based user interface built using **Next.js (App Router)** and **TypeScript**. It enables users to manage service requests, track job progress, interact with workers, and receive automated notifications.

The system follows a **client-server architecture**, where the frontend communicates with backend services via REST APIs secured with JWT authentication.

Sprint 2 extends the frontend with advanced features such as:
- Service request creation with map integration
- Job status tracking
- Scheduled jobs display
- Automated notifications
- Worker verification

---

## 2. Technologies Used

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** CSS (globals.css)
- **State Management:** React Hooks (useState, useEffect)
- **API Communication:** Fetch API
- **Map Integration:** Leaflet (Map.tsx)

---

## 3. Frontend Architecture

The frontend follows a **component-based architecture** using Next.js App Router:

- **Pages (Routing Layer):** Handles navigation and page rendering
- **Components (UI Layer):** Reusable UI elements
- **API Interaction Layer:** Handles communication with backend
- **State Layer:** Manages UI state using React hooks

---

## 4. Project Structure
```

frontend/
├── app/
│   ├── components/
│   ├── dashboard/
│   ├── landing/
│   ├── login/
│   ├── my-jobs/
│   ├── pages/
│   ├── profile/edit
│   ├── register/
│   ├── service-request/new
│   ├── verify-worker/
│   ├── worker/jobs
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│ │
│ ├── dashboard/
│ │ └── page.tsx
│ │
│ ├── landing/
│ │ └── page.tsx
│ │
│ ├── login/
│ │ └── page.tsx
│ │
│ ├── register/
│ │ └── page.tsx
│ │
│ ├── profile/
│ │ └── edit/
│ │ └── page.tsx
│ │
│ ├── my-jobs/
│ │ └── page.tsx
│ │
│ ├── service-requests/
│ │ └── new/
│ │ └── page.tsx
│ │
│ ├── verify-worker/
│ │ └── page.tsx
│ │
│ ├── worker/
│ │ └── jobs/
│ │ └── page.tsx
│ │
│ ├── layout.tsx
│ ├── page.tsx
│ │ └── page.tsx
│ │
│ ├── globals.css
│
├── public/
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── skillhat_logo_v2.png
│   ├── vercel.svg
│   └── window.svg
│
├── src/utils/
│   └── api.ts
│       
│
├── README.md
├── package.json
├── package-lock.json
├── next.config.ts
├── tsconfig.json
├── eslint.config.mjs
├── postcss.config.mjs
└── .gitignore
```

---

## Folder Explanation

### app/
The `app/` folder contains all pages and UI components using the Next.js App Router.

---

### components/
Contains reusable React components used across multiple pages.

#### Files

**CredentialForm.tsx**  
Handles user credential input such as email and password.

**CustomerRegistration.tsx**  
Handles registration logic for customers.

**WorkerRegistration.tsx**  
Handles worker registration for service providers.

**FileUpload.tsx**  
Allows users to upload documents (e.g., verification files).

**Map.tsx**  
Provides location tracking and map-based input.

**NotificationBell.tsx**  
Displays notifications and reminders.

**StatusBadge.tsx**  
Displays job status (e.g., pending, completed).

---

### dashboard/
Contains the dashboard page displayed after login.

**page.tsx**  
Displays user overview, notifications, and system activity.

---

### landing/
Contains the landing (home) page.

**page.tsx**  
Displays the first screen users see when visiting the application.

---

### login/
Contains the login page.

**page.tsx**  
Handles user authentication.

---

### register/
Contains the registration page.

**page.tsx**  
Handles account creation for both customers and workers.

---

### profile/edit/
Contains profile editing functionality.

**page.tsx**  
Allows users to update their personal details.

---

### my-jobs/
Contains job tracking functionality.

**page.tsx**  
Displays upcoming and completed jobs.

---

### service-requests/new/
Handles creation of new service requests.

**page.tsx**  
Allows users to create and schedule service requests.

---

### verify-worker/
Handles worker verification.

**page.tsx**  
Allows workers to submit documents for approval.

---

### worker/jobs/
Contains worker job management.

**page.tsx**  
Displays jobs assigned to workers.

---

### pages/
Contains additional or supporting pages (if any).

---

### layout.tsx
Defines the global layout (navigation, headers, structure).

---

### page.tsx
Defines the root page of the application.

---

### globals.css
Contains global styling for the application.

---

## public/
Contains static assets such as images and icons.

### Files
- file.svg  
- globe.svg  
- next.svg  
- skillhat_logo_v2.png  
- vercel.svg  
- window.svg  

---

## src/utils/

Contains utility functions used across the application.

### api.ts
Configures Axios for API communication with the backend.

---

## Base API URL


http://localhost:5000/api


---

## Axios Configuration

Axios is configured with:
- Base API URL
- JSON request headers
- Automatic token attachment

---

## Authentication Handling

The application uses **JWT (JSON Web Token)** authentication.

- After login, a token is stored in `localStorage`
- Axios interceptor attaches the token to every request

### Example Header


Authorization: Bearer <token>


---

## Example API Requests

The frontend communicates with backend endpoints such as:

- POST /api/auth/register  
- POST /api/auth/login  
- GET /api/users/profile  
- PUT /api/users/profile  
- POST /api/users/verify  

---

## Frontend Responsibilities

The frontend is responsible for:

- Rendering the user interface  
- Handling user inputs  
- Managing page navigation  
- Sending API requests to backend  
- Displaying responses and data  

---

## Summary

The SkillHat frontend is a modular and scalable application built using Next.js. It follows a component-based architecture and integrates seamlessly with the backend through REST APIs, ensuring efficient user interaction and data handling.
