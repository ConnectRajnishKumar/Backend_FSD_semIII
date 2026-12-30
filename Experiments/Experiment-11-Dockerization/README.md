# Experiment 11 — Dockerization (Node.js + MongoDB)

## Aim
Containerize a Node.js + Express + MongoDB application using a production-ready `Dockerfile` and `docker-compose.yml` with environment variables, health checks, and persistent storage.

## Technologies Used
- Docker & Docker Compose
- Node.js 22 (Alpine Linux image)
- Express.js
- MongoDB 8 & Mongoose
- `dotenv`

## Folder Structure
```text
Experiment-11-Dockerization/
├── src/
│   ├── models/
│   │   └── Student.js
│   └── server.js
├── .dockerignore
├── .env.example
├── Dockerfile
├── docker-compose.yml
├── package.json
├── test.js
└── README.md
```

## Installation Instructions

### Option A: Run with Docker Compose (recommended)
Requires Docker Desktop / Docker Engine with Compose plugin.

```bash
cd Experiment-11-Dockerization
docker compose up --build -d
```

### Option B: Run locally without Docker
```bash
cd Experiment-11-Dockerization
npm install
cp .env.example .env
npm start
```

## Execution Commands
```bash
# Build standalone image
docker build -t fsd-exp11-api:1.0 .

# Start Node.js API + MongoDB stack
docker compose up --build -d

# Check container status and logs
docker compose ps
docker compose logs -f api

# Stop containers (preserve data volume)
docker compose down

# Stop containers and remove database volume
docker compose down -v

# Run API integration test locally (requires local MongoDB)
npm test
```

## Environment Variables

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `3011` | HTTP port exposed by the API |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/studentDB_docker` | MongoDB connection string (`mongodb://mongo:27017/studentDB_docker` inside Compose) |
| `NODE_ENV` | `development` | Set to `production` in Docker |

## Expected Output
- `GET http://localhost:3011/health` returns `200 OK` with `{ "status": "ok", "database": "connected" }`.
- `POST /students`, `GET /students`, and `DELETE /students/:id` persist records across container restarts via the named volume `mongo_data`.

## Explanation of Implementation
- `Dockerfile` uses `node:22-alpine`, caches `npm ci --omit=dev` layers, runs as the non-root `node` user, and defines a built-in `HEALTHCHECK`.
- `docker-compose.yml` wires the `api` container to `mongo:8` with `condition: service_healthy` so the API starts only after MongoDB is ready.
- `src/server.js` binds to `0.0.0.0` (required inside containers) and handles `SIGTERM`/`SIGINT` for graceful shutdown.

## Important Concepts Learned
- Dockerfile layer caching and `.dockerignore`
- Running containers as a non-root user
- Service discovery via Docker Compose DNS (`mongo`)
- Persistent MongoDB data with named volumes
- Graceful shutdown and container health checks
