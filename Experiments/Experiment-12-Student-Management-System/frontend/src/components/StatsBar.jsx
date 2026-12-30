export default function StatsBar({ stats }) {
  const cards = [
    { label: 'Total Students', value: stats.total },
    { label: 'Active Students', value: stats.active },
    { label: 'Average Age', value: stats.avgAge || '—' },
    { label: 'Programs', value: stats.courseCount },
  ];

  return (
    <section className="stats-grid" aria-label="Student Summary Metrics">
      {cards.map((card) => (
        <article key={card.label} className="stat-card">
          <div className="stat-label">{card.label}</div>
          <div className="stat-value">{card.value}</div>
        </article>
      ))}
    </section>
  );
}
