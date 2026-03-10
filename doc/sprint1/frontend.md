
# Frontend Documentation

## Overview
The SkillHat frontend is built by using Next.js with React and TypeScript. It provides user interface that allows the customers and the workers to interact with platform.

The frontend communicates with backend API to fetch the data, submit job requests, and display real-time updates.

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS

## Frontend Folder Structure
```
frontend/
│
├── app/
│   ├── pages/
│   ├── layout.tsx
│   ├── globals.css
│   └── favicon.ico
│
├── public/
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
│
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── eslint.config.mjs
└── tsconfig.json
```
## Important Files
### pages/
Contains the application routes and page components.

### layout.tsx
Defines the global layout used across all pages in the application.

### globals.css
Contains global styling rules for the application.

## Running the Frontend

Navigate to the frontend folder:

cd frontend

Install dependencies:

npm install

Start development server:

npm run dev

Frontend runs on:

http://localhost:3000
