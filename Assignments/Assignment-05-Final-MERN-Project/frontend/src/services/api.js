const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || `Request failed (${response.status})`);
    error.status = response.status;
    error.fieldErrors = data.errors || null;
    throw error;
  }
  return data;
}

export function fetchStudents({ search = '', department = '', semester = '', sort = 'rollno' } = {}) {
  const params = new URLSearchParams();
  if (search.trim()) params.set('search', search.trim());
  if (department) params.set('department', department);
  if (semester) params.set('semester', String(semester));
  if (sort) params.set('sort', sort);
  const query = params.toString();
  return request(`/api/students${query ? `?${query}` : ''}`);
}

export function fetchStats() {
  return request('/api/students/stats');
}

export function createStudent(payload) {
  return request('/api/students', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function updateStudent(id, payload) {
  return request(`/api/students/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload)
  });
}

export function deleteStudent(id) {
  return request(`/api/students/${id}`, {
    method: 'DELETE'
  });
}
