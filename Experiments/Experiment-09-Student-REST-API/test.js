/**
 * End-to-end integration test for Experiment 9 Student REST API.
 * Uses a dedicated temporary database "studentDB_exp9_test" and drops it on exit.
 */

const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { connectDB, disconnectDB } = require('./config/db');
const { createApp } = require('./server');

const TEST_URI = process.env.TEST_MONGODB_URI || 'mongodb://127.0.0.1:27017/studentDB_exp9_test';

async function runTests() {
  await connectDB(TEST_URI);
  await mongoose.connection.dropDatabase();

  const app = createApp();
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  try {
    // Health check
    let res = await fetch(`${base}/health`);
    assert.equal(res.status, 200);
    console.log('PASS: GET /health returned 200');

    // POST /students
    res = await fetch(`${base}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Rajnish Kumar',
        age: 21,
        email: 'rajnish.test@example.edu',
        course: 'B.Tech CSE',
        rollNumber: 'CSE-01',
      }),
    });
    assert.equal(res.status, 201);
    const created = (await res.json()).data;
    assert.ok(created._id);
    console.log(`PASS: POST /students created ${created._id}`);

    // Duplicate email -> 409
    res = await fetch(`${base}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Duplicate User',
        age: 22,
        email: 'rajnish.test@example.edu',
        course: 'B.Tech IT',
      }),
    });
    assert.equal(res.status, 409);
    console.log('PASS: Duplicate email rejected with 409 Conflict');

    // GET /students
    res = await fetch(`${base}/students`);
    assert.equal(res.status, 200);
    const list = await res.json();
    assert.equal(list.count, 1);
    console.log('PASS: GET /students returned 1 record');

    // PUT /students/:id
    res = await fetch(`${base}/students/${created._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ age: 22 }),
    });
    assert.equal(res.status, 200);
    const updated = (await res.json()).data;
    assert.equal(updated.age, 22);
    console.log('PASS: PUT /students/:id updated age to 22');

    // Invalid ObjectId -> 400
    res = await fetch(`${base}/students/not-an-id`);
    assert.equal(res.status, 400);
    console.log('PASS: Invalid ObjectId rejected with 400 Bad Request');

    // DELETE /students/:id
    res = await fetch(`${base}/students/${created._id}`, { method: 'DELETE' });
    assert.equal(res.status, 200);
    console.log('PASS: DELETE /students/:id deleted record');

    // Verify deleted -> 404
    res = await fetch(`${base}/students/${created._id}`);
    assert.equal(res.status, 404);
    console.log('PASS: GET deleted student returned 404 Not Found');
  } finally {
    await new Promise((resolve) => server.close(resolve));
    await mongoose.connection.dropDatabase();
    await disconnectDB();
  }
}

runTests().catch((err) => {
  console.error('FAIL:', err.message);
  process.exitCode = 1;
});
