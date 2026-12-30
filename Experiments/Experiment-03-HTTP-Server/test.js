/**
 * Smoke test for Experiment 3 HTTP Server.
 * Spins up the server on an ephemeral port, verifies status codes, headers, and bodies.
 */

const assert = require('node:assert/strict');
const http = require('node:http');
const { createAppServer } = require('./server');

function request(port, path) {
  return new Promise((resolve, reject) => {
    const req = http.get({ hostname: '127.0.0.1', port, path }, (res) => {
      let body = '';
      res.on('data', (chunk) => {
        body += chunk;
      });
      res.on('end', () => {
        resolve({ statusCode: res.statusCode, headers: res.headers, body });
      });
    });
    req.on('error', reject);
  });
}

async function runTests() {
  const server = createAppServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  try {
    // 1. Root route
    const home = await request(port, '/');
    assert.equal(home.statusCode, 200);
    assert.equal(home.body.trim(), 'Hello World');
    assert.match(home.headers['content-type'], /text\/plain/);
    assert.equal(home.headers['x-experiment'], '03-HTTP-Server');
    console.log('PASS: GET / returned 200, "Hello World", and expected headers');

    // 2. Headers inspection route
    const headersRes = await request(port, '/headers');
    assert.equal(headersRes.statusCode, 200);
    const headersJson = JSON.parse(headersRes.body);
    assert.equal(headersJson.statusCode, 200);
    assert.equal(headersJson.responseHeaders['X-Powered-By'], 'Node.js Core HTTP');
    console.log('PASS: GET /headers returned JSON header details');

    // 3. Health route
    const health = await request(port, '/health');
    assert.equal(health.statusCode, 200);
    assert.equal(JSON.parse(health.body).status, 'ok');
    console.log('PASS: GET /health returned ok status');

    // 4. 404 route
    const missing = await request(port, '/does-not-exist');
    assert.equal(missing.statusCode, 404);
    assert.equal(JSON.parse(missing.body).error, 'Not Found');
    console.log('PASS: Unknown route returned 404 JSON error');
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

runTests().catch((err) => {
  console.error('FAIL:', err.message);
  process.exitCode = 1;
});
