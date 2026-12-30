const mongoose = require('mongoose');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateObjectId(req, res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: 'Invalid student ID' });
  }
  return next();
}

function validateStudentBody(options = { partial: false }) {
  return (req, res, next) => {
    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return res.status(400).json({ message: 'Request body must be a valid JSON object' });
    }

    const errors = {};
    const updates = {};

    const hasName = Object.prototype.hasOwnProperty.call(body, 'name');
    const hasEmail = Object.prototype.hasOwnProperty.call(body, 'email');
    const hasRoll = Object.prototype.hasOwnProperty.call(body, 'rollno');

    if (options.partial && !hasName && !hasEmail && !hasRoll) {
      return res.status(400).json({
        message: 'Provide at least one field (name, email, or rollno) to update'
      });
    }

    if (!options.partial || hasName) {
      const name = typeof body.name === 'string' ? body.name.trim() : '';
      if (!name) {
        errors.name = 'Name is required';
      } else if (name.length < 2 || name.length > 100) {
        errors.name = 'Name must be between 2 and 100 characters';
      } else {
        updates.name = name;
      }
    }

    if (!options.partial || hasEmail) {
      const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
      if (!email) {
        errors.email = 'Email is required';
      } else if (!EMAIL_REGEX.test(email)) {
        errors.email = 'Please provide a valid email address';
      } else {
        updates.email = email;
      }
    }

    if (!options.partial || hasRoll) {
      const raw = body.rollno;
      const rollno = raw === '' || raw === null || raw === undefined ? NaN : Number(raw);
      if (Number.isNaN(rollno) || !Number.isInteger(rollno) || rollno < 1) {
        errors.rollno = 'Roll number must be a positive integer';
      } else {
        updates.rollno = rollno;
      }
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }

    req.validatedBody = updates;
    return next();
  };
}

module.exports = {
  validateObjectId,
  validateStudentBody
};
