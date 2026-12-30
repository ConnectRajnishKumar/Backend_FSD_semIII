const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateStudentInput(payload = {}) {
  const errors = {};

  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
  const rawRoll = payload.rollno;
  const rollno = rawRoll === '' || rawRoll === undefined || rawRoll === null ? NaN : Number(rawRoll);

  if (!name) {
    errors.name = 'Student name is required.';
  } else if (name.length < 2) {
    errors.name = 'Student name must be at least 2 characters long.';
  } else if (name.length > 100) {
    errors.name = 'Student name cannot exceed 100 characters.';
  }

  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (Number.isNaN(rollno)) {
    errors.rollno = 'Roll number is required and must be a number.';
  } else if (!Number.isInteger(rollno) || rollno < 1) {
    errors.rollno = 'Roll number must be a positive whole number.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized: { name, email, rollno }
  };
}

module.exports = { validateStudentInput };
