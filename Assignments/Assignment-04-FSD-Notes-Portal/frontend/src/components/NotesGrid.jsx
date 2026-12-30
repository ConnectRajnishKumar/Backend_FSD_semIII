import NoteCard from './NoteCard';

export default function NotesGrid({ notes }) {
  return (
    <section className="notes-grid" aria-label="Available notes">
      {notes.map((note) => (
        <NoteCard key={note.name} note={note} />
      ))}
    </section>
  );
}
