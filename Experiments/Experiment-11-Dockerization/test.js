/**
 * Integration test for Experiment 11 API (runs directly against local MongoDB).
 */

const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { createApp } = require('./src/server');

const TEST_URI = process.env.TEST_MONGODB_URI || 'mongodb://127.0.0.1:27017/studentDB_exp11_test';

async function runTests() {
  await mongoose.connect(TEST_URI, { serverSelectionTimeoutMS: 5000 });
  await mongoose.connection.dropDatabase();

  const app = createApp();
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  try {
    let res = await fetch(`${base}/health`);
    assert.equal(res.status, 200);
    console.log('PASS: GET /health reported database connected');

    res = await fetch(`${base}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Docker Test Student',
        age: 21,
        email: 'docker.test@example.edu',
        course: 'B.Tech CSE',
      }),
    });
    assert.equal(res.status, 201);
    const created = (await res.json()).data;
    console.log(`PASS: POST /students created ${created._id}`);

    res = await fetch(`${base}/students`);
    assert.equal(res.status, 200);
    assert.equal((await res.json()).count, 1);
    console.log('PASS: GET /students returned 1 record');

    res = await fetch(`${base}/students/${created._id}`, { method: 'DELETE' });
    assert.equal(res.status, 200);
    console.log('PASS: DELETE /students/:id removed record');
  } finally {
    await new Promise((resolve) => server.close(resolve));
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
  }
}

runTests().catch((err) => {
  console.error('FAIL:', err.message);
  process.exitCode = 1;
});
