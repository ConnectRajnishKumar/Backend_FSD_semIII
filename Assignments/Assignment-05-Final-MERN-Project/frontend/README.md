# Assignment 05 – Frontend (CampusSMS Dashboard)

React 19 + Vite responsive dashboard for managing student records.

## Scripts
```bash
npm install
npm run dev      # Start Vite dev server at http://localhost:5173 (proxies /api -> localhost:5000)
npm run build    # Build production bundle into dist/
npm run preview  # Preview production build
```

## Views
- **Dashboard**: KPI statistics, department distribution chart bars, and recent students
- **View Students**: Searchable, filterable student table with Edit & Delete actions
- **Add / Edit Student**: Validated form covering all six fields (`name`, `email`, `rollno`, `department`, `course`, `semester`)
