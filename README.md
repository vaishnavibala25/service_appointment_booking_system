🚀 Service Appointment Booking System – Backend

A comprehensive role-based service booking system built with **Node.js**, **Express**, **PostgreSQL**, and **JWT Authentication**. This backend enables Admin, Staff, and Customer roles with full appointment management and real-time dashboard analytics.

📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Authentication & Authorization](#authentication--authorization)
- [Testing](#testing)
- [Future Improvements](#future-improvements)


📌 Features

🔐 Authentication & Authorization
- ✅ User Registration with email validation
- ✅ Secure Login with JWT tokens
- ✅ Role-based access control (Admin / Staff / Customer)
- ✅ Protected routes using middleware
- ✅ Token refresh mechanism


👤 Role-Based Permissions

| Role | Capabilities |
|------|-------------|
| Admin| Manage services, View dashboard statistics, User management |
| Staff| View assigned appointments, Update appointment status |
| Customer| Book appointments, View own appointments, Cancel bookings |



🛠 Tech Stack

| Technology | Purpose |
|-----------|---------|
| Node.js | Runtime environment |
| Express.js | Web framework |
| PostgreSQL | Relational database |
| JWT (jsonwebtoken) | Authentication |
| bcrypt | Password hashing |
| ES Modules | Modern JavaScript |



📂 Project Structure


backend/
│
├── config/
│   └── db.js                    # Database configuration
│
├── controllers/
│   ├── authController.js        # Authentication logic
│   ├── serviceController.js     # Service management
│   ├── appointmentController.js # Appointment operations
│   └── adminController.js       # Admin dashboard
│
├── routes/
│   ├── authRoutes.js            # Auth endpoints
│   ├── serviceRoutes.js         # Service endpoints
│   ├── appointmentRoutes.js     # Appointment endpoints
│   └── adminRoutes.js           # Admin endpoints
│
├── middleware/
│   ├── authMiddleware.js        # JWT verification
│   └── roleMiddleware.js        # Role-based access control
│
├── .env                         # Environment variables
├── server.js                    # Entry point
└── package.json                 # Dependencies



🗄 Database Schema

Tables
- users - User accounts with roles
- services - Available services catalog
- appointments - Booking records
- staff_services - Staff-to-service mapping

All tables are automatically created using SQL queries within the project.


⚙️ Installation

Prerequisites
- Node.js (v14+)
- PostgreSQL (v12+)
- npm or yarn

Step-by-Step Setup

1️⃣ Clone the Repository
bash
git clone https://github.com/vaishnavibala25/service_appointment_booking_system.git
cd service_appointment_booking_system/backend

2️⃣ Install Dependencies
bash
npm install

3️⃣ Configure Environment Variables

Create a `.env` file in the root directory:
env
Server
PORT=5000
NODE_ENV=development

# Database
DATABASE_URL=postgresql://username:password@localhost:5432/service_booking

# Authentication
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d

# CORS
CORS_ORIGIN=http://localhost:5000

#### 4️⃣ Start the Server
bash
npm start

Server will run on: http://localhost:5000

🔑 API Endpoints

🔐 Authentication
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | ❌ No |
| POST | `/api/auth/login` | Login user | ❌ No |

 Register Request Example
json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secure_password",
  "role": "customer"
}


Login Request Example
json
{
  "email": "john@example.com",
  "password": "secure_password"
}




🛠 Services
| Method | Endpoint | Access Level | Description |
|--------|----------|--------------|-------------|
| POST | `/api/services` | Admin | Create new service |
| GET | `/api/services` | Public | Get all services |
| GET | `/api/services/:id` | Public | Get service details |
| PUT | `/api/services/:id` | Admin | Update service |
| DELETE | `/api/services/:id` | Admin | Delete service |



📅 Appointments
| Method | Endpoint | Access Level | Description |
|--------|----------|--------------|-------------|
| POST | `/api/appointments` | Customer | Book appointment |
| GET | `/api/appointments/my` | Customer | View own appointments |
| GET | `/api/appointments/staff` | Staff | View assigned appointments |
| PUT | `/api/appointments/cancel/:id` | Customer | Cancel appointment |


📊 Admin Dashboard
| Method | Endpoint | Access Level |
|--------|----------|--------------|
| GET | `/api/admin/dashboard` | Admin |

Dashboard Response
json
{
  "totalUsers": 150,
  "totalStaff": 25,
  "totalCustomers": 120,
  "totalServices": 8,
  "totalAppointments": 340,
  "todaysAppointments": 12,
  "cancelledAppointments": 5
}


🔒 Authentication & Authorization

Middleware Functions
`protect` Middleware
- Verifies JWT token from request headers
- Extracts user info from token
- Passes user data to next middleware

`authorizeRoles("role")` Middleware
- Checks if user has required role
- Restricts access to specific routes
- Returns 403 Forbidden if unauthorized

 Example Route Usage
javascript
router.delete(
  '/api/services/:id',
  protect,
  authorizeRoles('admin'),
  deleteService
);



🧪 Testing

Tools for API Testing
- Postman - Full-featured API client
- Thunder Client - VSCode extension
- cURL - Command-line tool

Authentication Header Setup
All protected endpoints require this header:

Authorization: Bearer <JWT_TOKEN>

Example Test with cURL
bash
curl -X GET http://localhost:3001/api/appointments/my \
  -H "Authorization: Bearer your_jwt_token_here"


🎯 Key Features Implemented

✅ JWT Authentication - Secure token-based authentication  
✅ Role-Based Access Control - Fine-grained permissions  
✅ CRUD Operations- Full data management capabilities  
✅ Booking Conflict Prevention - No double-bookings  
✅ Staff-Service Mapping- Assign services to staff  
✅ Dashboard Analytics - Real-time statistics & insights  


🏁 Future Enhancements

- [ ] Input validation & sanitization (Joi/Yup)
- [ ] Pagination & filtering
- [ ] Swagger/OpenAPI documentation
- [ ] Production deployment guide (Docker, AWS)
- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Email notifications (nodemailer)
- [ ] SMS reminders
- [ ] Real-time notifications (Socket.io)
- [ ] Rate limiting
- [ ] Comprehensive error logging
