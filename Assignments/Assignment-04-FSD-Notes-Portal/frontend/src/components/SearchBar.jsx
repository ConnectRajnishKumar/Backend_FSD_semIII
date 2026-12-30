export default function SearchBar({ search, onSearchChange, matchCount, totalCount }) {
  return (
    <section className="search-section" aria-label="Search study notes">
      <div className="search-wrapper">
        <label htmlFor="notes-search" className="sr-only">
          Search notes
        </label>
        <input
          id="notes-search"
          type="text"
          className="search-input"
          placeholder="Search notes (e.g. Node, React, JavaScript)..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {search && (
          <button
            type="button"
            className="clear-btn"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
          >
            Clear
          </button>
        )}
      </div>
      <p className="search-summary">
        Showing <strong>{matchCount}</strong> of <strong>{totalCount}</strong> documents
      </p>
    </section>
  );
}
