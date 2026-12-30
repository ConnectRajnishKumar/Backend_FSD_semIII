# Experiment 03 — Basic HTTP Server

## Aim
Create a basic HTTP server using Node.js `http.createServer()` that responds with `"Hello World"`, returns appropriate HTTP status codes, includes custom response headers, and handles basic requests.

## Technologies Used
- Node.js (v18+)
- Built-in `node:http` module
- Built-in `node:assert` module (for automated tests)

## Folder Structure
```text
Experiment-03-HTTP-Server/
├── package.json
├── server.js
├── test.js
└── README.md
```

## Installation Instructions
No external dependencies are required.

```bash
cd Experiment-03-HTTP-Server
```

## Execution Commands
```bash
# Start server on http://localhost:3001
npm start

# Run automated verification tests
npm test
```

You can override the port using the `PORT` environment variable.

## Endpoints

| Method | Path | Status | Description |
| --- | --- | --- | --- |
| `GET` | `/` | `200` | Returns plain-text `Hello World` |
| `GET` | `/headers` | `200` | Returns JSON showing request and response headers |
| `GET` | `/health` | `200` | Returns server health and uptime |
| `ANY` | Other paths | `404` | Returns JSON `Not Found` error |

## Expected Output
Using `curl -i http://localhost:3001/`:
```text
HTTP/1.1 200 OK
X-Powered-By: Node.js Core HTTP
X-Experiment: 03-HTTP-Server
Cache-Control: no-store
Content-Type: text/plain; charset=utf-8

Hello World
```

## Explanation of Implementation
- `createAppServer()` configures the request listener and returns the `http.Server` instance so it can be cleanly started by `server.js` or tested on an ephemeral port in `test.js`.
- `res.writeHead(statusCode, headers)` explicitly sets both status codes and response headers before sending the body via `res.end()`.
- `new URL(req.url, ...)` safely extracts the pathname regardless of query parameters.

## Important Concepts Learned
- Node.js HTTP request/response lifecycle
- Setting status codes (`200`, `404`) and custom headers (`X-Powered-By`, `Content-Type`, `Cache-Control`)
- Writing self-contained integration tests using Node's built-in modules
