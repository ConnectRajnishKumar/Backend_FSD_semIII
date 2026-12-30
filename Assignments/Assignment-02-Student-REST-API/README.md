# Assignment 02 – RESTful API with Express and MongoDB (CRUD)

## 1. Assignment Number
Assignment 02

## 2. Assignment Title
RESTful API with Express.js and MongoDB (CRUD Operations on Student Records)

## 3. Aim and Objective
Design and implement a modular REST API using Node.js, Express.js, MongoDB, and Mongoose to perform Create, Read, Update, and Delete (CRUD) operations on student records with validation, error handling, and proper HTTP status codes.

## 4. Technologies Used
- Node.js
- Express.js (v4)
- MongoDB & Mongoose (v8)
- dotenv
- Node.js built-in test runner (`node:test`)

## 5. Required Dependencies
| Package | Version | Purpose |
|---------|---------|---------|
| `express` | `^4.21.2` | REST API routing and middleware |
| `mongoose` | `^8.9.5` | MongoDB schema, queries, and validation |
| `dotenv` | `^16.4.7` | Environment configuration |

## 6. Folder Structure
```text
Assignment-02-Student-REST-API/
├── config/
│   └── db.js                   # MongoDB connection setup
├── controllers/
│   └── studentController.js    # CRUD controller handlers
├── middleware/
│   ├── errorHandler.js         # Centralized 404 & error handler
│   └── validateStudent.js      # ObjectId & payload validation
├── models/
│   └── Student.js              # Student schema (name, email, rollno)
├── routes/
│   └── studentRoutes.js        # /students Express router
├── tests/
│   └── studentApi.test.js      # Automated CRUD integration tests
├── .env.example                # Environment variable template
├── package.json                # Project metadata & scripts
├── server.js                   # Express server entry point
└── README.md                   # Documentation
```

## 7. Installation Steps
1. Ensure MongoDB is running locally (`mongodb://127.0.0.1:27017/StudentDB`).
2. Move into this assignment directory:
   ```bash
   cd Assignments/Assignment-02-Student-REST-API
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Copy `.env.example` to `.env` if custom settings are required:
   ```bash
   cp .env.example .env
   ```

## 8. Execution Commands
```bash
# Start the API server
npm start

# Start with watch mode
npm run dev

# Execute automated CRUD integration tests
npm test
```

## 9. Expected Output
```text
MongoDB Connected: 127.0.0.1/StudentDB
API running on http://localhost:5000
```

## 10. Explanation of Important Code
- **`config/db.js`**: Connects Mongoose to `process.env.MONGO_URI` with strict querying enabled.
- **`models/Student.js`**: Defines `name`, `email` (unique, lowercased, regex checked), and `rollno` (unique positive integer) with timestamps.
- **`middleware/validateStudent.js`**: Validates MongoDB `ObjectId` format before database lookups and checks JSON payloads for both full (`POST`) and partial (`PUT`) updates.
- **`middleware/errorHandler.js`**: Translates malformed JSON (`400`), `CastError` (`400`), `ValidationError` (`400`), duplicate key errors (`409`), and unknown routes (`404`) into consistent JSON responses.
- **`controllers/studentController.js`** & **`routes/studentRoutes.js`**: Separates routing declarations from database logic for clean maintainability.

## 11. API Endpoints

| Method | Endpoint | Purpose | Success Status |
|--------|----------|---------|----------------|
| `POST` | `/students` | Add a new student | `201 Created` |
| `GET` | `/students` | Retrieve all students | `200 OK` |
| `GET` | `/students/:id` | Retrieve one student by ID | `200 OK` |
| `PUT` | `/students/:id` | Update a student by ID | `200 OK` |
| `DELETE` | `/students/:id` | Delete a student by ID | `200 OK` |
| `GET` | `/health` | Health check | `200 OK` |

### Example JSON Requests & Responses

**POST `/students`**
Request:
```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "rollno": 101
}
```
Response (`201 Created`):
```json
{
  "_id": "6772a1b2c3d4e5f678901234",
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "rollno": 101,
  "createdAt": "2026-12-30T16:20:00.000Z",
  "updatedAt": "2026-12-30T16:20:00.000Z",
  "__v": 0
}
```

**GET `/students`**
Response (`200 OK`):
```json
[
  {
    "_id": "6772a1b2c3d4e5f678901234",
    "name": "Aarav Sharma",
    "email": "aarav@example.com",
    "rollno": 101
  }
]
```

**GET `/students/:id`**
Response (`200 OK`): Single student object.
Invalid ID (`400 Bad Request`): `{ "message": "Invalid student ID" }`
Missing ID (`404 Not Found`): `{ "message": "Student not found" }`

**PUT `/students/:id`**
Request:
```json
{
  "name": "Aarav K. Sharma",
  "rollno": 105
}
```
Response (`200 OK`): Updated student document.

**DELETE `/students/:id`**
Response (`200 OK`):
```json
{
  "message": "Student deleted successfully"
}
```

## 12. Testing Instructions
Automated suite:
```bash
npm test
```
Tests cover create, duplicate email (`409`), validation errors (`400`), list all, get by ID, malformed ID (`400`), missing record (`404`), partial update, empty update rejection, delete verification, and malformed JSON.

Postman / Thunder Client: Set `Content-Type: application/json`, choose `Body -> raw -> JSON`, and send requests to `http://localhost:5000/students`.

## 13. Screenshots
Add Postman / Thunder Client testing screenshots here before submission:
- `docs/post-student.png`
- `docs/get-students.png`
- `docs/put-student.png`
- `docs/delete-student.png`
