const COURSES = ['All', 'B.Tech CSE', 'B.Tech IT', 'B.Tech ECE', 'B.Tech AI & ML', 'B.Tech ME', 'BCA', 'MCA'];

export default function StudentTable({
  students,
  loading,
  search,
  courseFilter,
  onSearchChange,
  onCourseChange,
  onEdit,
  onDelete,
}) {
  return (
    <section className="card">
      <h2>Student Records ({students.length})</h2>

      <div className="toolbar">
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by name, roll number, or email..."
          aria-label="Search students"
        />
        <select
          value={courseFilter}
          onChange={(e) => onCourseChange(e.target.value)}
          aria-label="Filter by course"
        >
          {COURSES.map((course) => (
            <option key={course} value={course}>
              {course === 'All' ? 'All Courses' : course}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="empty">Loading students...</div>
      ) : students.length === 0 ? (
        <div className="empty">No students found. Add a student using the form to get started.</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Roll No.</th>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Course</th>
                <th>Sem</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id}>
                  <td>
                    <strong>{student.rollNumber}</strong>
                  </td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.age}</td>
                  <td>{student.course}</td>
                  <td>{student.semester}</td>
                  <td>
                    <span className={`status-badge status-${student.status.toLowerCase()}`}>
                      {student.status}
                    </span>
                  </td>
                  <td>
                    <div className="actions">
                      <button
                        type="button"
                        className="btn-sm btn-edit"
                        onClick={() => onEdit(student)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn-sm btn-delete"
                        onClick={() => onDelete(student)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
