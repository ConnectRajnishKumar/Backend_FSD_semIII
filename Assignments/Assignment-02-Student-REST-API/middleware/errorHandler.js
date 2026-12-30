function notFoundHandler(req, res) {
  res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
}

function errorHandler(err, req, res, _next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Malformed JSON in request body' });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid student ID' });
  }

  if (err.name === 'ValidationError') {
    const errors = {};
    Object.keys(err.errors).forEach((key) => {
      errors[key] = err.errors[key].message;
    });
    return res.status(400).json({ message: 'Validation failed', errors });
  }

  if (err.code === 11000) {
    const field = err.keyPattern ? Object.keys(err.keyPattern)[0] : 'field';
    return res.status(409).json({
      message: `Duplicate value for ${field}. A student with this ${field} already exists.`
    });
  }

  console.error('Unhandled API Error:', err);
  return res.status(500).json({ message: 'Internal server error' });
}

module.exports = {
  notFoundHandler,
  errorHandler
};
