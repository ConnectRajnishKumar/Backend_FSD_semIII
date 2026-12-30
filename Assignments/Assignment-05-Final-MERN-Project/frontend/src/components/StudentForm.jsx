import { useEffect, useState } from 'react';
import { COURSES, DEPARTMENTS, SEMESTERS } from '../constants/academics';

const EMPTY_FORM = {
  name: '',
  email: '',
  rollno: '',
  department: '',
  course: '',
  semester: '1'
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function StudentForm({ editingStudent, onSubmit, onCancel, saving }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setForm({
        name: editingStudent.name || '',
        email: editingStudent.email || '',
        rollno: String(editingStudent.rollno ?? ''),
        department: editingStudent.department || '',
        course: editingStudent.course || '',
        semester: String(editingStudent.semester ?? '1')
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [editingStudent]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function validate() {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    const roll = Number(form.rollno);
    if (!form.rollno || !Number.isInteger(roll) || roll < 1) {
      nextErrors.rollno = 'Roll number must be a positive whole number.';
    }
    if (!form.department.trim()) {
      nextErrors.department = 'Please select or enter a department.';
    }
    if (!form.course.trim()) {
      nextErrors.course = 'Please select or enter a course.';
    }
    const sem = Number(form.semester);
    if (!Number.isInteger(sem) || sem < 1 || sem > 12) {
      nextErrors.semester = 'Semester must be between 1 and 12.';
    }
    return nextErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      rollno: Number(form.rollno),
      department: form.department.trim(),
      course: form.course.trim(),
      semester: Number(form.semester)
    };

    const apiErrors = await onSubmit(payload);
    if (apiErrors) {
      setErrors(apiErrors);
    }
  }

  return (
    <div className="view-stack">
      <div className="page-header">
        <div>
          <h2>{editingStudent ? 'Edit Student' : 'Add New Student'}</h2>
          <p className="muted">
            {editingStudent
              ? `Updating record for Roll #${editingStudent.rollno}`
              : 'Fill out all six fields to save a new student record to MongoDB.'}
          </p>
        </div>
      </div>

      <section className="panel form-panel">
        <form className="student-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="name">Student Name *</label>
              <input
                id="name"
                name="name"
                type="text"
                className={`input ${errors.name ? 'input-error' : ''}`}
                placeholder="e.g. Aarav Sharma"
                value={form.name}
                onChange={handleChange}
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="email">Email Address *</label>
              <input
                id="email"
                name="email"
                type="email"
                className={`input ${errors.email ? 'input-error' : ''}`}
                placeholder="e.g. aarav@example.edu"
                value={form.email}
                onChange={handleChange}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="rollno">Roll Number *</label>
              <input
                id="rollno"
                name="rollno"
                type="number"
                min="1"
                step="1"
                className={`input ${errors.rollno ? 'input-error' : ''}`}
                placeholder="e.g. 101"
                value={form.rollno}
                onChange={handleChange}
              />
              {errors.rollno && <span className="error-text">{errors.rollno}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="department">Department *</label>
              <input
                id="department"
                name="department"
                list="department-options"
                className={`input ${errors.department ? 'input-error' : ''}`}
                placeholder="Select or type department"
                value={form.department}
                onChange={handleChange}
              />
              <datalist id="department-options">
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept} />
                ))}
              </datalist>
              {errors.department && <span className="error-text">{errors.department}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="course">Course *</label>
              <input
                id="course"
                name="course"
                list="course-options"
                className={`input ${errors.course ? 'input-error' : ''}`}
                placeholder="Select or type course"
                value={form.course}
                onChange={handleChange}
              />
              <datalist id="course-options">
                {COURSES.map((course) => (
                  <option key={course} value={course} />
                ))}
              </datalist>
              {errors.course && <span className="error-text">{errors.course}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="semester">Semester *</label>
              <select
                id="semester"
                name="semester"
                className={`input ${errors.semester ? 'input-error' : ''}`}
                value={form.semester}
                onChange={handleChange}
              >
                {SEMESTERS.map((sem) => (
                  <option key={sem} value={sem}>
                    Semester {sem}
                  </option>
                ))}
              </select>
              {errors.semester && <span className="error-text">{errors.semester}</span>}
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={saving}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : editingStudent ? 'Update Student' : 'Save Student'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
