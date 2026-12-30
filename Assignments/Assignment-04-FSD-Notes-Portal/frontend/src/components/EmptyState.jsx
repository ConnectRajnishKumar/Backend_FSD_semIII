export default function EmptyState({ query, onReset }) {
  return (
    <div className="empty-state" role="status">
      <h2>No notes found</h2>
      <p>
        We couldn&apos;t find any documents matching <strong>&ldquo;{query}&rdquo;</strong>.
      </p>
      <button type="button" className="reset-btn" onClick={onReset}>
        Reset search
      </button>
    </div>
  );
}
