const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000').replace(/\/$/, '');

export function getDownloadUrl(fileName) {
  return `${API_BASE_URL}/files/${encodeURIComponent(fileName)}`;
}

export async function fetchNotesList() {
  const response = await fetch(`${API_BASE_URL}/api/files`);
  if (!response.ok) {
    throw new Error('Could not load notes from backend');
  }
  const data = await response.json();
  return Array.isArray(data.files) ? data.files : [];
}

export function formatFileSize(bytes) {
  if (!bytes || Number.isNaN(bytes)) return 'PDF';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
