# 🧠 Job Management API

A backend API built with **Express.js**, **MongoDB**, and **JWT Authentication** to manage job listings and user interactions.  
It allows job seekers to register, log in, view available jobs, and apply for them, while admins can manage listings (create, update, or delete).

---

## 🚀 Features

### 👤 User
- Register and log in securely
- View all job listings
- Apply for a job (application stored in the database)
- Access protected routes using JWT authentication

### 🛠️ Admin
- Create, update, and delete job listings
- View all users and applications
- Protected admin-only routes via role-based access control

### 🔐 Authentication & Authorization
- JWT-based authentication
- Refresh tokens for session renewal
- Role-based access (`user` / `admin`)

---

## 🧰 Tech Stack
- **Backend:** Node.js, Express.js
- **Database:** MongoDB + Mongoose
- **Authentication:** JWT + Refresh Tokens + bcrypt
- **Environment Management:** dotenv

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/juneboy933/job-management-api.git