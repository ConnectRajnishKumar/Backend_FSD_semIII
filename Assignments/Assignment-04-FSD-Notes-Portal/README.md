# Assignment 04 – FSD Notes Portal (Search & Download Notes)

## 1. Assignment Number
Assignment 04

## 2. Assignment Title
FSD Notes Portal – Search and Download Notes (React + Express.js)

## 3. Aim and Objective
Build a full-stack React and Express.js notes portal where students can search available study documents using `useState`, `filter()`, and `map()` and download PDF files securely through an Express `res.download()` endpoint with path-traversal protection and missing-file handling.

## 4. Technologies Used
- **Frontend**: React 19, Vite, JavaScript (ES6+), CSS3, React Hooks (`useState`, `useEffect`)
- **Backend**: Node.js, Express.js (v4), CORS, dotenv
- **Testing**: Node.js built-in test runner (`node:test`)

## 5. Required Dependencies
Backend:
- `express` (`^4.21.2`)
- `cors` (`^2.8.5`)
- `dotenv` (`^16.4.7`)

Frontend:
- `react` (`^19.0.0`), `react-dom` (`^19.0.0`)
- `vite` (`^6.0.7`), `@vitejs/plugin-react` (`^4.3.4`)

## 6. Folder Structure
```text
Assignment-04-FSD-Notes-Portal/
├── backend/
│   ├── files/
│   │   ├── FSD-Node.pdf            # Clearly labeled sample placeholder PDF
│   │   ├── React-Notes.pdf         # Clearly labeled sample placeholder PDF
│   │   ├── JavaScript-Notes.pdf    # Clearly labeled sample placeholder PDF
│   │   └── README.md               # Instructions for replacing with real PDFs
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── routes/
│   │   └── filesRoutes.js          # /api/files and safe /files/:file routes
│   ├── scripts/
│   │   └── generateSamplePdfs.js   # Pure-Node PDF 1.4 placeholder generator
│   ├── tests/
│   │   └── files.test.js           # Download, 404, and traversal security tests
│   ├── .env.example
│   ├── package.json
│   ├── server.js
│   └── README.md
├── frontend/
│   ├── public/favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── EmptyState.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── NoteCard.jsx
│   │   │   ├── NotesGrid.jsx
│   │   │   └── SearchBar.jsx
│   │   ├── data/defaultNotes.js
│   │   ├── services/notesApi.js
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── README.md
└── README.md
```

## 7. Installation Steps
Install backend and frontend dependencies separately:
```bash
cd Assignments/Assignment-04-FSD-Notes-Portal/backend
npm install

cd ../frontend
npm install
```

## 8. Execution Commands
Terminal 1 (Backend):
```bash
cd Assignments/Assignment-04-FSD-Notes-Portal/backend
npm start
# Runs on http://localhost:5000
```

Terminal 2 (Frontend):
```bash
cd Assignments/Assignment-04-FSD-Notes-Portal/frontend
npm run dev
# Runs on http://localhost:5173
```

Tests & Production Build:
```bash
cd Assignments/Assignment-04-FSD-Notes-Portal/backend && npm test
cd Assignments/Assignment-04-FSD-Notes-Portal/frontend && npm run build
```

## 9. Expected Output
- Open `http://localhost:5173` to see **FSD Notes Portal** with document cards for `FSD-Node.pdf`, `React-Notes.pdf`, and `JavaScript-Notes.pdf`.
- Typing in the search bar filters notes instantly by filename, title, or category.
- Clicking **Download** fetches the PDF directly from `http://localhost:5000/files/:file` as an attachment.
- Requesting a missing file returns `404 File not found`, and traversal payloads (`../`) return `400 Invalid file name`.

## 10. Explanation of Important Code
- **`backend/routes/filesRoutes.js`**: Uses `resolveSafeFilePath()` to block `..`, slashes, backslashes, and null bytes, apply `path.basename()`, verify containment within `files/`, and serve documents with `res.download()`.
- **`backend/scripts/generateSamplePdfs.js`**: Generates valid minimal PDF 1.4 placeholder files clearly marked *"SAMPLE PLACEHOLDER DOCUMENT — Not actual course lecture notes."*
- **`frontend/src/App.jsx`**: Uses `useState` for the search query, `filter()` to match notes, and passes results to `NotesGrid` which uses `map()` to render each `NoteCard`.

## 11. API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/files` | Lists available PDF files and metadata |
| `GET` | `/files/:file` | Downloads a specific PDF securely |
| `GET` | `/health` | Backend health check |

## 12. Testing Instructions
Run backend tests:
```bash
cd backend && npm test
```
Run frontend production build check:
```bash
cd frontend && npm run build
```
Manual test: Start both servers, type `React` in the search box, confirm only `React-Notes.pdf` appears, and click **Download**.

## 13. Screenshots
Add screenshots before submission:
- `docs/notes-portal-home.png`
- `docs/notes-portal-search.png`
- `docs/downloaded-pdf.png`
