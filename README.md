# Finance Tracker Backend

Backend API for Finance Tracker Web Application built with Node.js, Express.js, and MongoDB.

## Features

- Signup API
- Signin API
- Forgot Password API
- OTP Verification API
- Change Password API
- JWT Authentication
- Protected Routes
- Add Transaction API
- Get Transactions API
- Filter / Sort / Pagination
- Profile API

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt / bcryptjs
- Nodemailer
- dotenv
- cors

## Installation

```bash
git clone <your-backend-repo-url>
cd backend
npm install
npm start

Environment Variables:

Create .env file:

PORT=5000
MONGO_URI=your_mongodb_url
JWT_SECRET=your_secret
EMAIL_USER=your_email
EMAIL_PASS=your_app_password

API Routes:
Auth Routes
POST /api/auth/signup
POST /api/auth/signin
POST /api/auth/forgot-password
POST /api/auth/verify-otp
POST /api/auth/change-password
POST /api/auth/send-signup-otp

Transaction Routes
POST /api/transactions
GET /api/transactions
User Routes
GET /api/user/profile

## Live API

Backend Live URL:
https://finance-tracker-web-application-backend.onrender.com