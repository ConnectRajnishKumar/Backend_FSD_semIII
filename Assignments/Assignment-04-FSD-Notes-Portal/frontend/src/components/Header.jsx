export default function Header({ totalCount }) {
  return (
    <header className="site-header">
      <nav className="nav-inner">
        <div className="brand">
          <span className="brand-icon" aria-hidden="true">FN</span>
          <div>
            <p className="brand-eyebrow">FSD Semester III &bull; Assignment 04</p>
            <h1 className="brand-title">FSD Notes Portal</h1>
          </div>
        </div>
        <div className="nav-meta">
          <span className="pill">{totalCount} PDF {totalCount === 1 ? 'Note' : 'Notes'}</span>
        </div>
      </nav>
    </header>
  );
}
