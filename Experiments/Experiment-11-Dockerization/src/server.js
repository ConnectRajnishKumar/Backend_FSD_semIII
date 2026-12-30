/**
 * Experiment 11: Dockerized Node.js + Express + MongoDB Application
 * Supports graceful shutdown for clean Docker container lifecycle handling.
 */

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const Student = require('./models/Student');

const PORT = Number(process.env.PORT) || 3011;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/studentDB_docker';

function createApp() {
  const app = express();
  app.use(express.json());

  app.get('/health', (_req, res) => {
    const dbConnected = mongoose.connection.readyState === 1;
    res.status(dbConnected ? 200 : 503).json({
      status: dbConnected ? 'ok' : 'degraded',
      database: dbConnected ? 'connected' : 'disconnected',
      environment: process.env.NODE_ENV || 'development',
    });
  });

  app.get('/', (_req, res) => {
    res.json({
      message: 'Experiment 11 Dockerized Node.js + MongoDB API is running!',
      endpoints: ['GET /health', 'GET /students', 'POST /students', 'DELETE /students/:id'],
    });
  });

  app.get('/students', async (_req, res, next) => {
    try {
      const students = await Student.find().sort({ createdAt: -1 });
      res.json({ count: students.length, data: students });
    } catch (err) {
      next(err);
    }
  });

  app.post('/students', async (req, res, next) => {
    try {
      const { name, age, email, course } = req.body;
      const student = await Student.create({ name, age, email, course });
      res.status(201).json({ data: student });
    } catch (err) {
      next(err);
    }
  });

  app.delete('/students/:id', async (req, res, next) => {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ error: 'Invalid student ID format' });
      }
      const deleted = await Student.findByIdAndDelete(req.params.id);
      if (!deleted) return res.status(404).json({ error: 'Student not found' });
      return res.json({ message: 'Student deleted', data: deleted });
    } catch (err) {
      next(err);
    }
  });

  app.use((err, _req, res, _next) => {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Student email already exists' });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    console.error('[Docker App Error]', err.message);
    return res.status(500).json({ error: 'Internal Server Error' });
  });

  return app;
}

async function start() {
  await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  console.log('Connected to MongoDB:', mongoose.connection.name);

  const app = createApp();
  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Dockerized API listening on http://0.0.0.0:${PORT}`);
  });

  // Handle Docker stop signals cleanly
  const shutdown = async (signal) => {
    console.log(`Received ${signal}. Closing server gracefully...`);
    server.close(async () => {
      await mongoose.disconnect();
      process.exit(0);
    });
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

if (require.main === module) {
  start().catch((err) => {
    console.error('Startup failed:', err.message);
    process.exitCode = 1;
  });
}

module.exports = { createApp };
