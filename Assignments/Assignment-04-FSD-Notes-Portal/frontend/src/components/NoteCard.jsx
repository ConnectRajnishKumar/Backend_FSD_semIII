import { formatFileSize, getDownloadUrl } from '../services/notesApi';

export default function NoteCard({ note }) {
  const downloadHref = getDownloadUrl(note.name);

  return (
    <article className="note-card">
      <div className="note-card-top">
        <span className="category-badge">{note.category || 'PDF'}</span>
        {note.isSample && (
          <span className="sample-badge" title="Placeholder PDF for demonstration">
            Sample PDF
          </span>
        )}
      </div>

      <h2 className="note-title">{note.title || note.name}</h2>
      <p className="note-filename">{note.name}</p>
      <p className="note-description">
        {note.description || 'Study notes PDF ready for download.'}
      </p>

      <footer className="note-card-footer">
        <span className="file-size">{formatFileSize(note.sizeBytes)}</span>
        <a
          className="download-btn"
          href={downloadHref}
          download={note.name}
          rel="noopener noreferrer"
        >
          Download
        </a>
      </footer>
    </article>
  );
}
