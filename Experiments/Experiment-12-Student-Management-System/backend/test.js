/**
 * Integration tests for Experiment 12 SMS Backend.
 */

const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { connectDB, disconnectDB } = require('./src/config/db');
const { createApp } = require('./src/server');

const TEST_URI = process.env.TEST_MONGODB_URI || 'mongodb://127.0.0.1:27017/sms_exp12_test';

async function runTests() {
  await connectDB(TEST_URI);
  await mongoose.connection.dropDatabase();

  const app = createApp();
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}/api`;

  try {
    // Health
    let res = await fetch(`${base}/health`);
    assert.equal(res.status, 200);
    console.log('PASS: GET /api/health returned 200');

    // Create student
    res = await fetch(`${base}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Rajnish Kumar',
        rollNumber: 'cse-2026-001',
        email: 'rajnish.sms@example.edu',
        age: 21,
        course: 'B.Tech CSE',
        semester: 3,
        status: 'Active',
      }),
    });
    assert.equal(res.status, 201);
    const created = (await res.json()).data;
    assert.equal(created.rollNumber, 'CSE-2026-001');
    console.log('PASS: POST /api/students created student with uppercased rollNumber');

    // Stats endpoint
    res = await fetch(`${base}/students/stats`);
    assert.equal(res.status, 200);
    const stats = await res.json();
    assert.equal(stats.total, 1);
    assert.equal(stats.active, 1);
    assert.equal(stats.avgAge, 21);
    assert.equal(stats.courseCount, 1);
    console.log('PASS: GET /api/students/stats returned accurate metrics');

    // Search filter
    res = await fetch(`${base}/students?search=rajnish`);
    assert.equal(res.status, 200);
    assert.equal((await res.json()).count, 1);
    console.log('PASS: Search query matched student');

    // Update student
    res = await fetch(`${base}/students/${created._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ age: 22, status: 'Graduated' }),
    });
    assert.equal(res.status, 200);
    const updated = (await res.json()).data;
    assert.equal(updated.age, 22);
    assert.equal(updated.status, 'Graduated');
    console.log('PASS: PUT /api/students/:id updated student');

    // Delete student
    res = await fetch(`${base}/students/${created._id}`, { method: 'DELETE' });
    assert.equal(res.status, 200);
    console.log('PASS: DELETE /api/students/:id removed student');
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
