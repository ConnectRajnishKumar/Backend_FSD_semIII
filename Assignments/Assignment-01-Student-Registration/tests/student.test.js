const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Student = require('../models/Student');
const { app } = require('../server');

const TEST_DB_URI = process.env.TEST_MONGO_URI || 'mongodb://127.0.0.1:27017/StudentDB_A1_Test';

describe('Assignment 01 - Student Registration App', () => {
  let server;
  let baseUrl;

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

  it('serves the registration HTML page at GET /', async () => {
    const res = await fetch(`${baseUrl}/`);
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.match(html, /Student Registration Form/);
    assert.match(html, /name="email"/);
    assert.match(html, /name="rollno"/);
  });

  it('registers a valid student via JSON POST /add-student and persists in MongoDB', async () => {
    const res = await fetch(`${baseUrl}/add-student`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: 'Aarav Sharma',
        email: 'Aarav@Example.com',
        rollno: 101
      })
    });
    assert.equal(res.status, 201);
    const body = await res.json();
    assert.equal(body.message, 'Student saved successfully!');
    assert.equal(body.student.email, 'aarav@example.com');

    const stored = await Student.findOne({ email: 'aarav@example.com' });
    assert.ok(stored);
    assert.equal(stored.rollno, 101);
  });

  it('registers a student via URL-encoded HTML form submission and returns confirmation HTML', async () => {
    const form = new URLSearchParams({
      name: 'Diya Patel',
      email: 'diya@example.com',
      rollno: '102'
    });
    const res = await fetch(`${baseUrl}/add-student`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'text/html' },
      body: form.toString()
    });
    assert.equal(res.status, 201);
    const html = await res.text();
    assert.match(html, /Student saved successfully!/);
    assert.match(html, /Diya Patel/);
  });

  it('rejects duplicate email registration with 409', async () => {
    const res = await fetch(`${baseUrl}/add-student`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: 'Duplicate User',
        email: 'aarav@example.com',
        rollno: 205
      })
    });
    assert.equal(res.status, 409);
    const body = await res.json();
    assert.match(body.message, /already registered/i);
  });

  it('rejects duplicate roll number registration with 409', async () => {
    const res = await fetch(`${baseUrl}/add-student`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: 'Another User',
        email: 'another@example.com',
        rollno: 101
      })
    });
    assert.equal(res.status, 409);
    const body = await res.json();
    assert.match(body.message, /roll number/i);
  });

  it('validates invalid input and returns field errors with 400', async () => {
    const res = await fetch(`${baseUrl}/add-student`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: 'A',
        email: 'not-an-email',
        rollno: -5
      })
    });
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.ok(body.errors.name);
    assert.ok(body.errors.email);
    assert.ok(body.errors.rollno);
  });

  it('lists saved students at GET /api/students', async () => {
    const res = await fetch(`${baseUrl}/api/students`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.count, 2);
  });

  it('returns health status at GET /health', async () => {
    const res = await fetch(`${baseUrl}/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, 'ok');
  });
});
