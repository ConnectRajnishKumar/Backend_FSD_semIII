/**
 * Centralized Express error-handling middleware for Mongoose and HTTP errors.
 */

function errorHandler(err, _req, res, _next) {
  // Invalid MongoDB ObjectId
  if (err.name === 'CastError') {
    return res.status(400).json({
      error: 'Invalid ID format',
      details: err.message,
    });
  }

  // Mongoose schema validation error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      error: 'Validation failed',
      details: messages,
    });
  }

  // MongoDB duplicate key (e.g., duplicate email)
  if (err.code === 11000) {
    const fields = Object.keys(err.keyPattern || {});
    return res.status(409).json({
      error: `Duplicate value for unique field: ${fields.join(', ')}`,
    });
  }

  // Invalid JSON syntax from express.json()
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Malformed JSON request body' });
  }

  console.error('[API Error]', err);
  return res.status(err.statusCode || 500).json({
    error: err.message || 'Internal Server Error',
  });
}

module.exports = { errorHandler };
