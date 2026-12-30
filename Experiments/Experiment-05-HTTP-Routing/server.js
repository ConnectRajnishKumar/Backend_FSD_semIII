/**
 * Experiment 5: HTTP Routing (GET, POST, PUT, DELETE) in Core Node.js
 * Implements REST-style routes without Express, with JSON parsing and error handling.
 */

const http = require('node:http');
const { createStore } = require('./data');
const { sendJson, parseJsonBody } = require('./utils');

const PORT = Number(process.env.PORT) || 3005;

function createAppServer() {
  const store = createStore();

  return http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const pathname = url.pathname;
    const method = req.method;

    try {
      // Root overview route
      if (pathname === '/' && method === 'GET') {
        return sendJson(res, 200, {
          message: 'Experiment 05 HTTP Routing Server',
          routes: [
            'GET /students',
            'GET /students/:id',
            'POST /students',
            'PUT /students/:id',
            'DELETE /students/:id',
          ],
        });
      }

      // Collection routes: /students
      if (pathname === '/students') {
        if (method === 'GET') {
          return sendJson(res, 200, { count: store.getAll().length, data: store.getAll() });
        }

        if (method === 'POST') {
          const body = await parseJsonBody(req);
          if (!body.name || typeof body.name !== 'string') {
            return sendJson(res, 400, { error: 'Field "name" is required and must be a string.' });
          }
          const age = Number(body.age);
          if (!Number.isInteger(age) || age < 15 || age > 100) {
            return sendJson(res, 400, { error: 'Field "age" must be an integer between 15 and 100.' });
          }
          if (!body.branch || typeof body.branch !== 'string') {
            return sendJson(res, 400, { error: 'Field "branch" is required and must be a string.' });
          }

          const created = store.create({
            name: body.name.trim(),
            age,
            branch: body.branch.trim(),
          });
          return sendJson(res, 201, { message: 'Student created', data: created });
        }

        return sendJson(res, 405, { error: `Method ${method} not allowed on /students` });
      }

      // Item routes: /students/:id
      const match = pathname.match(/^\/students\/(\d+)$/);
      if (match) {
        const id = Number(match[1]);

        if (method === 'GET') {
          const student = store.getById(id);
          if (!student) return sendJson(res, 404, { error: `Student ${id} not found` });
          return sendJson(res, 200, { data: student });
        }

        if (method === 'PUT') {
          const body = await parseJsonBody(req);
          const payload = {};
          if (body.name !== undefined) payload.name = String(body.name).trim();
          if (body.branch !== undefined) payload.branch = String(body.branch).trim();
          if (body.age !== undefined) {
            const age = Number(body.age);
            if (!Number.isInteger(age) || age < 15 || age > 100) {
              return sendJson(res, 400, { error: 'Field "age" must be an integer between 15 and 100.' });
            }
            payload.age = age;
          }

          const updated = store.update(id, payload);
          if (!updated) return sendJson(res, 404, { error: `Student ${id} not found` });
          return sendJson(res, 200, { message: 'Student updated', data: updated });
        }

        if (method === 'DELETE') {
          const removed = store.remove(id);
          if (!removed) return sendJson(res, 404, { error: `Student ${id} not found` });
          return sendJson(res, 200, { message: 'Student deleted', data: removed });
        }

        return sendJson(res, 405, { error: `Method ${method} not allowed on /students/${id}` });
      }

      return sendJson(res, 404, { error: `Route ${method} ${pathname} not found` });
    } catch (err) {
      const status = err.statusCode || 500;
      return sendJson(res, status, { error: err.message || 'Internal Server Error' });
    }
  });
}

if (require.main === module) {
  const server = createAppServer();
  server.listen(PORT, () => {
    console.log(`Experiment 05 HTTP Routing Server running at http://localhost:${PORT}`);
  });
}

module.exports = { createAppServer };
