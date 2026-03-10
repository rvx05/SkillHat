
# Standup Logs



--------------------------------------------------

SPRINT 1

Standup 1
Date: February 28, 2026

1. What did you work on since the last standup?

Since the previous meeting the team worked on setting up the backend database structure. 
The Prisma schema was updated to include the main User model with fields such as email, password, fullName, role, and timestamps. 
The team also created a Role enum with three possible values: CUSTOMER, WORKER, and ADMIN. 
Additionally, an isVerified field was added to the User model with a default value of false to support account verification for worker accounts.

2. What do you commit to next?

Next the team will begin implementing the authentication system for the backend. 
This includes creating the user registration endpoint and installing the necessary libraries for password hashing and authentication.

3. When do you think you'll be done?

The team plans to complete authentication setup by **March 4, 2026** including installing required libraries and creating the registration API endpoint.

4. Do you have any blockers?

The team does not currently have any blockers.

--------------------------------------------------

Standup 2
Date: March 3, 2026

1. What did you work on since the last standup?

The team implemented the initial authentication setup for the backend. 
The bcryptjs library was installed to securely hash user passwords before storing them in the database. 
The jsonwebtoken (JWT) library was also installed to support token-based authentication. 
Additionally, the team created the POST /api/auth/register endpoint to allow new users to register in the system.

2. What do you commit to next?

Next the team will update the registration logic to handle user roles properly and ensure that workers require verification before accessing worker features.

3. When do you think you'll be done?

The team expects to complete the updated registration logic by **March 8, 2026** including implementing role-based verification for worker accounts.

4. Do you have any blockers?

The team does not currently have any blockers.

--------------------------------------------------

Standup 3
Date: March 8, 2026

1. What did you work on since the last standup?

The team updated the registration logic in the backend. 
If a user registers with the role WORKER, the system automatically sets isVerified to false so that workers must be approved before using worker features. 
The team also verified that the register endpoint works correctly with the database and that passwords are securely stored using hashing.

2. What do you commit to next?

Next, the team will begin integrating the backend authentication system with the frontend and continue developing additional API endpoints.

3. When do you think you'll be done?

The team plans to start frontend integration by **March 9, 2026** beginning with the frontend project structure and layout setup and other things from sprint1.

4. Do you have any blockers?

The team does not currently have any blockers.


