# FSD MERN Stack Assignments – Semester III

This directory contains all five completed Full Stack Development (MERN Stack) assignments along with documentation, automated tests, and deployment configurations. Previous coursework folders (`Assignment1/`, `Assignment4/`) and all `Experiments/` have been preserved untouched.

## Assignments Index

| # | Assignment | Stack | Folder & Documentation |
|---|------------|-------|------------------------|
| 01 | Student Registration Form | Express.js, MongoDB, Mongoose, HTML/CSS/JS | [Assignment-01-Student-Registration](./Assignment-01-Student-Registration/README.md) |
| 02 | RESTful API (Student CRUD) | Node.js, Express.js, MongoDB, Mongoose | [Assignment-02-Student-REST-API](./Assignment-02-Student-REST-API/README.md) |
| 03 | Basic GraphQL API | Express.js, GraphQL, express-graphql, GraphiQL | [Assignment-03-GraphQL-API](./Assignment-03-GraphQL-API/README.md) |
| 04 | FSD Notes Portal (Search & Download) | React 19, Vite, Express.js | [Assignment-04-FSD-Notes-Portal](./Assignment-04-FSD-Notes-Portal/README.md) |
| 05 | Final MERN Project – CampusSMS | MongoDB, Express.js, React 19, Node.js, Docker, Render | [Assignment-05-Final-MERN-Project](./Assignment-05-Final-MERN-Project/README.md) |

## Preserved Earlier Coursework
- [Assignment1](./Assignment1) – Earlier pure-Node HTTP student record prototype (preserved as-is).
- [Assignment4](./Assignment4) – Earlier Express + React product API coursework (preserved as-is).

## Quick Workspace Scripts
From the `Assignments/` directory (`package.json`):

```bash
# Assignment 01
npm run start:a1
npm run test:a1

# Assignment 02
npm run start:a2
npm run test:a2

# Assignment 03
npm run start:a3
npm run test:a3

# Assignment 04
npm run start:a4:backend
npm run start:a4:frontend
npm run test:a4:backend
npm run build:a4:frontend

# Assignment 05
npm run start:a5:backend
npm run start:a5:frontend
npm run test:a5:backend
npm run build:a5:frontend
```

## Notes on Sample Files & Deployment
- **Assignment 04 PDFs**: `backend/files/` contains clearly labeled valid PDF 1.4 placeholder documents generated via `scripts/generateSamplePdfs.js`. Replace them with actual course lecture PDFs before final submission.
- **Assignment 05 Live Deployment**: `render.yaml`, Dockerfiles, `nginx.conf`, and `docker-compose.yml` are ready for MongoDB Atlas + Render deployment. No live URL is claimed until deployed and verified with your Atlas/Render credentials.
- **Security**: `.gitignore` excludes `node_modules/`, `.env`, build outputs, and logs. Every app ships with `.env.example` templates instead of committed secrets.

## Repository
https://github.com/ConnectRajnishKumar/Backend_FSD_semIII
