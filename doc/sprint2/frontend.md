# Frontend Documentation – TaskPilot

## Overview
The TaskPilot frontend is developed using **Next.js (App Router)** with **TypeScript**. It provides a modular and scalable interface for managing service requests, job tracking, scheduling, and worker interactions.

The frontend communicates with the backend using REST APIs and handles authentication using JWT tokens.

---

## Technologies Used

- Framework: Next.js (App Router)
- Language: TypeScript
- Styling: CSS (globals.css)
- State Management: React Hooks
- API Communication: Fetch API
- Maps: Leaflet (Map component)

---

## Project Structure

```
frontend/
├── app/
│ ├── components/
│ │ ├── CredentialForm.tsx
│ │ ├── CustomerRegistration.tsx
│ │ ├── WorkerRegistration.tsx
│ │ ├── FileUpload.tsx
│ │ ├── Map.tsx
│ │ ├── NotificationBell.tsx
│ │ ├── StatusBadge.tsx
│ │
│ ├── dashboard/
│ │ └── page.tsx
│ │
│ ├── landing/
│ │
│ ├── login/
│ │
│ ├── register/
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
│ ├── globals.css
│
├── public/
├── package.json
```

---

## Component-Level Design

### CredentialForm.tsx
- Handles login form input
- Validates credentials
- Sends authentication requests

### CustomerRegistration.tsx
- Allows customer account creation
- Collects user details and sends to backend

### WorkerRegistration.tsx
- Handles worker registration
- Includes additional fields (role-specific)

### FileUpload.tsx
- Used for uploading files (e.g., verification documents)

### Map.tsx (SH-7)
- Integrates Leaflet map
- Allows users to:
  - Click to drop a pin
  - Automatically set latitude & longitude

### NotificationBell.tsx (SH-12)
- Displays notifications/reminders
- Fetches data from `/api/notifications`

### StatusBadge.tsx (SH-10)
- Displays job status visually
- Color-coded:
  - PENDING
  - ASSIGNED
  - IN_PROGRESS
  - COMPLETED

---

## Page-Level Features

### Dashboard (`/dashboard`)
- Displays overview of:
  - Active jobs
  - Notifications
  - Quick navigation
- Integrates NotificationBell

---

### Login (`/login`)
- Uses CredentialForm
- Sends login request
- Stores JWT token

---

### Register (`/register`)
- Uses:
  - CustomerRegistration
  - WorkerRegistration
- Handles role-based signup

---

### Profile Edit (`/profile/edit`) – SH-6
- Update user information
- Manage availability
- Sends:
  - `PUT /profile`

---

### Service Request Creation (`/service-requests/new`) – SH-7
- Form for:
  - Category
  - Description
  - Location
- Uses Map component
- Sends:
  - `POST /api/service-requests`

---

### My Jobs (`/my-jobs`) – SH-10
- Displays:
  - Customer jobs
  - Job status updates
- Fix implemented:
  - Upcoming jobs visibility bug resolved

---

### Worker Jobs (`/worker/jobs`) – SH-8, SH-11
- Workers can:
  - View nearby jobs
  - Accept jobs
  - View scheduled jobs

---

### Verify Worker (`/verify-worker`) – SH-6
- Handles worker verification process
- Restricts access based on role

---

## API Integration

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

## State Management

- Uses React Hooks:
  - `useState`
  - `useEffect`
- Manages:
  - Form inputs
  - API responses
  - UI state updates

---

## Error Handling

- Form validation:
  - Missing fields → error message
- API responses:
  - 400 → Bad Request
  - 403 → Forbidden (role issues)
  - 500 → Server error
- UI feedback:
  - Alerts and validation messages

---

## Security

- JWT-based authentication
- Protected routes
- Role-based access:
  - Customer
  - Worker

---

## Performance Considerations

- Component-based architecture
- Efficient API usage
- Minimal re-renders
- Modular file structure

---

## Feature Mapping (Trello → Frontend)

| Story | Feature |
|------|--------|
| SH-6 | Profile edit + Worker verification |
| SH-7 | Service request + Map integration |
| SH-8 | Job acceptance |
| SH-10 | Job status updates |
| SH-11 | Scheduled jobs |
| SH-12 | Notifications system |

---

## Future Improvements

- Global state management (Redux / Context API)
- Real-time updates using WebSockets
- UI/UX improvements
- Notification enhancements

---

## Conclusion

The TaskPilot frontend follows a modular and scalable architecture using Next.js App Router.
