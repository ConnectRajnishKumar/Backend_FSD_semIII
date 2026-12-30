export default function Sidebar({ activeView, onNavigate, totalStudents }) {
  const items = [
    { id: 'dashboard', label: 'Dashboard', description: 'Overview & stats' },
    { id: 'students', label: 'View Students', description: `${totalStudents} records` },
    { id: 'add', label: 'Add Student', description: 'Create new record' }
  ];

  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <div className="sidebar-brand">
        <div className="brand-mark" aria-hidden="true">SM</div>
        <div>
          <span className="brand-tag">MERN Stack</span>
          <h1 className="brand-heading">CampusSMS</h1>
        </div>
      </div>

      <nav className="sidebar-nav">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-btn ${activeView === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="nav-label">{item.label}</span>
            <span className="nav-desc">{item.description}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p>FSD Semester III</p>
        <small>Final MERN Project</small>
      </div>
    </aside>
  );
}
