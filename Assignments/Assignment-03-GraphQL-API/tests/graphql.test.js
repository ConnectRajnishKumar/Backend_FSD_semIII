const { describe, it, before, after, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const { app } = require('../server');
const { resetStudents } = require('../data/students');

async function graphqlRequest(baseUrl, query, variables = {}) {
  const res = await fetch(`${baseUrl}/graphql`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables })
  });
  return { status: res.status, body: await res.json() };
}

describe('Assignment 03 - Basic GraphQL API', () => {
  let server;
  let baseUrl;

  before(async () => {
    await new Promise((resolve) => {
      server = app.listen(0, '127.0.0.1', () => {
        const { port } = server.address();
        baseUrl = `http://127.0.0.1:${port}`;
        resolve();
      });
    });
  });

  beforeEach(() => {
    resetStudents();
  });

  after(async () => {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
  });

  it('executes hello query', async () => {
    const { status, body } = await graphqlRequest(baseUrl, '{ hello }');
    assert.equal(status, 200);
    assert.equal(body.errors, undefined);
    assert.equal(body.data.hello, 'Welcome to GraphQL API');
  });

  it('retrieves all sample students', async () => {
    const { status, body } = await graphqlRequest(baseUrl, '{ students { id name course } }');
    assert.equal(status, 200);
    assert.equal(body.errors, undefined);
    assert.equal(body.data.students.length, 2);
    assert.deepEqual(body.data.students[0], { id: '1', name: 'Aarav', course: 'CSE' });
    assert.deepEqual(body.data.students[1], { id: '2', name: 'Diya', course: 'IT' });
  });

  it('retrieves a single student by id', async () => {
    const { status, body } = await graphqlRequest(
      baseUrl,
      'query GetStudent($id: ID!) { student(id: $id) { id name course } }',
      { id: '1' }
    );
    assert.equal(status, 200);
    assert.deepEqual(body.data.student, { id: '1', name: 'Aarav', course: 'CSE' });
  });

  it('returns null when student id does not exist', async () => {
    const { status, body } = await graphqlRequest(baseUrl, '{ student(id: "999") { id name } }');
    assert.equal(status, 200);
    assert.equal(body.data.student, null);
  });

  it('adds a new student via addStudent mutation and updates in-memory array', async () => {
    const mutation = `
      mutation AddStudent($name: String!, $course: String!) {
        addStudent(name: $name, course: $course) {
          id
          name
          course
        }
      }
    `;
    const created = await graphqlRequest(baseUrl, mutation, {
      name: '  Kabir  ',
      course: '  ECE  '
    });
    assert.equal(created.status, 200);
    assert.equal(created.body.errors, undefined);
    assert.deepEqual(created.body.data.addStudent, {
      id: '3',
      name: 'Kabir',
      course: 'ECE'
    });

    const list = await graphqlRequest(baseUrl, '{ students { id name course } }');
    assert.equal(list.body.data.students.length, 3);
    assert.equal(list.body.data.students[2].name, 'Kabir');
  });

  it('rejects empty name or course in addStudent mutation', async () => {
    const { status, body } = await graphqlRequest(
      baseUrl,
      'mutation { addStudent(name: "   ", course: "CSE") { id } }'
    );
    // express-graphql@0.12 responds with HTTP 500 when a non-null root field throws (data is null)
    assert.equal(status, 500);
    assert.equal(body.data, null);
    assert.ok(Array.isArray(body.errors));
    assert.match(body.errors[0].message, /name cannot be empty/i);
  });

  it('serves GraphiQL UI when requested with text/html', async () => {
    const res = await fetch(`${baseUrl}/graphql`, {
      headers: { Accept: 'text/html' }
    });
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.match(html, /GraphiQL/i);
  });
});
