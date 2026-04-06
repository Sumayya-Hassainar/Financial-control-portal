# 💰 Finance Dashboard Backend

## 📌 Overview

This project is a backend system for a finance dashboard that manages financial records, user roles, and summary analytics.

The system is designed with a focus on:

* Clean architecture
* Role-based access control
* Scalable API design
* Reliable data handling

It provides APIs for managing financial transactions and generating aggregated insights for dashboards.

---

## 🚀 Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication
* Joi Validation

---

## 🧠 Architecture

The project follows a layered architecture:

* **Controllers** → Handle HTTP requests and responses
* **Services** → Business logic and data processing
* **Models** → Database schema definitions
* **Middleware** → Authentication and role-based access
* **Validators** → Input validation logic

This separation ensures maintainability and scalability.

---

## 👥 User Roles & Permissions

The system supports role-based access control:

| Role    | Permissions                          |
| ------- | ------------------------------------ |
| Viewer  | View records only                    |
| Analyst | View records + dashboard insights    |
| Admin   | Full access (CRUD + user management) |

---

## 🔐 Authentication

* Users can register and login
* JWT is used for authentication
* Token must be sent in headers:

Authorization: Bearer <token>

---

## 📊 Features

### 1. User Management

* Register user
* Login user
* Role assignment (admin controlled)

### 2. Financial Records

* Create records (admin only)
* View records (all users)
* Update/Delete records (admin only)
* Filtering support

### 3. Dashboard APIs

* Total income
* Total expenses
* Net balance
* Category-wise aggregation
* Monthly trends

---

## 📦 API Endpoints

### 🔑 Auth

* POST /api/auth/register
* POST /api/auth/login

### 💰 Records

* GET /api/records
* POST /api/records (admin only)
* PUT /api/records/:id (admin only)
* DELETE /api/records/:id (admin only)

### 📊 Dashboard

* GET /api/dashboard (analyst, admin)

---

## ⚙️ Setup Instructions

### 1. Clone repository

```bash
git clone <your-repo-link>
cd finance-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment

Create `.env` file:

```
MONGO_URI=mongodb://localhost:27017/finance
JWT_SECRET=your_secret_key
```

### 4. Run server

```bash
npm start
```

Server runs at:

```
http://localhost:5000
```

---

## 🧪 Example Request

### Create Record (Admin)

```json
POST /api/records

{
  "amount": 500,
  "type": "income",
  "category": "salary",
  "date": "2025-01-01",
  "notes": "Monthly salary"
}
```

---

## ❗ Validation & Error Handling

* Joi is used for input validation
* Centralized error handler
* Proper HTTP status codes used

---

## 📈 Design Decisions

* MongoDB chosen for flexible schema and aggregation
* JWT used for stateless authentication
* Middleware used for role enforcement
* Aggregation pipelines used for dashboard analytics

---

## ⚠️ Assumptions

* Only admins can modify financial data
* Analysts can access aggregated insights
* Viewers have read-only access
* No frontend included (API-focused project)

---

## ⭐ Possible Enhancements

* Pagination & search filters
* Soft delete functionality
* Rate limiting
* Unit & integration testing
* API documentation (Swagger)

---

## 👨‍💻 Author

SUMAYYA HASSAINAR

---

## 📌 Final Note

This project focuses on backend design, clarity, and maintainability rather than unnecessary complexity. The goal is to demonstrate strong backend fundamentals and structured thinking.
