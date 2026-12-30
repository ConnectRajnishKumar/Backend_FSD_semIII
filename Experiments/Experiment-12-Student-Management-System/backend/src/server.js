/**
 * Experiment 12: Student Management System Backend Server
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { connectDB, disconnectDB } = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');
const { errorHandler } = require('./middleware/errorHandler');

const PORT = Number(process.env.PORT) || 5000;

function createApp() {
  const app = express();

  const allowedOrigins = (process.env.CLIENT_ORIGIN || '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin: allowedOrigins.length > 0 ? allowedOrigins : true,
    })
  );
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    const connected = mongoose.connection.readyState === 1;
    res.status(connected ? 200 : 503).json({
      status: connected ? 'ok' : 'degraded',
      database: connected ? 'connected' : 'disconnected',
    });
  });

  app.use('/api/students', studentRoutes);

  app.use((req, res) => {
    res.status(404).json({ error: `Endpoint ${req.method} ${req.path} not found.` });
  });

  app.use(errorHandler);
  return app;
}

async function start() {
  await connectDB();
  const app = createApp();
  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`SMS Backend API running on http://0.0.0.0:${PORT}`);
  });

  const shutdown = async (signal) => {
    console.log(`Received ${signal}, shutting down gracefully...`);
    server.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
  };
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

if (require.main === module) {
  start().catch((err) => {
    console.error('SMS Backend failed to start:', err.message);
    process.exitCode = 1;
  });
}

module.exports = { createApp };
