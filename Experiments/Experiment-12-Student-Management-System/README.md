# Experiment 12 — Student Management System (Full-Stack)

## Aim
Build, containerize, and prepare for Render deployment a complete **Student Management System (SMS)** using **React**, **Express.js**, **MongoDB**, and **Mongoose**.

## Technologies Used
- **Frontend:** React 19, Vite, Responsive CSS
- **Backend:** Node.js, Express 5, Mongoose 8, CORS, `dotenv`
- **Database:** MongoDB 8 (local, Docker container, or MongoDB Atlas)
- **Containerization:** Docker, Docker Compose, Nginx
- **Deployment Target:** Render (`render.yaml` Blueprint)

## Folder Structure
```text
Experiment-12-Student-Management-System/
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── middleware/errorHandler.js
│   │   ├── models/Student.js
│   │   ├── routes/studentRoutes.js
│   │   └── server.js
│   ├── .dockerignore
│   ├── .env.example
│   ├── Dockerfile
│   ├── package.json
│   └── test.js
├── frontend/
│   ├── src/
│   │   ├── api/studentApi.js
│   │   ├── components/
│   │   │   ├── StatsBar.jsx
│   │   │   ├── StudentForm.jsx
│   │   │   └── StudentTable.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .dockerignore
│   ├── .env.example
│   ├── Dockerfile
│   ├── index.html
│   ├── nginx.conf
│   ├── package.json
│   └── vite.config.js
├── docker-compose.yml
├── render.yaml
└── README.md
```

## Features
- Add new students with validation (`name`, `rollNumber`, `email`, `age`, `course`, `semester`, `status`)
- View all students with live summary statistics (Total, Active, Average Age, Programs)
- Search by name, roll number, email, or course and filter by program
- Edit/update existing student details
- Delete students with confirmation
- Responsive layout across desktop, tablet, and mobile viewports

## Installation & Local Execution

### 1. Start the Backend
```bash
cd Experiment-12-Student-Management-System/backend
npm install
cp .env.example .env
npm start
# Runs at http://localhost:5000
```

Run backend integration tests (requires local MongoDB):
```bash
npm test
```

### 2. Start the Frontend
```bash
cd Experiment-12-Student-Management-System/frontend
npm install
cp .env.example .env
npm run dev
# Runs at http://localhost:5173 (proxies /api to localhost:5000)
```

Production build check:
```bash
npm run build
```

## Running with Docker Compose
```bash
cd Experiment-12-Student-Management-System
docker compose up --build -d
```
- Frontend (Nginx): `http://localhost:8080`
- Backend API: `http://localhost:5000/api/students`
- MongoDB persisted in named volume `sms_mongo_data`

Stop services:
```bash
docker compose down
```

## Render Deployment Instructions

> **Deployment Status:** Configuration files (`render.yaml` + `Dockerfile`s) are prepared and ready, but live deployment on Render has **not** been executed from this local environment because it requires your Render account and MongoDB Atlas URI.

1. Create a free MongoDB Atlas cluster and copy its `mongodb+srv://...` connection string (never commit it to Git).
2. Sign in to [Render](https://render.com/), choose **New → Blueprint**, and connect `https://github.com/ConnectRajnishKumar/Backend_FSD_semIII.git`.
3. Render detects `Experiments/Experiment-12-Student-Management-System/render.yaml` and creates:
   - `fsd-sms-backend` (Docker Web Service)
   - `fsd-sms-frontend` (Static Site from `dist/`)
4. Set environment variables in the Render dashboard:
   - Backend: `MONGODB_URI` (your Atlas URI), `CLIENT_ORIGIN` (your frontend Render URL)
   - Frontend: `VITE_API_URL` (`https://<backend-service>.onrender.com/api`)
5. Trigger deploy and verify `GET https://<backend-service>.onrender.com/api/health`.

## Important Concepts Learned
- Full-stack MERN architecture with decoupled frontend and backend
- MongoDB aggregation pipelines (`$group`, `$avg`, `$addToSet`) for dashboard statistics
- Multi-stage Docker builds (Node builder → Nginx static server) with `/api` reverse proxying
- Infrastructure-as-code deployment using `render.yaml` Blueprints
