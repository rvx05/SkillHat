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

The `app` folder contains the main pages and UI components of the Next.js application.

---

## components/

Contains reusable user interface components used across multiple pages.

Examples include:

- UI elements  
- Form components  
- Navigation components  

---

## dashboard/

Contains the dashboard page displayed to users after they log into the system.

---

## landing/

Contains the landing page of the SkillHat application.

This page is usually the first page users see when they visit the website.

---

## login/

Contains the login page where users enter their credentials to access their account.

---

## register/

Contains the registration page where new users can create an account.

---

## verify-worker/

Contains the page where workers can submit their certification documents for verification.

---

## pages/

Contains additional application pages used within the system.

---

## globals.css

Defines global CSS styles applied across the entire frontend application.

---

## layout.tsx

Defines the main layout structure for the application, such as shared navigation or page structure.

---

## page.tsx

Represents the main root page of the Next.js application.

---

# public/

The `public` folder contains static assets used by the frontend application.

These files are directly accessible by the browser.

### Files Included

```
file.svg
globe.svg
next.svg
skillhat_logo_v2.png
vercel.svg
window.svg
```

### Purpose

- **skillhat_logo_v2.png** – Main logo used in the SkillHat interface.
- **SVG files** – Used as icons or decorative graphics in the frontend.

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

After a user logs in, the backend sends a token which is stored in **localStorage**.

An Axios **request interceptor** automatically attaches the token to API requests.

Example request header:

```
Authorization: Bearer <token>
```

This allows the backend server to verify the user before processing protected API requests.

---

# Example API Requests from Frontend

The frontend sends API requests such as:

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
- Displaying responses returned from the backend
- Managing navigation between pages
