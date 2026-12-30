# Assignment 05 – Final MERN Stack Project (Student Management System)

## 1. Assignment Number
Assignment 05

## 2. Assignment Title
CampusSMS – Full-Stack Student Management System (MERN Stack)

## 3. Aim and Objective
Build, test, containerize, and prepare for cloud deployment a complete MERN stack (MongoDB, Express.js, React.js, Node.js) Student Management System supporting dashboard analytics, adding, viewing, searching, filtering, editing, and deleting student records with persistent MongoDB storage.

## 4. Technologies Used
- **Database**: MongoDB (local or MongoDB Atlas) & Mongoose (`^8.9.5`)
- **Backend**: Node.js, Express.js (`^4.21.2`), CORS, dotenv
- **Frontend**: React 19, Vite (`^6.0.7`), CSS3
- **DevOps / Deployment**: Docker, Docker Compose, Nginx, Render Blueprint (`render.yaml`)
- **Testing**: Node.js built-in test runner (`node:test`)

## 5. Required Dependencies
Backend (`backend/package.json`): `express`, `mongoose`, `cors`, `dotenv`
Frontend (`frontend/package.json`): `react`, `react-dom`, `vite`, `@vitejs/plugin-react`

## 6. Folder Structure
```text
Assignment-05-Final-MERN-Project/
├── backend/
│   ├── config/db.js
│   ├── controllers/studentController.js
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   ├── requestLogger.js
│   │   └── validateStudent.js
│   ├── models/Student.js
│   ├── routes/
│   │   ├── healthRoutes.js
│   │   └── studentRoutes.js
│   ├── scripts/seedStudents.js
│   ├── tests/studentManagement.test.js
│   ├── .dockerignore
│   ├── .env.example
│   ├── Dockerfile
│   ├── package.json
│   ├── README.md
│   └── server.js
├── frontend/
│   ├── public/favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── ConfirmModal.jsx
│   │   │   ├── DashboardView.jsx
│   │   │   ├── SearchFilterBar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── StatsCards.jsx
│   │   │   ├── StudentForm.jsx
│   │   │   ├── StudentTable.jsx
│   │   │   └── Toast.jsx
│   │   ├── constants/academics.js
│   │   ├── services/api.js
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .dockerignore
│   ├── .env.example
│   ├── Dockerfile
│   ├── index.html
│   ├── nginx.conf
│   ├── package.json
│   ├── README.md
│   └── vite.config.js
├── .env.example
├── docker-compose.yml
├── render.yaml
└── README.md
```

## 7. Installation Steps
```bash
# Backend
cd Assignments/Assignment-05-Final-MERN-Project/backend
npm install
cp .env.example .env

# Frontend
cd ../frontend
npm install
cp .env.example .env
```

## 8. Execution Commands
Local development:
```bash
# Terminal 1 – Backend API (http://localhost:5000)
cd Assignments/Assignment-05-Final-MERN-Project/backend
npm run seed   # Optional: inserts 5 sample demo students
npm start

# Terminal 2 – React Frontend (http://localhost:5173)
cd Assignments/Assignment-05-Final-MERN-Project/frontend
npm run dev
```

Docker Compose (MongoDB + Backend + Nginx Frontend):
```bash
cd Assignments/Assignment-05-Final-MERN-Project
docker compose up --build
# Frontend: http://localhost:3000 | Backend API: http://localhost:5000
```

## 9. Expected Output
- **Dashboard** displays total students, department count, active courses, average semester, department breakdown bars, and recently added students.
- **View Students** lists records with live search, department filter, semester filter, Edit, and Delete (with confirmation modal).
- **Add / Edit Student** validates all six required fields (`name`, `email`, `rollno`, `department`, `course`, `semester`) and persists changes to MongoDB.

## 10. Explanation of Important Code
- **`backend/models/Student.js`**: Defines the 6-field schema with unique email/roll number indexes, email format validation, and semester range checks (1–12).
- **`backend/controllers/studentController.js`**: Implements regex-escaped search, department/semester filtering, safe sorting, and MongoDB `$facet` aggregation for `/api/students/stats`.
- **`frontend/src/App.jsx`**: Orchestrates navigation between Dashboard, View Students, and Add/Edit Student views with debounced search, toast notifications, and delete confirmation.
- **`frontend/nginx.conf`**: Proxies `/api/` to the Express container and provides SPA fallback routing.

## 11. API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Server health & MongoDB state |
| `GET` | `/api/students/stats` | Aggregated counts, department breakdown, recent 5 |
| `GET` | `/api/students` | List/search/filter students (`search`, `department`, `semester`, `sort`) |
| `POST` | `/api/students` | Create new student |
| `GET` | `/api/students/:id` | Get student by ID |
| `PUT` | `/api/students/:id` | Update student by ID |
| `DELETE` | `/api/students/:id` | Delete student by ID |

## 12. Testing Instructions
```bash
# Backend integration tests (MongoDB required)
cd Assignments/Assignment-05-Final-MERN-Project/backend
npm test

# Frontend production build check
cd Assignments/Assignment-05-Final-MERN-Project/frontend
npm run build
```

## 13. Deployment Status & Render / MongoDB Atlas Guide
> **Live Deployment Status:** Deployment configuration (`render.yaml`, `Dockerfile`, `nginx.conf`, `docker-compose.yml`) is prepared and ready, **not yet deployed to a live URL** because MongoDB Atlas and Render account credentials are not configured in this environment.

To deploy live:
1. Create a free MongoDB Atlas cluster, add a database user, allow network access (`0.0.0.0/0` or Render egress IPs), and copy the SRV connection string.
2. Connect the GitHub repository (`https://github.com/ConnectRajnishKumar/Backend_FSD_semIII`) in Render and deploy via **Blueprint** (`Assignments/Assignment-05-Final-MERN-Project/render.yaml`).
3. Set `MONGO_URI` and `CLIENT_ORIGIN` on `sms-final-backend`.
4. Set `VITE_API_URL` on `sms-final-frontend` to the backend's live Render URL and trigger a redeploy.
5. Verify `/api/health` returns `{ "status": "ok", "database": "connected" }`, then test Add/Search/Edit/Delete on the live frontend URL and record the live URL here.

## 14. Screenshots
Add screenshots before submission:
- `docs/dashboard.png`
- `docs/students-directory.png`
- `docs/add-edit-form.png`
- `docs/live-deployment.png`
