require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { router: filesRouter } = require('./routes/filesRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const ALLOWED_ORIGINS = (process.env.CLIENT_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || ALLOWED_ORIGINS.includes(origin) || ALLOWED_ORIGINS.includes('*')) {
        return callback(null, true);
      }
      const corsError = new Error(`Origin not allowed by CORS: ${origin}`);
      corsError.statusCode = 403;
      return callback(corsError);
    }
  })
);

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'fsd-notes-portal-backend',
    timestamp: new Date().toISOString()
  });
});

app.use(filesRouter);
app.use(notFoundHandler);
app.use(errorHandler);

function startServer() {
  const server = app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
  return server;
}

if (require.main === module) {
  startServer();
}

module.exports = { app, startServer };
