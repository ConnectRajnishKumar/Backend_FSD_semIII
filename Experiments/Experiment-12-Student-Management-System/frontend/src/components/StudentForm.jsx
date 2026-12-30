import { useEffect, useState } from 'react';

const EMPTY_FORM = {
  name: '',
  rollNumber: '',
  email: '',
  age: '',
  course: 'B.Tech CSE',
  semester: 3,
  status: 'Active',
};

const COURSES = [
  'B.Tech CSE',
  'B.Tech IT',
  'B.Tech ECE',
  'B.Tech AI & ML',
  'B.Tech ME',
  'BCA',
  'MCA',
];

export default function StudentForm({ editingStudent, onSubmit, onCancel, busy }) {
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    if (editingStudent) {
      setForm({
        name: editingStudent.name || '',
        rollNumber: editingStudent.rollNumber || '',
        email: editingStudent.email || '',
        age: String(editingStudent.age ?? ''),
        course: editingStudent.course || 'B.Tech CSE',
        semester: editingStudent.semester ?? 3,
        status: editingStudent.status || 'Active',
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [editingStudent]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const ok = await onSubmit({
      name: form.name.trim(),
      rollNumber: form.rollNumber.trim().toUpperCase(),
      email: form.email.trim(),
      age: Number(form.age),
      course: form.course,
      semester: Number(form.semester),
      status: form.status,
    });
    if (ok && !editingStudent) {
      setForm(EMPTY_FORM);
    }
  }

  return (
    <aside className="card">
      <h2>{editingStudent ? 'Edit Student' : 'Add New Student'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Rajnish Kumar"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="rollNumber">Roll Number</label>
          <input
            id="rollNumber"
            name="rollNumber"
            value={form.rollNumber}
            onChange={handleChange}
            placeholder="e.g. CSE-2026-001"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="student@example.edu"
            required
          />
        </div>

        <div className="row-2">
          <div className="field">
            <label htmlFor="age">Age</label>
            <input
              id="age"
              name="age"
              type="number"
              min="15"
              max="100"
              value={form.age}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="semester">Semester</label>
            <input
              id="semester"
              name="semester"
              type="number"
              min="1"
              max="8"
              value={form.semester}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="course">Course</label>
          <select id="course" name="course" value={form.course} onChange={handleChange}>
            {COURSES.map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={form.status} onChange={handleChange}>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Graduated">Graduated</option>
          </select>
        </div>

        <div className="btn-row">
          <button type="submit" className="btn-primary" disabled={busy}>
            {busy ? 'Saving...' : editingStudent ? 'Update Student' : 'Add Student'}
          </button>
          {editingStudent && (
            <button type="button" className="btn-secondary" onClick={onCancel} disabled={busy}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </aside>
  );
}
