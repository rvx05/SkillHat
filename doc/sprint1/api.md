## API Documentation

### Base URL

http://localhost:5000

---

### Health Check Endpoint

#### GET /

Returns a message confirming the backend server is running.

Request

GET /

Response

{
  "message": "SkillHat Backend is working"
}

---

### Authentication Endpoints

#### POST /api/auth/register

Registers a new user in the system.

Request Example

{
  "email": "user@email.com",
  "password": "password123",
  "fullName": "John Doe",
  "role": "WORKER"
}

Response

Returns a success message, JWT token, and user information.

---

#### POST /api/auth/login

Authenticates a user and returns a JWT token.

Request Example

{
  "email": "user@email.com",
  "password": "password123"
}

Response

Returns a JWT token and user information.

---

### User Profile Endpoints

These endpoints require authentication using a JWT token.

Example Header:

Authorization: Bearer <JWT_TOKEN>

---

#### GET /api/users/profile

Retrieves the profile information of the logged-in user.

Response Example

{
  "id": 1,
  "email": "user@email.com",
  "fullName": "John Doe",
  "role": "WORKER",
  "phone": "123456789",
  "bio": "Electrician"
}

---

#### PUT /api/users/profile

Updates the logged-in user's profile information.

Request Example

{
  "fullName": "John Smith",
  "phone": "987654321",
  "bio": "Certified electrician"
}

Response

Returns the updated user information.

---

### Worker Verification Endpoint

#### POST /api/users/verify

Allows workers to submit certification documents for verification.

Request Example

{
  "certificationUrl": "https://certificate-link.com"
}

Response

Returns a confirmation message indicating the verification request has been submitted.
