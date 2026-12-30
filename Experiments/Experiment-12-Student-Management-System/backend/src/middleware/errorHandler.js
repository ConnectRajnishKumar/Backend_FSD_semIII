/**
 * Centralized error-handling middleware for the SMS backend.
 */

function errorHandler(err, _req, res, _next) {
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid student ID format.' });
  }

  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: details.join(' '), details });
  }

  if (err.code === 11000) {
    const fields = Object.keys(err.keyPattern || {});
    return res.status(409).json({
      error: `A student with this ${fields.join(', ')} already exists.`,
    });
  }

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Malformed JSON body.' });
  }

  console.error('[SMS API Error]', err.message);
  return res.status(err.statusCode || 500).json({
    error: err.message || 'Internal Server Error',
  });
}

module.exports = { errorHandler };
