# Experiment 09 — Student REST API (Express + MongoDB + Mongoose)

## Aim
Build a production-style RESTful API for managing students using Express.js, MongoDB, and Mongoose with schema validation, centralized error handling, and automated integration tests.

## Technologies Used
- Node.js (v18+)
- Express.js
- MongoDB & Mongoose ODM
- `cors` & `dotenv`

## Folder Structure
```text
Experiment-09-Student-REST-API/
├── config/
│   └── db.js
├── middleware/
│   └── errorHandler.js
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── .env.example
├── package.json
├── requests.http
├── server.js
├── test.js
└── README.md
```

## Installation Instructions
```bash
cd Experiment-09-Student-REST-API
npm install
cp .env.example .env
```

## Execution Commands
```bash
# Start server on http://localhost:3009
npm start

# Run with Node.js watch mode
npm run dev

# Run end-to-end tests (requires running MongoDB)
npm test
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/health` | Service health check |
| `POST` | `/students` | Add a new student |
| `GET` | `/students` | Get all students (supports `?minAge=` & `?search=`) |
| `GET` | `/students/:id` | Get a single student by MongoDB ID |
| `PUT` | `/students/:id` | Update a student by ID |
| `DELETE` | `/students/:id` | Delete a student by ID |

See [`requests.http`](./requests.http) for copy-pasteable HTTP requests compatible with VS Code REST Client and Postman.

## Expected Output
- Valid CRUD calls return `200`/`201` JSON payloads.
- Invalid IDs return `400`, missing records return `404`, and duplicate emails return `409`.
- `npm test` runs against an isolated temporary database (`studentDB_exp9_test`) and drops it after verification.

## Explanation of Implementation
- **Model (`models/Student.js`):** Enforces required fields, age bounds (`15–100`), email regex format, and uniqueness.
- **Routes (`routes/studentRoutes.js`):** Validates `ObjectId`, filters updatable fields to prevent mass assignment, and uses `runValidators: true` on updates.
- **Error Handler (`middleware/errorHandler.js`):** Normalizes `ValidationError`, `CastError`, duplicate key (`11000`), and JSON parse errors into clean JSON responses.

## Important Concepts Learned
- Layered Express architecture (`config/`, `models/`, `routes/`, `middleware/`)
- Mongoose schemas, validation, and timestamps
- Safe REST API error handling and status codes
- Automated end-to-end testing against MongoDB
