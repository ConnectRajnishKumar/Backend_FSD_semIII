import { DEPARTMENTS, SEMESTERS } from '../constants/academics';

export default function SearchFilterBar({
  search,
  department,
  semester,
  onSearchChange,
  onDepartmentChange,
  onSemesterChange,
  onReset
}) {
  const hasActiveFilters = Boolean(search || department || semester);

  return (
    <div className="filter-bar">
      <input
        type="text"
        className="input filter-search"
        placeholder="Search by name, email, roll no, course, or department..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search students"
      />

      <select
        className="input filter-select"
        value={department}
        onChange={(e) => onDepartmentChange(e.target.value)}
        aria-label="Filter by department"
      >
        <option value="">All Departments</option>
        {DEPARTMENTS.map((dept) => (
          <option key={dept} value={dept}>
            {dept}
          </option>
        ))}
      </select>

      <select
        className="input filter-select"
        value={semester}
        onChange={(e) => onSemesterChange(e.target.value)}
        aria-label="Filter by semester"
      >
        <option value="">All Semesters</option>
        {SEMESTERS.map((sem) => (
          <option key={sem} value={sem}>
            Semester {sem}
          </option>
        ))}
      </select>

      {hasActiveFilters && (
        <button type="button" className="btn btn-secondary" onClick={onReset}>
          Reset
        </button>
      )}
    </div>
  );
}
