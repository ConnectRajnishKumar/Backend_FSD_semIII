# FSD Notes Portal – Backend

Express.js server that lists and securely serves PDF study notes from `files/`.

## Setup & Run
```bash
npm install
npm run generate-samples   # Creates clearly labeled placeholder PDFs
npm start                  # Starts on http://localhost:5000
npm test                   # Runs automated endpoint & security tests
```

## Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/files` | Lists available PDF files with metadata & download URLs |
| `GET` | `/files/:file` | Downloads a PDF using `res.download()` with traversal protection |
| `GET` | `/health` | Health check |

## Security
- Rejects `..`, `/`, `\`, and null bytes in `:file`.
- Applies `path.basename()` and verifies `fullPath.startsWith(FILES_DIR + path.sep)`.
- Enforces configurable CORS origins via `CLIENT_ORIGIN`.
