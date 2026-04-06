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
### Data Flow:

User Action → UI Component → API Request → Backend → Response → UI Update

---

## 4. Key Features by Sprint

### Sprint 1
- User registration and login  
- Role-based authentication  
- Profile management  
- Worker verification  

---

### Sprint 2
- Create service requests  
- Map-based location selection  
- Instant job acceptance  
- Job status updates  
- Scheduled jobs  
- Notifications and reminders  

---

### Sprint 3
- Post-service rating system  
- Worker rating display  
- Job history with filters  
- Cancel job request  
- Delete account functionality  
- Dashboard overview widgets  

---

## 5. Core Components

### Map Component (Map.tsx)
- Allows users to select location using Leaflet map  
- Updates latitude and longitude dynamically  

---

### StatusBadge Component
- Displays job status using color-coded labels  
- Supports:
  - PENDING  
  - ASSIGNED  
  - IN_PROGRESS  
  - COMPLETED  

---

### NotificationBell Component
- Displays notifications and reminders  
- Shows unread notification count  

---

### StarRating Component (Sprint 3)
- Interactive 1–5 star rating UI  
- Used for submitting reviews  

---

### ReviewModal Component (Sprint 3)
- Popup for submitting ratings  
- Triggered automatically after job completion  

---

## 6. Pages and Routes

### Public Pages
- `/` → Landing page  
- `/login` → Login page  
- `/register` → Registration page  

---

### User Pages
- `/dashboard` → Main dashboard  
- `/my-jobs` → User job list  
- `/service-requests/new` → Create job  
- `/profile/edit` → Edit profile  

---

### Worker Pages
- `/worker/jobs` → Available jobs  
- `/verify-worker` → Verification page  

---

### Sprint 3 Pages
- `/dashboard/history` → Job history page  

---

## 7. API Communication

The frontend communicates with backend using REST APIs.

### Example APIs:
- POST /api/auth/login  
- POST /api/service-requests  
- GET /api/service-requests/upcoming  
- PUT /api/service-requests/:id/accept  
- PUT /api/service-requests/:id/cancel  
- POST /api/reviews  
- GET /api/dashboard  
- DELETE /api/users  

### Authentication:
- JWT token stored in localStorage  
- Attached to every request via headers  

Example:
Authorization: Bearer <token>


---

## 8. UI/UX Features

- Responsive design  
- Modal-based interactions (review, cancel, delete)  
- Skeleton loaders for better UX  
- Real-time UI updates after API actions  
- Error handling with user-friendly messages  

---

## 9. Error Handling

Frontend handles errors from backend:

- 400 Bad Request → Invalid input  
- 401 Unauthorized → Invalid credentials  
- 403 Forbidden → Access denied  
- 409 Conflict → Duplicate action (e.g., review twice)  

Errors are displayed using UI messages or modals.

---

## 10. Summary

The SkillHat frontend is a modern, scalable application built with Next.js and TypeScript.

It provides:

- Clean and interactive UI  
- Seamless backend integration  
- Support for full job lifecycle  
- Advanced features like ratings, dashboards, and notifications  

The architecture ensures maintainability, scalability, and a smooth user experience.