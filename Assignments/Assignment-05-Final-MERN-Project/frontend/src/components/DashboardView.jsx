import StatsCards from './StatsCards';

export default function DashboardView({ stats, onAddClick, onViewAllClick }) {
  const maxDeptCount = Math.max(1, ...(stats.byDepartment || []).map((d) => d.count));

  return (
    <div className="view-stack">
      <div className="page-header">
        <div>
          <h2>Dashboard Overview</h2>
          <p className="muted">Track enrollment statistics, departments, and recently added students.</p>
        </div>
        <div className="header-actions">
          <button type="button" className="btn btn-secondary" onClick={onViewAllClick}>
            View All Students
          </button>
          <button type="button" className="btn btn-primary" onClick={onAddClick}>
            + Add Student
          </button>
        </div>
      </div>

      <StatsCards stats={stats} />

      <div className="dashboard-panels">
        <section className="panel">
          <h3 className="panel-title">Students by Department</h3>
          {stats.byDepartment && stats.byDepartment.length > 0 ? (
            <ul className="dept-bars">
              {stats.byDepartment.map((item) => {
                const widthPercent = Math.round((item.count / maxDeptCount) * 100);
                return (
                  <li key={item.department} className="dept-bar-item">
                    <div className="dept-bar-meta">
                      <span>{item.department}</span>
                      <strong>{item.count}</strong>
                    </div>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: `${widthPercent}%` }} />
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="muted">Add students to see department distribution.</p>
          )}
        </section>

        <section className="panel">
          <h3 className="panel-title">Recently Added Students</h3>
          {stats.recent && stats.recent.length > 0 ? (
            <ul className="recent-list">
              {stats.recent.map((student) => (
                <li key={student._id} className="recent-item">
                  <div>
                    <p className="recent-name">{student.name}</p>
                    <p className="recent-meta">
                      {student.course} &bull; Sem {student.semester}
                    </p>
                  </div>
                  <span className="badge">Roll #{student.rollno}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">No student records yet. Click &ldquo;Add Student&rdquo; to begin.</p>
          )}
        </section>
      </div>
    </div>
  );
}
