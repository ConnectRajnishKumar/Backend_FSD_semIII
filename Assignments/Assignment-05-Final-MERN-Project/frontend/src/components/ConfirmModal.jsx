export default function ConfirmModal({ student, deleting, onCancel, onConfirm }) {
  if (!student) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="delete-modal-title">
      <div className="modal-card">
        <h3 id="delete-modal-title">Delete Student Record?</h3>
        <p className="muted">
          Are you sure you want to permanently remove <strong>{student.name}</strong> (Roll #
          {student.rollno}) from MongoDB? This action cannot be undone.
        </p>
        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={deleting}>
            Cancel
          </button>
          <button type="button" className="btn btn-danger-solid" onClick={onConfirm} disabled={deleting}>
            {deleting ? 'Deleting...' : 'Delete Student'}
          </button>
        </div>
      </div>
    </div>
  );
}
