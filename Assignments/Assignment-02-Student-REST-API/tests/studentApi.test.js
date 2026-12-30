const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Student = require('../models/Student');
const { app } = require('../server');

const TEST_DB_URI = process.env.TEST_MONGO_URI || 'mongodb://127.0.0.1:27017/StudentDB_A2_Test';

describe('Assignment 02 - Student REST API (CRUD)', () => {
  let server;
  let baseUrl;
  let createdId;

  before(async () => {
    await connectDB(TEST_DB_URI);
    await Student.deleteMany({});
    await Student.syncIndexes();

    await new Promise((resolve) => {
      server = app.listen(0, '127.0.0.1', () => {
        const { port } = server.address();
        baseUrl = `http://127.0.0.1:${port}`;
        resolve();
      });
    });
  });

  after(async () => {
    await Student.deleteMany({});
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
  });

  it('POST /students creates a new student (201)', async () => {
    const res = await fetch(`${baseUrl}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Aarav Sharma',
        email: 'aarav@example.com',
        rollno: 101
      })
    });
    assert.equal(res.status, 201);
    const data = await res.json();
    assert.ok(data._id);
    assert.equal(data.name, 'Aarav Sharma');
    assert.equal(data.email, 'aarav@example.com');
    assert.equal(data.rollno, 101);
    createdId = data._id;
  });

  it('POST /students rejects duplicate email with 409', async () => {
    const res = await fetch(`${baseUrl}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Duplicate',
        email: 'aarav@example.com',
        rollno: 102
      })
    });
    assert.equal(res.status, 409);
  });

  it('POST /students rejects invalid payload with 400', async () => {
    const res = await fetch(`${baseUrl}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'X', email: 'bad', rollno: 0 })
    });
    assert.equal(res.status, 400);
    const data = await res.json();
    assert.ok(data.errors.name);
    assert.ok(data.errors.email);
    assert.ok(data.errors.rollno);
  });

  it('GET /students retrieves all students (200)', async () => {
    const res = await fetch(`${baseUrl}/students`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.ok(Array.isArray(data));
    assert.equal(data.length, 1);
  });

  it('GET /students/:id retrieves a single student (200)', async () => {
    const res = await fetch(`${baseUrl}/students/${createdId}`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data._id, createdId);
    assert.equal(data.name, 'Aarav Sharma');
  });

  it('GET /students/:id rejects malformed MongoDB ObjectId (400)', async () => {
    const res = await fetch(`${baseUrl}/students/not-a-valid-id`);
    assert.equal(res.status, 400);
    const data = await res.json();
    assert.equal(data.message, 'Invalid student ID');
  });

  it('GET /students/:id returns 404 for missing record', async () => {
    const missingId = new mongoose.Types.ObjectId().toString();
    const res = await fetch(`${baseUrl}/students/${missingId}`);
    assert.equal(res.status, 404);
    const data = await res.json();
    assert.equal(data.message, 'Student not found');
  });

  it('PUT /students/:id updates an existing student (200)', async () => {
    const res = await fetch(`${baseUrl}/students/${createdId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Aarav K. Sharma',
        rollno: 105
      })
    });
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.name, 'Aarav K. Sharma');
    assert.equal(data.rollno, 105);
  });

  it('PUT /students/:id rejects empty update body (400)', async () => {
    const res = await fetch(`${baseUrl}/students/${createdId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({})
    });
    assert.equal(res.status, 400);
  });

  it('DELETE /students/:id deletes the student record (200)', async () => {
    const res = await fetch(`${baseUrl}/students/${createdId}`, {
      method: 'DELETE'
    });
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.message, 'Student deleted successfully');

    const check = await fetch(`${baseUrl}/students/${createdId}`);
    assert.equal(check.status, 404);
  });

  it('handles malformed JSON request body with 400', async () => {
    const res = await fetch(`${baseUrl}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{bad json'
    });
    assert.equal(res.status, 400);
    const data = await res.json();
    assert.match(data.message, /Malformed JSON/i);
  });
});
