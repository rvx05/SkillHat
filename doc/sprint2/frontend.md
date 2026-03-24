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

## 5. Component Design

### CredentialForm.tsx
- Handles login input and validation
- Sends authentication requests to backend

### CustomerRegistration.tsx
- Allows customers to create accounts
- Sends user data to backend

### WorkerRegistration.tsx
- Handles worker-specific registration
- Includes role-based fields

### FileUpload.tsx
- Uploads files (e.g., verification documents)

### Map.tsx (SH-7)
- Leaflet-based map component
- Allows users to:
  - Drop pin on map
  - Automatically update latitude/longitude

### NotificationBell.tsx (SH-12)
- Displays notifications/reminders
- Fetches from `/api/notifications`

### StatusBadge.tsx (SH-10)
- Displays job status using color coding:
  - PENDING
  - ASSIGNED
  - IN_PROGRESS
  - COMPLETED

---

## 6. Page-Level Functionality

### Dashboard (`/dashboard`)
- Displays job summaries and notifications
- Integrates NotificationBell

---

### Authentication

#### Login (`/login`)
- Uses CredentialForm
- Stores JWT after login

#### Register (`/register`)
- Uses:
  - CustomerRegistration
  - WorkerRegistration

---

### Profile Management (`/profile/edit`) – SH-6
- Update profile and availability
- Connected to backend via PUT API

---

### Service Request (`/service-requests/new`) – SH-7
- Create service request
- Uses Map component
- Sends POST request to backend

---

### My Jobs (`/my-jobs`) – SH-10
- Displays customer jobs
- Shows real-time job status updates
- Bug fix: upcoming jobs visibility

---

### Worker Jobs (`/worker/jobs`) – SH-8, SH-11
- Workers can:
  - View nearby jobs
  - Accept jobs
  - View scheduled jobs

---

### Worker Verification (`/verify-worker`) – SH-6
- Ensures only verified workers access features

---

## 7. API Integration

| Feature | Endpoint |
|--------|--------|
| Create Request | POST /api/service-requests |
| Accept Job | PUT /api/service-requests/:id/accept |
| Nearby Jobs | GET /api/service-requests/nearby |
| Upcoming Jobs | GET /api/service-requests/upcoming |
| Update Status | PATCH /api/service-requests/:id/status |
| Notifications | GET /api/notifications |
| Profile Update | PUT /profile |

---

## 8. State Management

The frontend uses React Hooks:
- `useState` for managing component state
- `useEffect` for API calls and lifecycle events

---

## 9. Error Handling

- Form validation for required fields
- API error handling:
  - 400 → Invalid input
  - 403 → Unauthorized access
  - 500 → Server error
- Errors displayed to users via UI messages

---

## 10. Security

- JWT-based authentication
- Protected routes
- Role-based access:
  - Customer
  - Worker

---

## 11. Performance Considerations

- Component reuse
- Efficient API calls
- Modular structure
- Reduced unnecessary re-renders

---

## 12. Feature Mapping (Sprint 2)

| Story | Feature |
|------|--------|
| SH-6 | Profile edit + Worker verification |
| SH-7 | Service request + Map |
| SH-8 | Job acceptance |
| SH-10 | Job status updates |
| SH-11 | Scheduled jobs |
| SH-12 | Notifications |

---

## 13. Conclusion

The TaskPilot frontend is designed using a modular and scalable architecture. It integrates 
