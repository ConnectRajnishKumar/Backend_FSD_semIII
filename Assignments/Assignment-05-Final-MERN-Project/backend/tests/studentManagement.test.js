const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');

process.env.NODE_ENV = 'test';

const { connectDB, disconnectDB } = require('../config/db');
const Student = require('../models/Student');
const { app } = require('../server');

const TEST_DB_URI = process.env.TEST_MONGO_URI || 'mongodb://127.0.0.1:27017/StudentManagement_A5_Test';

describe('Assignment 05 - Student Management System Backend', () => {
  let server;
  let baseUrl;
  let studentId;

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
    await disconnectDB();
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
  });

  it('reports healthy database connection at GET /api/health', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, 'ok');
    assert.equal(body.database, 'connected');
  });

  it('creates student records with all six required fields (201)', async () => {
    const res = await fetch(`${baseUrl}/api/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Aarav Sharma',
        email: 'aarav@example.edu',
        rollno: 101,
        department: 'Computer Science',
        course: 'B.Tech CSE',
        semester: 3
      })
    });
    assert.equal(res.status, 201);
    const created = await res.json();
    assert.ok(created._id);
    assert.equal(created.department, 'Computer Science');
    assert.equal(created.course, 'B.Tech CSE');
    assert.equal(created.semester, 3);
    studentId = created._id;

    const second = await fetch(`${baseUrl}/api/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Diya Patel',
        email: 'diya@example.edu',
        rollno: 102,
        department: 'Information Technology',
        course: 'B.Tech IT',
        semester: 5
      })
    });
    assert.equal(second.status, 201);
  });

  it('rejects duplicate email with 409', async () => {
    const res = await fetch(`${baseUrl}/api/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Clone',
        email: 'aarav@example.edu',
        rollno: 999,
        department: 'Computer Science',
        course: 'B.Tech CSE',
        semester: 1
      })
    });
    assert.equal(res.status, 409);
  });

  it('validates invalid semester and missing fields with 400', async () => {
    const res = await fetch(`${baseUrl}/api/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'A',
        email: 'invalid',
        rollno: -1,
        department: '',
        course: '',
        semester: 15
      })
    });
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.ok(body.errors.name);
    assert.ok(body.errors.email);
    assert.ok(body.errors.rollno);
    assert.ok(body.errors.department);
    assert.ok(body.errors.course);
    assert.ok(body.errors.semester);
  });

  it('supports search, department, and semester filters', async () => {
    const bySearch = await fetch(`${baseUrl}/api/students?search=diya`);
    const searchData = await bySearch.json();
    assert.equal(searchData.count, 1);
    assert.equal(searchData.students[0].name, 'Diya Patel');

    const byDept = await fetch(`${baseUrl}/api/students?department=Computer%20Science`);
    const deptData = await byDept.json();
    assert.equal(deptData.count, 1);
    assert.equal(deptData.students[0].rollno, 101);

    const bySem = await fetch(`${baseUrl}/api/students?semester=5`);
    const semData = await bySem.json();
    assert.equal(semData.count, 1);
    assert.equal(semData.students[0].course, 'B.Tech IT');
  });

  it('returns aggregated statistics at GET /api/students/stats', async () => {
    const res = await fetch(`${baseUrl}/api/students/stats`);
    assert.equal(res.status, 200);
    const stats = await res.json();
    assert.equal(stats.totalStudents, 2);
    assert.equal(stats.departmentCount, 2);
    assert.equal(stats.courseCount, 2);
    assert.equal(stats.avgSemester, 4);
    assert.equal(stats.byDepartment.length, 2);
    assert.equal(stats.recent.length, 2);
  });

  it('updates a student record via PUT /api/students/:id', async () => {
    const res = await fetch(`${baseUrl}/api/students/${studentId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ semester: 4, course: 'B.Tech CSE (Honors)' })
    });
    assert.equal(res.status, 200);
    const updated = await res.json();
    assert.equal(updated.semester, 4);
    assert.equal(updated.course, 'B.Tech CSE (Honors)');
  });

  it('handles malformed IDs and missing records gracefully', async () => {
    const bad = await fetch(`${baseUrl}/api/students/invalid-id`);
    assert.equal(bad.status, 400);

    const missingId = new mongoose.Types.ObjectId().toString();
    const missing = await fetch(`${baseUrl}/api/students/${missingId}`);
    assert.equal(missing.status, 404);
  });

  it('deletes a student record via DELETE /api/students/:id', async () => {
    const res = await fetch(`${baseUrl}/api/students/${studentId}`, {
      method: 'DELETE'
    });
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.deletedId, studentId);

    const verify = await fetch(`${baseUrl}/api/students/${studentId}`);
    assert.equal(verify.status, 404);
  });
});
