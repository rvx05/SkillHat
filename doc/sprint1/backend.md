
# Backend Documentation

## Overview
The backend handles application logic, API requests, and database communication.

It is built by using Node.js and Express.js and uses Prisma ORM to interact with PostgreSQL database.

## Technologies Used
- Node.js
- Express.js
- Prisma ORM
- PostgreSQL

## Backend Folder Structure
```
backend/
├── prisma/
│   └── schema.prisma
│
├── index.js
├── prisma.config.ts
├── package.json
├── package-lock.json
└── .gitignore
```
## Folder Explanation

prisma/  
Contains the database schema and configuration for Prisma ORM.

schema.prisma  
Defines the database models used by the application.

index.js  
Main server entry point that starts the Express server and handles API requests.

prisma.config.ts  
Contains Prisma configuration settings.

package.json  
Defines project dependencies and scripts.

package-lock.json  
Locks dependency versions.

.gitignore  
Specifies files that Git should ignore.

## Server Example

The backend includes a basic route to confirm the server is running.

GET /

Response

{
 "message": "SkillHat Backend is working"
}

## Running the Backend

Navigate to the backend directory

cd backend

Install dependencies

npm install

Start the development server

npm run dev

Backend runs at

http://localhost:5000
