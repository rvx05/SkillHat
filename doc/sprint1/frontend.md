# Frontend Documentation

## Overview

The frontend of the SkillHat system is built using **Next.js**, a React-based framework used for building modern web applications.

The frontend is responsible for displaying the user interface, handling user interactions, and communicating with the backend server through API requests.

---

# Technologies Used

- **Next.js**
- **React**
- **TypeScript**
- **Axios**
- **CSS**

---

# Frontend Folder Structure

```
frontend/
│
├── app/
│   ├── components/
│   ├── dashboard/
│   ├── landing/
│   ├── login/
│   ├── pages/
│   ├── register/
│   ├── verify-worker/
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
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


# Folder Explanation

## app/

The `app` folder contains the main application pages and UI components used in the SkillHat frontend.

---

# components/

The `components` folder contains reusable React components used in different pages of the application.

### Files

**CredentialForm.tsx**

Handles user credential input such as email and password.

**CustomerRegistration.tsx**

Handles registration logic for customers creating accounts.

**WorkerRegistration.tsx**

Handles registration for workers who want to provide services on the platform.

**FileUpload.tsx**

Allows workers to upload certification or verification documents.

---

# dashboard/

Contains the dashboard page that users see after logging into the system.

**page.tsx**

Displays the main dashboard interface.

---

# landing/

Contains the landing page of the application.

**page.tsx**

Displays the homepage that users see when they first visit the SkillHat website.

---

# login/

Contains the login page where users can sign in to their account.

**page.tsx**

Handles user login functionality.

---

# register/

Contains the registration page for new users.

**page.tsx**

Handles user account creation.

---

# verify-worker/

Contains the page where workers submit documents for verification.

**page.tsx**

Handles worker verification submissions.

---

# pages/

Contains additional pages used within the application.

---

# globals.css

Defines global styles that apply to the entire frontend application.

---

# layout.tsx

Defines the overall layout structure of the application, such as shared headers or navigation elements.

---

# page.tsx

Defines the main root page of the application.

---

# public/

The `public` folder contains static assets used in the frontend.

### Files

- file.svg
- globe.svg
- next.svg
- skillhat_logo_v2.png
- vercel.svg
- window.svg

These files include icons, images, and graphics used in the interface.

---

# src/utils/

The `src/utils` folder contains utility functions used throughout the frontend application.

---

# api.ts

The `api.ts` file configures **Axios**, which is used to send HTTP requests from the frontend to the backend server.

### Base API URL

```
http://localhost:5000/api
```

### Axios Configuration

Axios is configured with:

- Base API URL
- JSON request headers
- Automatic authentication token handling

---

# Authentication Handling

The application uses **JWT (JSON Web Token)** authentication.

After login, the backend sends a token which is stored in **localStorage**.

An Axios interceptor automatically attaches this token to API requests.

Example header:

```
Authorization: Bearer <token>
```

---

# Example API Requests from Frontend

The frontend sends requests such as:

```
POST /api/auth/register
POST /api/auth/login
GET /api/users/profile
PUT /api/users/profile
POST /api/users/verify
```

These requests are handled by the **Express.js backend server**.

---

# Frontend Responsibilities

The frontend is responsible for:

- Displaying the user interface
- Handling user input
- Sending API requests to the backend
- Displaying responses from the backend
- Managing page navigation
