/**
 * Thin API client wrapping the Express Student Management System REST endpoints.
 */

const API_BASE = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });

  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(payload.error || `Request failed with status ${res.status}`);
  }
  return payload;
}

export function fetchStudents({ search = '', course = 'All' } = {}) {
  const params = new URLSearchParams();
  if (search.trim()) params.set('search', search.trim());
  if (course && course !== 'All') params.set('course', course);
  const query = params.toString() ? `?${params.toString()}` : '';
  return request(`/students${query}`);
}

export function fetchStats() {
  return request('/students/stats');
}

export function createStudent(student) {
  return request('/students', {
    method: 'POST',
    body: JSON.stringify(student),
  });
}

export function updateStudent(id, updates) {
  return request(`/students/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

export function deleteStudent(id) {
  return request(`/students/${id}`, { method: 'DELETE' });
}
