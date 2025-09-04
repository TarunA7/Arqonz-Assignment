# DNX MERN App

A full-stack MERN application replicating the **Overview** and **Mentors** pages.

## 🚀 Tech Stack
- **MongoDB** – Database
- **Express.js** – Backend Framework
- **React.js (with TailwindCSS)** – Frontend UI
- **Node.js** – Runtime

## 📂 Project Structure
```
dnx-mern-app/
├── server/        # Backend (Express + MongoDB)
│   ├── src/
│   │   ├── models/      # Mongoose models (User, Mentor, Task)
│   │   ├── routes/      # API routes
│   │   ├── middleware/  # Auth middleware
│   │   └── app.js       # Main server
│   └── package.json
├── client/        # Frontend (React + Tailwind)
│   ├── src/
│   │   ├── pages/       # Overview & Mentors pages
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## ⚙️ Setup Instructions

### 1️⃣ Backend
```bash
cd server
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm install
npm run dev
```
API runs at **http://localhost:4000**

### 2️⃣ Frontend
```bash
cd client
npm install
npm start
```
App runs at **http://localhost:3000**

### 3️⃣ Authentication
- Register: `POST /api/auth/register`
- Login: `POST /api/auth/login` (returns JWT)
- Protected routes require `Authorization: Bearer <token>` header

### 4️⃣ Features
- 📊 **Overview Page** → Displays tasks progress
- 👨‍🏫 **Mentors Page** → List of mentors with rating & bio
- 🔑 **Auth Ready** → JWT-based login/register API

---
