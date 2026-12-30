# FSD Workshop-I — Semester III (25VA351)

A clean, modular, well-documented collection of all **12 practical experiments** for **B.Tech Semester III — Full Stack Development Workshop-I (`25VA351`)**.

Each experiment lives in its own standalone folder with source code, configuration, automated verification scripts where appropriate, and a detailed `README.md`.

---

## Experiment Index

| Exp. | Title | Key Technologies | Folder |
| ---: | --- | --- | --- |
| 01 | Node.js Events & Event Loop | Node.js (`events`) | [Experiment-01-Node-Events](./Experiment-01-Node-Events/README.md) |
| 02 | File System CRUD Operations | Node.js (`fs`, `fs/promises`, `path`) | [Experiment-02-File-System](./Experiment-02-File-System/README.md) |
| 03 | Basic HTTP Server | Node.js (`http`) | [Experiment-03-HTTP-Server](./Experiment-03-HTTP-Server/README.md) |
| 04 | GraphQL API | Node.js, Express, `graphql-http`, `graphql` | [Experiment-04-GraphQL-API](./Experiment-04-GraphQL-API/README.md) |
| 05 | HTTP Routing (GET, POST, PUT, DELETE) | Node.js (`http`, `url`) | [Experiment-05-HTTP-Routing](./Experiment-05-HTTP-Routing/README.md) |
| 06 | Express HTML Routes using `fs` | Node.js, Express, `fs`, HTML/CSS | [Experiment-06-Express-HTML-Routes](./Experiment-06-Express-HTML-Routes/README.md) |
| 07 | MongoDB Setup (`studentDB.students`) | MongoDB, Node.js, `mongodb` driver | [Experiment-07-MongoDB-Setup](./Experiment-07-MongoDB-Setup/README.md) |
| 08 | MongoDB CRUD Operations | MongoDB, Node.js, `mongodb` driver | [Experiment-08-MongoDB-CRUD](./Experiment-08-MongoDB-CRUD/README.md) |
| 09 | Student REST API | Express, MongoDB, Mongoose, `dotenv` | [Experiment-09-Student-REST-API](./Experiment-09-Student-REST-API/README.md) |
| 10 | GitHub Submission Standards | Git, GitHub, Markdown | [Experiment-10-GitHub-Submission](./Experiment-10-GitHub-Submission/README.md) |
| 11 | Dockerizing Node.js + MongoDB | Docker, Docker Compose, Express, Mongoose | [Experiment-11-Dockerization](./Experiment-11-Dockerization/README.md) |
| 12 | Student Management System (SMS) | React (Vite), Express, MongoDB, Mongoose, Docker, Render | [Experiment-12-Student-Management-System](./Experiment-12-Student-Management-System/README.md) |

---

## Technologies Used

- **Runtime:** Node.js (v18+ recommended; tested on Node v26)
- **Web Frameworks & APIs:** Core `http`, Express.js, GraphQL (`graphql-http` + `graphql`)
- **Database:** MongoDB (local or Atlas), Official MongoDB Node.js Driver, Mongoose ODM
- **Frontend:** React 19, Vite, Modern CSS (responsive design)
- **Containerization & Deployment:** Docker, Docker Compose, Render (`render.yaml` Blueprint)
- **Version Control:** Git & GitHub

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher & `npm`
- [Git](https://git-scm.com/)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) running locally on `mongodb://127.0.0.1:27017` **or** a MongoDB Atlas connection string
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (optional, required for running Experiments 11 & 12 inside containers)

---

## Quick Start

```bash
# Clone the repository
git clone https://github.com/ConnectRajnishKumar/Backend_FSD_semIII.git
cd Backend_FSD_semIII/Experiments

# Run a core Node.js experiment (no npm install required)
cd Experiment-01-Node-Events
node custom-event-emitter.js

# Run an experiment with dependencies (e.g., Experiment 09)
cd ../Experiment-09-Student-REST-API
npm install
cp .env.example .env
npm start
```

> **Security Note:** Never commit `.env` files, database passwords, or API keys. Every experiment that reads environment variables provides a `.env.example` template.

---

## Course Outcomes Covered

- **CO1:** Understand the architecture, core modules, and event-driven programming model of Node.js.
- **CO2:** Apply asynchronous programming and `fs` module operations for file handling.
- **CO3 & CO4:** Build web servers and routing using `http` and Express.js.
- **CO5:** Design, build, test, version-control, and prepare deployment for RESTful APIs using Node.js, Express, MongoDB, React, and Docker.

---

## Repository Structure

This folder sits inside the `Backend_FSD_semIII` repository alongside existing `Assignments/`, `Class Work/`, and `Projects/` folders. All existing coursework has been preserved untouched.
