export default function StudentTable({ students, loading, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="panel table-empty">
        <p className="muted">Loading student records...</p>
      </div>
    );
  }

  if (!students.length) {
    return (
      <div className="panel table-empty">
        <h3>No matching students found</h3>
        <p className="muted">Try adjusting your search query or add a new student record.</p>
      </div>
    );
  }

  return (
    <div className="panel table-wrapper">
      <table className="student-table">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Course</th>
            <th>Semester</th>
            <th className="actions-col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td>
                <span className="badge">#{student.rollno}</span>
              </td>
              <td className="cell-strong">{student.name}</td>
              <td className="cell-muted">{student.email}</td>
              <td>{student.department}</td>
              <td>{student.course}</td>
              <td>Sem {student.semester}</td>
              <td className="actions-col">
                <div className="row-actions">
                  <button
                    type="button"
                    className="btn-sm btn-edit"
                    onClick={() => onEdit(student)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn-sm btn-danger"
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
  );
}
