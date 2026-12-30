/**
 * Automated integration tests for Experiment 4 GraphQL API.
 */

const assert = require('node:assert/strict');
const { createApp } = require('./server');

async function gql(url, query, variables = {}) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
  assert.equal(res.status, 200);
  return res.json();
}

async function runTests() {
  const app = createApp();
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const { port } = server.address();
  const endpoint = `http://127.0.0.1:${port}/graphql`;

  try {
    // 1. Hello & list students query
    const listRes = await gql(endpoint, `{ hello students { id name age course } }`);
    assert.equal(listRes.errors, undefined);
    assert.equal(listRes.data.students.length, 4);
    console.log('PASS: Query hello & students returned 4 seeded records');

    // 2. Filter query
    const olderRes = await gql(endpoint, `{ studentsOlderThan(age: 20) { name age } }`);
    assert.equal(olderRes.errors, undefined);
    assert.equal(olderRes.data.studentsOlderThan.length, 2);
    console.log('PASS: studentsOlderThan(20) returned 2 students');

    // 3. Add mutation
    const addRes = await gql(
      endpoint,
      `mutation ($input: StudentInput!) {
        addStudent(input: $input) { id name age course email }
      }`,
      {
        input: {
          name: 'Kabir Mehta',
          age: 23,
          course: 'B.Tech AI',
          email: 'kabir@example.edu',
        },
      }
    );
    assert.equal(addRes.errors, undefined);
    const createdId = addRes.data.addStudent.id;
    assert.equal(addRes.data.addStudent.name, 'Kabir Mehta');
    console.log(`PASS: addStudent mutation created student #${createdId}`);

    // 4. Update mutation
    const updateRes = await gql(
      endpoint,
      `mutation ($id: ID!, $input: UpdateStudentInput!) {
        updateStudent(id: $id, input: $input) { id name age }
      }`,
      { id: createdId, input: { age: 24 } }
    );
    assert.equal(updateRes.errors, undefined);
    assert.equal(updateRes.data.updateStudent.age, 24);
    console.log(`PASS: updateStudent mutation updated student #${createdId} age to 24`);

    // 5. Delete mutation
    const delRes = await gql(
      endpoint,
      `mutation ($id: ID!) { deleteStudent(id: $id) }`,
      { id: createdId }
    );
    assert.equal(delRes.errors, undefined);
    assert.equal(delRes.data.deleteStudent, true);
    console.log(`PASS: deleteStudent mutation removed student #${createdId}`);

    // 6. Validation error check
    const badRes = await gql(
      endpoint,
      `mutation { addStudent(input: { name: "Bad", age: 5, course: "CS", email: "bad@x.edu" }) { id } }`
    );
    assert.ok(Array.isArray(badRes.errors) && badRes.errors.length > 0);
    console.log('PASS: Invalid age rejected with GraphQL error');
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

runTests().catch((err) => {
  console.error('FAIL:', err.message);
  process.exitCode = 1;
});
