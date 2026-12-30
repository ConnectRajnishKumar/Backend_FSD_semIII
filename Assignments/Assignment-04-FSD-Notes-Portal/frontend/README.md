# FSD Notes Portal – Frontend

React + Vite single-page dashboard for searching and downloading course PDF notes served by the Express backend.

## Setup & Run
```bash
npm install
npm run dev      # Starts Vite dev server at http://localhost:5173
npm run build    # Produces optimized production build in dist/
```

## Configuration
Copy `.env.example` to `.env` if your Express backend runs on a different URL:
```env
VITE_API_BASE_URL=http://localhost:5000
```
