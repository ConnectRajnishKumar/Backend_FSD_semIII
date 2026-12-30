import { useCallback, useEffect, useState } from 'react';
import {
  createStudent,
  deleteStudent,
  fetchStats,
  fetchStudents,
  updateStudent,
} from './api/studentApi';
import StatsBar from './components/StatsBar';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';

export default function App() {
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState({ total: 0, active: 0, avgAge: 0, courseCount: 0 });
  const [search, setSearch] = useState('');
  const [courseFilter, setCourseFilter] = useState('All');
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [listRes, statsRes] = await Promise.all([
        fetchStudents({ search, course: courseFilter }),
        fetchStats(),
      ]);
      setStudents(listRes.data || []);
      setStats(statsRes);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  }, [search, courseFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadData();
    }, 180);
    return () => clearTimeout(timer);
  }, [loadData]);

  async function handleSave(formData) {
    setSaving(true);
    setFeedback(null);
    try {
      if (editingStudent) {
        await updateStudent(editingStudent._id, formData);
        setFeedback({ type: 'success', message: `Updated ${formData.name} successfully.` });
        setEditingStudent(null);
      } else {
        await createStudent(formData);
        setFeedback({ type: 'success', message: `Added ${formData.name} successfully.` });
      }
      await loadData();
      return true;
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(student) {
    const confirmed = window.confirm(`Delete ${student.name} (${student.rollNumber})?`);
    if (!confirmed) return;

    setFeedback(null);
    try {
      await deleteStudent(student._id);
      if (editingStudent?._id === student._id) {
        setEditingStudent(null);
      }
      setFeedback({ type: 'success', message: `Deleted ${student.name}.` });
      await loadData();
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    }
  }

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <div>
            <h1>Student Management System</h1>
            <p>Full-Stack React + Express + MongoDB + Docker Dashboard</p>
          </div>
          <span className="pill">FSD Workshop-I · Exp 12</span>
        </div>
      </header>

      <main className="container">
        {feedback && (
          <div className={`alert alert-${feedback.type}`} role="status">
            {feedback.message}
          </div>
        )}

        <StatsBar stats={stats} />

        <div className="layout">
          <StudentForm
            editingStudent={editingStudent}
            onSubmit={handleSave}
            onCancel={() => setEditingStudent(null)}
            busy={saving}
          />
          <StudentTable
            students={students}
            loading={loading}
            search={search}
            courseFilter={courseFilter}
            onSearchChange={setSearch}
            onCourseChange={setCourseFilter}
            onEdit={(student) => {
              setEditingStudent(student);
              setFeedback(null);
            }}
            onDelete={handleDelete}
          />
        </div>
      </main>
    </>
  );
}
