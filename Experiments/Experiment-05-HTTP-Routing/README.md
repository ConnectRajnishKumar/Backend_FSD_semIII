# Experiment 05 — HTTP Routing (GET, POST, PUT, DELETE)

## Aim
Implement HTTP routing in pure Node.js (without Express) to handle `GET`, `POST`, `PUT`, and `DELETE` requests, parse JSON payloads, return structured JSON responses, and handle errors properly.

## Technologies Used
- Node.js (v18+)
- Built-in `node:http` and `node:assert` modules

## Folder Structure
```text
Experiment-05-HTTP-Routing/
├── data.js
├── package.json
├── server.js
├── test.js
├── utils.js
└── README.md
```

## Installation Instructions
No external dependencies are required.

```bash
cd Experiment-05-HTTP-Routing
```

## Execution Commands
```bash
# Start server on http://localhost:3005
npm start

# Run automated routing tests
npm test
```

## Routes

| Method | Path | Status Codes | Description |
| --- | --- | --- | --- |
| `GET` | `/` | `200` | API summary and route list |
| `GET` | `/students` | `200` | List all students |
| `GET` | `/students/:id` | `200`, `404` | Get a student by ID |
| `POST` | `/students` | `201`, `400`, `413` | Add a new student |
| `PUT` | `/students/:id` | `200`, `400`, `404` | Update an existing student |
| `DELETE` | `/students/:id` | `200`, `404` | Delete a student |

## Expected Output
- Valid requests return JSON payloads with accurate status codes (`200`, `201`).
- Malformed JSON returns `400`, oversized bodies return `413`, unknown IDs/routes return `404`, and unsupported methods return `405`.

## Example `curl` Commands
```bash
curl http://localhost:3005/students
curl -X POST http://localhost:3005/students -H "Content-Type: application/json" -d '{"name":"Rohan","age":21,"branch":"CSE"}'
curl -X PUT http://localhost:3005/students/1 -H "Content-Type: application/json" -d '{"age":22}'
curl -X DELETE http://localhost:3005/students/2
```

## Explanation of Implementation
- `utils.js` isolates `sendJson()` and `parseJsonBody()` with a 1 MB payload guard and JSON syntax error handling.
- `data.js` provides a clean in-memory student store factory (`createStore()`).
- `server.js` matches URL paths and HTTP methods using `new URL()` and regular expressions, returning consistent JSON errors.

## Important Concepts Learned
- Reading request body streams (`data` and `end` events)
- Manual route matching and method dispatch in Node.js
- Proper REST status codes (`200`, `201`, `400`, `404`, `405`, `413`, `500`)
