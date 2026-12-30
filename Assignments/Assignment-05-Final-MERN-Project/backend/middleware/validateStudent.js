const mongoose = require('mongoose');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_FIELDS = ['name', 'email', 'rollno', 'department', 'course', 'semester'];

function validateObjectId(req, res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: 'Invalid student ID format' });
  }
  return next();
}

function validateStudentBody(options = { partial: false }) {
  return (req, res, next) => {
    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return res.status(400).json({ message: 'Request body must be a valid JSON object' });
    }

    const providedFields = ALLOWED_FIELDS.filter((field) =>
      Object.prototype.hasOwnProperty.call(body, field)
    );

    if (options.partial && providedFields.length === 0) {
      return res.status(400).json({
        message: 'Provide at least one student field to update'
      });
    }

    const errors = {};
    const sanitized = {};

    const check = (field) => !options.partial || providedFields.includes(field);

    if (check('name')) {
      const name = typeof body.name === 'string' ? body.name.trim() : '';
      if (!name || name.length < 2 || name.length > 100) {
        errors.name = 'Name must be between 2 and 100 characters';
      } else {
        sanitized.name = name;
      }
    }

    if (check('email')) {
      const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
      if (!email || !EMAIL_REGEX.test(email)) {
        errors.email = 'Please provide a valid email address';
      } else {
        sanitized.email = email;
      }
    }

    if (check('rollno')) {
      const rawRoll = body.rollno;
      const rollno = rawRoll === '' || rawRoll === null || rawRoll === undefined ? NaN : Number(rawRoll);
      if (Number.isNaN(rollno) || !Number.isInteger(rollno) || rollno < 1) {
        errors.rollno = 'Roll number must be a positive whole number';
      } else {
        sanitized.rollno = rollno;
      }
    }

    if (check('department')) {
      const department = typeof body.department === 'string' ? body.department.trim() : '';
      if (!department || department.length > 80) {
        errors.department = 'Department is required (max 80 characters)';
      } else {
        sanitized.department = department;
      }
    }

    if (check('course')) {
      const course = typeof body.course === 'string' ? body.course.trim() : '';
      if (!course || course.length > 80) {
        errors.course = 'Course is required (max 80 characters)';
      } else {
        sanitized.course = course;
      }
    }

    if (check('semester')) {
      const rawSem = body.semester;
      const semester = rawSem === '' || rawSem === null || rawSem === undefined ? NaN : Number(rawSem);
      if (Number.isNaN(semester) || !Number.isInteger(semester) || semester < 1 || semester > 12) {
        errors.semester = 'Semester must be a whole number between 1 and 12';
      } else {
        sanitized.semester = semester;
      }
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }

    req.validatedBody = sanitized;
    return next();
  };
}

module.exports = {
  validateObjectId,
  validateStudentBody
};
