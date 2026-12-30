/**
 * Experiment 6: Express HTML Routes using the Node.js fs Module
 * Serves separate HTML files for /, /about, and /contact via fs.promises.readFile.
 */

const express = require('express');
const fs = require('node:fs/promises');
const path = require('node:path');

const PORT = Number(process.env.PORT) || 3006;
const PUBLIC_DIR = path.join(__dirname, 'public');

/**
 * Helper to read and send a file from the public folder using the fs module.
 */
async function sendFileWithFs(res, fileName, contentType) {
  const filePath = path.join(PUBLIC_DIR, fileName);
  const content = await fs.readFile(filePath, 'utf8');
  res.status(200).type(contentType).send(content);
}

function createApp() {
  const app = express();

  app.get('/', async (_req, res, next) => {
    try {
      await sendFileWithFs(res, 'index.html', 'text/html');
    } catch (err) {
      next(err);
    }
  });

  app.get('/about', async (_req, res, next) => {
    try {
      await sendFileWithFs(res, 'about.html', 'text/html');
    } catch (err) {
      next(err);
    }
  });

  app.get('/contact', async (_req, res, next) => {
    try {
      await sendFileWithFs(res, 'contact.html', 'text/html');
    } catch (err) {
      next(err);
    }
  });

  app.get('/styles.css', async (_req, res, next) => {
    try {
      await sendFileWithFs(res, 'styles.css', 'text/css');
    } catch (err) {
      next(err);
    }
  });

  // 404 handler for unknown routes
  app.use((req, res) => {
    res
      .status(404)
      .type('text/html')
      .send(`<h1>404 — Page Not Found</h1><p>No route matches <code>${req.path}</code>.</p><a href="/">Go Home</a>`);
  });

  // Error-handling middleware
  app.use((err, _req, res, _next) => {
    console.error('[Experiment 06 Error]', err.message);
    res.status(500).type('text/html').send('<h1>500 — Internal Server Error</h1>');
  });

  return app;
}

if (require.main === module) {
  const app = createApp();
  app.listen(PORT, () => {
    console.log(`Experiment 06 Express HTML Server running at http://localhost:${PORT}`);
    console.log('Routes: GET /, GET /about, GET /contact');
  });
}

module.exports = { createApp };
