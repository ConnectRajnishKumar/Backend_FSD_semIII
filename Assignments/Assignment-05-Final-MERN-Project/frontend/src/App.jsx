import { useCallback, useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import SearchFilterBar from './components/SearchFilterBar';
import StudentTable from './components/StudentTable';
import StudentForm from './components/StudentForm';
import ConfirmModal from './components/ConfirmModal';
import Toast from './components/Toast';
import {
  createStudent,
  deleteStudent,
  fetchStats,
  fetchStudents,
  updateStudent
} from './services/api';
import './App.css';

const INITIAL_STATS = {
  totalStudents: 0,
  departmentCount: 0,
  courseCount: 0,
  avgSemester: 0,
  byDepartment: [],
  recent: []
};

export default function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState(INITIAL_STATS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [semester, setSemester] = useState('');
  const [editingStudent, setEditingStudent] = useState(null);
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((type, message) => {
    setToast({ type, message });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const loadStats = useCallback(async () => {
    try {
      const data = await fetchStats();
      setStats(data);
    } catch {
      // Keep previous stats if temporarily unreachable
    }
  }, []);

  const loadStudents = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchStudents({ search, department, semester });
      setStudents(data.students || []);
    } catch (err) {
      showToast('error', err.message || 'Failed to load students from backend.');
    } finally {
      setLoading(false);
    }
  }, [search, department, semester, showToast]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadStudents();
    }, 180);
    return () => clearTimeout(timer);
  }, [loadStudents]);

  function handleNavigate(view) {
    if (view === 'add') {
      setEditingStudent(null);
    }
    setActiveView(view);
  }

  function handleEditStart(student) {
    setEditingStudent(student);
    setActiveView('add');
  }

  async function handleFormSubmit(payload) {
    setSaving(true);
    try {
      if (editingStudent) {
        await updateStudent(editingStudent._id, payload);
        showToast('success', `Updated ${payload.name} (Roll #${payload.rollno}).`);
      } else {
        await createStudent(payload);
        showToast('success', `Added ${payload.name} (Roll #${payload.rollno}).`);
      }
      setEditingStudent(null);
      setActiveView('students');
      await Promise.all([loadStudents(), loadStats()]);
      return null;
    } catch (err) {
      showToast('error', err.message || 'Unable to save student record.');
      return err.fieldErrors || null;
    } finally {
      setSaving(false);
    }
  }

  async function handleConfirmDelete() {
    if (!studentToDelete) return;
    setDeleting(true);
    try {
      await deleteStudent(studentToDelete._id);
      showToast('success', `Deleted ${studentToDelete.name} (Roll #${studentToDelete.rollno}).`);
      setStudentToDelete(null);
      await Promise.all([loadStudents(), loadStats()]);
    } catch (err) {
      showToast('error', err.message || 'Failed to delete student.');
    } finally {
      setDeleting(false);
    }
  }

  function handleResetFilters() {
    setSearch('');
    setDepartment('');
    setSemester('');
  }

  return (
    <div className="layout">
      <Sidebar
        activeView={activeView}
        onNavigate={handleNavigate}
        totalStudents={stats.totalStudents}
      />

      <main className="main-content">
        <Toast toast={toast} onDismiss={() => setToast(null)} />

        {activeView === 'dashboard' && (
          <DashboardView
            stats={stats}
            onAddClick={() => handleNavigate('add')}
            onViewAllClick={() => handleNavigate('students')}
          />
        )}

        {activeView === 'students' && (
          <div className="view-stack">
            <div className="page-header">
              <div>
                <h2>Student Directory</h2>
                <p className="muted">
                  Search, filter, edit, and delete student records persisted in MongoDB.
                </p>
              </div>
              <button type="button" className="btn btn-primary" onClick={() => handleNavigate('add')}>
                + Add Student
              </button>
            </div>

            <SearchFilterBar
              search={search}
              department={department}
              semester={semester}
              onSearchChange={setSearch}
              onDepartmentChange={setDepartment}
              onSemesterChange={setSemester}
              onReset={handleResetFilters}
            />

            <StudentTable
              students={students}
              loading={loading}
              onEdit={handleEditStart}
              onDelete={(student) => setStudentToDelete(student)}
            />
          </div>
        )}

        {activeView === 'add' && (
          <StudentForm
            editingStudent={editingStudent}
            onSubmit={handleFormSubmit}
            onCancel={() => {
              setEditingStudent(null);
              setActiveView('students');
            }}
            saving={saving}
          />
        )}
      </main>

      <ConfirmModal
        student={studentToDelete}
        deleting={deleting}
        onCancel={() => setStudentToDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
