require('dotenv').config();
const path = require('path');
const express = require('express');
const connectDB = require('./config/db');
const Student = require('./models/Student');
const { validateStudentInput } = require('./middleware/validation');

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function wantsJson(req) {
  const accept = req.headers.accept || '';
  return req.is('application/json') || accept.includes('application/json');
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderStatusPage({ title, heading, message, details = [], isError = false }) {
  const detailHtml = details.length
    ? `<ul class="detail-list">${details
        .map((item) => `<li><strong>${escapeHtml(item.label)}:</strong> ${escapeHtml(item.value)}</li>`)
        .join('')}</ul>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <main class="page-wrapper">
    <section class="card status-card ${isError ? 'status-error' : 'status-success'}">
      <div class="status-badge">${isError ? 'Registration Error' : 'Registration Confirmed'}</div>
      <h1>${escapeHtml(heading)}</h1>
      <p class="subtitle">${escapeHtml(message)}</p>
      ${detailHtml}
      <a class="btn btn-primary" href="/">Register Another Student</a>
    </section>
  </main>
</body>
</html>`;
}

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'studentapp',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 }).select('name email rollno createdAt');
    res.json({ count: students.length, students });
  } catch (err) {
    res.status(500).json({ message: 'Failed to retrieve student records.' });
  }
});

app.post('/add-student', async (req, res) => {
  const { isValid, errors, sanitized } = validateStudentInput(req.body);

  if (!isValid) {
    if (wantsJson(req)) {
      return res.status(400).json({
        message: 'Validation failed. Please correct the highlighted fields.',
        errors
      });
    }
    const details = Object.entries(errors).map(([label, value]) => ({ label, value }));
    return res.status(400).send(
      renderStatusPage({
        title: 'Validation Error | Student Registration',
        heading: 'Please Check Your Details',
        message: 'Some fields did not pass validation.',
        details,
        isError: true
      })
    );
  }

  try {
    const student = await Student.create(sanitized);

    if (wantsJson(req)) {
      return res.status(201).json({
        message: 'Student saved successfully!',
        student: {
          id: student._id,
          name: student.name,
          email: student.email,
          rollno: student.rollno,
          createdAt: student.createdAt
        }
      });
    }

    return res.status(201).send(
      renderStatusPage({
        title: 'Success | Student Registration',
        heading: 'Student saved successfully!',
        message: 'The student record has been stored in MongoDB.',
        details: [
          { label: 'Name', value: student.name },
          { label: 'Email', value: student.email },
          { label: 'Roll Number', value: student.rollno }
        ]
      })
    );
  } catch (err) {
    if (err.code === 11000) {
      const duplicateField = err.keyPattern && err.keyPattern.rollno ? 'rollno' : 'email';
      const msg =
        duplicateField === 'rollno'
          ? `A student with roll number ${sanitized.rollno} is already registered.`
          : `A student with email "${sanitized.email}" is already registered.`;

      if (wantsJson(req)) {
        return res.status(409).json({
          message: msg,
          errors: { [duplicateField]: msg }
        });
      }

      return res.status(409).send(
        renderStatusPage({
          title: 'Duplicate Record | Student Registration',
          heading: 'Student Already Registered',
          message: msg,
          isError: true
        })
      );
    }

    if (err.name === 'ValidationError') {
      const fieldErrors = {};
      Object.keys(err.errors).forEach((key) => {
        fieldErrors[key] = err.errors[key].message;
      });
      if (wantsJson(req)) {
        return res.status(400).json({ message: 'Validation failed.', errors: fieldErrors });
      }
      return res.status(400).send(
        renderStatusPage({
          title: 'Validation Error | Student Registration',
          heading: 'Validation Error',
          message: 'Please review the submitted student details.',
          details: Object.entries(fieldErrors).map(([label, value]) => ({ label, value })),
          isError: true
        })
      );
    }

    console.error('Error saving student:', err);
    if (wantsJson(req)) {
      return res.status(500).json({ message: 'Internal server error while saving student.' });
    }
    return res.status(500).send(
      renderStatusPage({
        title: 'Server Error | Student Registration',
        heading: 'Error saving student',
        message: 'An unexpected error occurred while saving to MongoDB. Please try again.',
        isError: true
      })
    );
  }
});

app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
});

async function startServer() {
  try {
    await connectDB();
    const server = app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
    return server;
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
}

if (require.main === module) {
  startServer();
}

module.exports = { app, startServer };
