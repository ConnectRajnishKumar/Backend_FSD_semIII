/**
 * Experiment 9: Student REST API Server
 * Express + MongoDB + Mongoose API exposing CRUD endpoints under /students.
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');
const { errorHandler } = require('./middleware/errorHandler');

const PORT = Number(process.env.PORT) || 3009;

function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', service: 'student-rest-api' });
  });

  app.use('/students', studentRoutes);

  app.use((req, res) => {
    res.status(404).json({ error: `Route ${req.method} ${req.path} not found` });
  });

  app.use(errorHandler);
  return app;
}

async function startServer() {
  await connectDB();
  const app = createApp();
  app.listen(PORT, () => {
    console.log(`Experiment 09 Student REST API running at http://localhost:${PORT}`);
    console.log('Endpoints: POST /students, GET /students, PUT /students/:id, DELETE /students/:id');
  });
}

if (require.main === module) {
  startServer().catch((err) => {
    console.error('Failed to start server:', err.message);
    process.exitCode = 1;
  });
}

module.exports = { createApp };
