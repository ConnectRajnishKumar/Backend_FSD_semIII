# Assignment 01 – Student Registration Form

## 1. Assignment Number
Assignment 01

## 2. Assignment Title
Student Registration Form using Express.js, MongoDB and Mongoose (`studentapp`)

## 3. Aim and Objective
Create a web-based student registration form that accepts student details (Name, Email Address, and Roll Number), validates input, prevents duplicate registrations, persists records in MongoDB via Mongoose, and displays a clear confirmation message after submission.

## 4. Technologies Used
- Node.js
- Express.js (v4)
- MongoDB & Mongoose (v8)
- dotenv
- HTML5, CSS3, Vanilla JavaScript (Fetch API with HTML form fallback)
- Node.js built-in test runner (`node:test`)

## 5. Required Dependencies
| Package | Version | Purpose |
|---------|---------|---------|
| `express` | `^4.21.2` | HTTP server, static hosting, and form handling |
| `mongoose` | `^8.9.5` | MongoDB ODM, schema modeling, and validation |
| `dotenv` | `^16.4.7` | Load environment variables from `.env` |

## 6. Folder Structure
```text
Assignment-01-Student-Registration/
├── config/
│   └── db.js               # Mongoose connection helper
├── middleware/
│   └── validation.js       # Server-side input validation
├── models/
│   └── Student.js          # Mongoose Student schema & model
├── public/
│   ├── app.js              # Client-side validation & submission
│   ├── index.html          # Student registration HTML form
│   └── styles.css          # Responsive stylesheet
├── tests/
│   └── student.test.js     # Automated integration tests
├── .env.example            # Environment variable template
├── package.json            # Project metadata (name: studentapp)
├── server.js               # Express entry point
└── README.md               # Documentation
```

## 7. Installation Steps
1. Ensure MongoDB is running locally (default `mongodb://127.0.0.1:27017/StudentDB`) or prepare a MongoDB Atlas URI.
2. Navigate to this directory:
   ```bash
   cd Assignments/Assignment-01-Student-Registration
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Copy `.env.example` to `.env` and adjust `MONGO_URI` or `PORT` if needed:
   ```bash
   cp .env.example .env
   ```

## 8. Execution Commands
```bash
# Start the server
npm start

# Start with auto-reload during development
npm run dev

# Run automated integration tests (uses a separate temporary test DB)
npm test
```

## 9. Expected Output
- Console output:
  ```text
  MongoDB Connected: 127.0.0.1/StudentDB
  Server running on http://localhost:5000
  ```
- Open `http://localhost:5000` in a browser, submit Name, Email, and Roll Number.
- A confirmation message (`Student saved successfully!`) appears, the record is saved in MongoDB (`StudentDB.students`), and the "Recently Registered" list updates.
- Duplicate emails or roll numbers return a clear `409` conflict message instead of crashing.

## 10. Explanation of Important Code
- **`models/Student.js`**: Defines `name`, `email` (unique, lowercased, regex validated), and `rollno` (unique positive integer) with Mongoose timestamps.
- **`middleware/validation.js`**: Sanitizes and validates incoming form payloads before touching MongoDB, returning structured field-level error messages.
- **`server.js`**: Serves `public/` statically, parses both URL-encoded forms and JSON, handles `POST /add-student` with content negotiation (returns JSON for Fetch requests or a styled confirmation HTML page for plain HTML form posts), and catches MongoDB duplicate key errors (`code === 11000`).
- **`public/app.js`**: Progressively enhances the form with client-side validation, AJAX submission, inline error messages, and live refresh of recently registered students.

## 11. API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Serves the student registration form |
| `POST` | `/add-student` | Validates and stores a new student (supports HTML form & JSON) |
| `GET` | `/api/students` | Returns `{ count, students }` ordered by newest first |
| `GET` | `/health` | Returns server health status JSON |

Example JSON request (`POST /add-student`):
```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "rollno": 101
}
```

## 12. Testing Instructions
Run the automated test suite:
```bash
npm test
```
The suite verifies:
- Serving the registration HTML page
- Valid JSON and URL-encoded HTML form submissions persisting to MongoDB
- Duplicate email rejection (`409`)
- Duplicate roll number rejection (`409`)
- Validation error reporting (`400`)
- Listing registered students (`GET /api/students`)
- Health check (`GET /health`)

Manual testing: Open `http://localhost:5000`, register a student, try submitting the same email again, and confirm records in `mongosh`:
```bash
mongosh mongodb://127.0.0.1:27017/StudentDB --eval "db.students.find().pretty()"
```

## 13. Screenshots
Add screenshots of the running application here before submission:
- `docs/registration-form.png` – Student registration form UI
- `docs/confirmation-message.png` – Successful registration confirmation
- `docs/mongodb-record.png` – Saved document in MongoDB / `mongosh`
