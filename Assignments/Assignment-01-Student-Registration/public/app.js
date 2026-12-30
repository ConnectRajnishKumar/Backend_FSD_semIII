const form = document.getElementById('registration-form');
const submitBtn = document.getElementById('submit-btn');
const feedbackEl = document.getElementById('feedback');
const studentListEl = document.getElementById('student-list');
const studentCountEl = document.getElementById('student-count');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showFeedback(type, message) {
  feedbackEl.className = `feedback ${type}`;
  feedbackEl.textContent = message;
}

function clearFeedback() {
  feedbackEl.className = 'feedback hidden';
  feedbackEl.textContent = '';
}

function clearFieldErrors() {
  ['name', 'email', 'rollno'].forEach((field) => {
    const input = document.getElementById(field);
    const errorEl = document.getElementById(`error-${field}`);
    if (input) input.classList.remove('invalid');
    if (errorEl) errorEl.textContent = '';
  });
}

function setFieldErrors(errors = {}) {
  Object.entries(errors).forEach(([field, message]) => {
    const input = document.getElementById(field);
    const errorEl = document.getElementById(`error-${field}`);
    if (input) input.classList.add('invalid');
    if (errorEl) errorEl.textContent = message;
  });
}

function validateClient(data) {
  const errors = {};
  if (!data.name || data.name.length < 2) {
    errors.name = 'Please enter at least 2 characters for the student name.';
  }
  if (!data.email || !EMAIL_REGEX.test(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  const roll = Number(data.rollno);
  if (!data.rollno || Number.isNaN(roll) || !Number.isInteger(roll) || roll < 1) {
    errors.rollno = 'Please enter a positive whole number.';
  }
  return errors;
}

function renderStudents(students = []) {
  studentCountEl.textContent = `${students.length} ${students.length === 1 ? 'student' : 'students'}`;
  studentListEl.textContent = '';

  if (!students.length) {
    const li = document.createElement('li');
    li.className = 'empty-state';
    li.textContent = 'No students registered yet.';
    studentListEl.appendChild(li);
    return;
  }

  students.slice(0, 6).forEach((student) => {
    const li = document.createElement('li');
    li.className = 'student-item';

    const meta = document.createElement('div');
    meta.className = 'student-meta';

    const name = document.createElement('span');
    name.className = 'student-name';
    name.textContent = student.name;

    const email = document.createElement('span');
    email.className = 'student-email';
    email.textContent = student.email;

    const roll = document.createElement('span');
    roll.className = 'roll-badge';
    roll.textContent = `Roll #${student.rollno}`;

    meta.appendChild(name);
    meta.appendChild(email);
    li.appendChild(meta);
    li.appendChild(roll);
    studentListEl.appendChild(li);
  });
}

async function loadStudents() {
  try {
    const response = await fetch('/api/students');
    if (!response.ok) return;
    const data = await response.json();
    renderStudents(data.students);
  } catch {
    // Ignore background list refresh failures
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearFeedback();
  clearFieldErrors();

  const payload = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    rollno: form.rollno.value.trim()
  };

  const clientErrors = validateClient(payload);
  if (Object.keys(clientErrors).length > 0) {
    setFieldErrors(clientErrors);
    showFeedback('error', 'Please correct the highlighted fields and try again.');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Saving...';

  try {
    const response = await fetch('/add-student', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok) {
      if (result.errors) setFieldErrors(result.errors);
      showFeedback('error', result.message || 'Unable to register student.');
      return;
    }

    showFeedback(
      'success',
      `Student saved successfully! ${result.student.name} (Roll #${result.student.rollno}) has been registered.`
    );
    form.reset();
    await loadStudents();
  } catch {
    showFeedback('error', 'Network error. Please verify the server is running.');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Save Student';
  }
});

loadStudents();
