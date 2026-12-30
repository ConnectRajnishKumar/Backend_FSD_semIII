/**
 * Experiment 4: GraphQL API Server
 * Uses Express and graphql-http (the modern official successor to express-graphql).
 */

const express = require('express');
const { createHandler } = require('graphql-http/lib/use/express');
const { schema, createRootResolvers } = require('./schema');

const PORT = Number(process.env.PORT) || 3004;

function createApp() {
  const app = express();
  const rootValue = createRootResolvers();

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', endpoint: '/graphql' });
  });

  // Minimal offline-friendly GraphQL tester page
  app.get('/', (_req, res) => {
    res.type('html').send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Experiment 04 — GraphQL Explorer</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 820px; margin: 2rem auto; padding: 0 1rem; background: #0f172a; color: #e2e8f0; }
    textarea, pre { width: 100%; box-sizing: border-box; font-family: ui-monospace, monospace; background: #1e293b; color: #f8fafc; border: 1px solid #334155; border-radius: 8px; padding: 0.75rem; }
    button { margin-top: 0.75rem; padding: 0.6rem 1.25rem; background: #38bdf8; color: #0f172a; border: 0; border-radius: 6px; font-weight: 600; cursor: pointer; }
  </style>
</head>
<body>
  <h1>Experiment 04 — GraphQL API</h1>
  <p>Send queries and mutations to <code>POST /graphql</code>.</p>
  <textarea id="query" rows="10">{
  hello
  students {
    id
    name
    age
    course
  }
}</textarea>
  <button id="run">Run Query</button>
  <h3>Response</h3>
  <pre id="output">Click "Run Query" to test the API.</pre>
  <script>
    document.getElementById('run').addEventListener('click', async () => {
      const query = document.getElementById('query').value;
      const res = await fetch('/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });
      const json = await res.json();
      document.getElementById('output').textContent = JSON.stringify(json, null, 2);
    });
  </script>
</body>
</html>`);
  });

  app.all('/graphql', createHandler({ schema, rootValue }));

  app.use((err, _req, res, _next) => {
    console.error('[GraphQL Server Error]', err);
    res.status(500).json({ error: 'Internal Server Error' });
  });

  return app;
}

if (require.main === module) {
  const app = createApp();
  app.listen(PORT, () => {
    console.log(`Experiment 04 GraphQL API running at http://localhost:${PORT}`);
    console.log(`GraphQL endpoint: http://localhost:${PORT}/graphql`);
  });
}

module.exports = { createApp };
