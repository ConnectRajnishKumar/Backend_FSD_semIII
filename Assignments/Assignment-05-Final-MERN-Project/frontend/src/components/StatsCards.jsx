export default function StatsCards({ stats }) {
  const cards = [
    { label: 'Total Students', value: stats.totalStudents ?? 0, accent: 'blue' },
    { label: 'Departments', value: stats.departmentCount ?? 0, accent: 'indigo' },
    { label: 'Active Courses', value: stats.courseCount ?? 0, accent: 'teal' },
    { label: 'Avg. Semester', value: stats.avgSemester ?? 0, accent: 'amber' }
  ];

  return (
    <section className="stats-grid" aria-label="Student statistics">
      {cards.map((card) => (
        <article key={card.label} className={`stat-card accent-${card.accent}`}>
          <p className="stat-label">{card.label}</p>
          <p className="stat-value">{card.value}</p>
        </article>
      ))}
    </section>
  );
}
