/**
 * Automated tests for Experiment 5 HTTP Routing (GET, POST, PUT, DELETE).
 */

const assert = require('node:assert/strict');
const { createAppServer } = require('./server');

async function runTests() {
  const server = createAppServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  try {
    // GET all
    let res = await fetch(`${base}/students`);
    assert.equal(res.status, 200);
    let body = await res.json();
    assert.equal(body.count, 2);
    console.log('PASS: GET /students returned 2 seeded records');

    // POST new
    res = await fetch(`${base}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Neha Patel', age: 20, branch: 'ECE' }),
    });
    assert.equal(res.status, 201);
    body = await res.json();
    const createdId = body.data.id;
    assert.equal(body.data.name, 'Neha Patel');
    console.log(`PASS: POST /students created record #${createdId}`);

    // GET single
    res = await fetch(`${base}/students/${createdId}`);
    assert.equal(res.status, 200);
    body = await res.json();
    assert.equal(body.data.branch, 'ECE');
    console.log(`PASS: GET /students/${createdId} returned created record`);

    // PUT update
    res = await fetch(`${base}/students/${createdId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ age: 21 }),
    });
    assert.equal(res.status, 200);
    body = await res.json();
    assert.equal(body.data.age, 21);
    console.log(`PASS: PUT /students/${createdId} updated age to 21`);

    // DELETE
    res = await fetch(`${base}/students/${createdId}`, { method: 'DELETE' });
    assert.equal(res.status, 200);
    console.log(`PASS: DELETE /students/${createdId} removed record`);

    // Malformed JSON error
    res = await fetch(`${base}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{invalid-json',
    });
    assert.equal(res.status, 400);
    console.log('PASS: Malformed JSON returned 400 Bad Request');

    // Method not allowed
    res = await fetch(`${base}/students`, { method: 'DELETE' });
    assert.equal(res.status, 405);
    console.log('PASS: Unsupported method returned 405 Method Not Allowed');

    // Missing resource
    res = await fetch(`${base}/students/999`);
    assert.equal(res.status, 404);
    console.log('PASS: Unknown student ID returned 404 Not Found');
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

runTests().catch((err) => {
  console.error('FAIL:', err.message);
  process.exitCode = 1;
});
