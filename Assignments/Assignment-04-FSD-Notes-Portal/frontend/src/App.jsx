import { useEffect, useState } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import NotesGrid from './components/NotesGrid';
import EmptyState from './components/EmptyState';
import { DEFAULT_NOTES } from './data/defaultNotes';
import { fetchNotesList } from './services/notesApi';
import './App.css';

export default function App() {
  const [search, setSearch] = useState('');
  const [notes, setNotes] = useState(DEFAULT_NOTES);
  const [backendStatus, setBackendStatus] = useState('checking');

  useEffect(() => {
    let active = true;

    async function loadNotes() {
      try {
        const files = await fetchNotesList();
        if (!active) return;
        if (files.length > 0) {
          setNotes(files);
        }
        setBackendStatus('connected');
      } catch {
        if (!active) return;
        setBackendStatus('offline');
      }
    }

    loadNotes();
    return () => {
      active = false;
    };
  }, []);

  const query = search.trim().toLowerCase();
  const filteredNotes = notes.filter(
    (note) =>
      note.name.toLowerCase().includes(query) ||
      (note.title && note.title.toLowerCase().includes(query)) ||
      (note.category && note.category.toLowerCase().includes(query))
  );

  return (
    <div className="app-shell">
      <Header totalCount={notes.length} />

      <main className="container">
        <section className="hero">
          <h2>Search and Download Study Notes</h2>
          <p>
            Quickly filter course PDFs by filename, topic, or category and download directly
            from the Express backend.
          </p>
        </section>

        {backendStatus === 'offline' && (
          <div className="notice-banner notice-warning" role="alert">
            Showing default note catalog. Start the Express backend on port 5000 to enable live
            metadata and PDF downloads.
          </div>
        )}

        <div className="notice-banner notice-info">
          <strong>Note on Sample Files:</strong> Default PDFs included in{' '}
          <code>backend/files/</code> are clearly labeled placeholder PDFs. Replace them with
          official lecture notes before final submission.
        </div>

        <SearchBar
          search={search}
          onSearchChange={setSearch}
          matchCount={filteredNotes.length}
          totalCount={notes.length}
        />

        {filteredNotes.length > 0 ? (
          <NotesGrid notes={filteredNotes} />
        ) : (
          <EmptyState query={search} onReset={() => setSearch('')} />
        )}
      </main>

      <footer className="site-footer">
        <p>FSD Notes Portal &bull; React + Express.js &bull; Semester III Assignment 04</p>
      </footer>
    </div>
  );
}
