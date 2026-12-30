# Assignment 05 – Backend (Student Management System API)

Express.js + MongoDB + Mongoose REST API powering the CampusSMS final MERN project.

## Scripts
```bash
npm install
npm start       # Start Express server on PORT (default 5000)
npm run dev     # Start with watch mode
npm run seed    # Insert 5 clearly labeled sample student records (idempotent)
npm test        # Run automated integration tests against a separate test DB
```

## Endpoints
- `GET /api/health` – Service and MongoDB connection status
- `GET /api/students/stats` – Aggregated totals, department distribution, and recent students
- `GET /api/students` – List students (`?search=`, `?department=`, `?semester=`, `?sort=`)
- `POST /api/students` – Create student
- `GET /api/students/:id` – Get single student
- `PUT /api/students/:id` – Update student
- `DELETE /api/students/:id` – Delete student
