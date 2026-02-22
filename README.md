🚀 Service Booking System – Backend

A Role-Based Service Booking System built using Node.js, Express, PostgreSQL, and JWT Authentication.

This backend supports Admin, Staff, and Customer roles with full booking management and dashboard statistics.

📌 Features
🔐 Authentication & Authorization

User Registration

Login with JWT

Role-based access control (Admin / Staff / Customer)

Protected routes using middleware

👤 Roles

Admin

Manage services

View dashboard statistics

Staff

View assigned appointments

Customer

Book appointments

View & cancel own appointments

🛠 Tech Stack

Node.js

Express.js

PostgreSQL

JWT (jsonwebtoken)

bcrypt

ES Modules

📂 Project Structure
backend/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   ├── serviceController.js
│   ├── appointmentController.js
│   └── adminController.js
│
├── routes/
│   ├── authRoutes.js
│   ├── serviceRoutes.js
│   ├── appointmentRoutes.js
│   └── adminRoutes.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
│
├── server.js
└── package.json
🗄 Database Tables

users

services

appointments

staff_services

All tables are created using SQL queries inside the project.

⚙️ Installation
1️⃣ Clone the repository
git clone https://github.com/your-username/service-booking-system.git
cd service-booking-system/backend
2️⃣ Install dependencies
npm install
3️⃣ Configure Environment Variables

Create a .env file:

PORT=3001
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_secret_key
4️⃣ Start the server
npm start

Server runs on:

http://localhost:3001
🔑 API Endpoints
🔐 Auth
Method	Endpoint	Description
POST	/api/auth/register	Register user
POST	/api/auth/login	Login user
🛠 Services
Method	Endpoint	Access
POST	/api/services	Admin
GET	/api/services	Public
GET	/api/services/:id	Public
PUT	/api/services/:id	Admin
DELETE	/api/services/:id	Admin
📅 Appointments
Method	Endpoint	Access
POST	/api/appointments	Customer
GET	/api/appointments/my	Customer
GET	/api/appointments/staff	Staff
PUT	/api/appointments/cancel/:id	Customer
📊 Admin Dashboard
Method	Endpoint	Access
GET	/api/admin/dashboard	Admin

Returns:

Total Users

Total Staff

Total Customers

Total Services

Total Appointments

Today's Appointments

Cancelled Appointments

🔒 Role-Based Middleware

protect → Verifies JWT token

authorizeRoles("admin") → Restricts route access

🧪 Testing

All APIs can be tested using:

Postman

Thunder Client

Use:

Authorization → Bearer Token → <JWT_TOKEN>
🎯 Key Functionalities

✔ JWT Authentication
✔ Role-Based Access Control
✔ CRUD Operations
✔ Booking Conflict Prevention
✔ Staff-Service Mapping
✔ Dashboard Aggregation Queries

🏁 Future Improvements

Input validation

Pagination

Swagger Documentation

Deployment

Payment Integration

Email Notification
