/**
 * Sample in-memory student records for Experiment 4 GraphQL API.
 */

function createInitialStudents() {
  return [
    { id: '1', name: 'Rajnish Kumar', age: 21, course: 'B.Tech CSE', email: 'rajnish@example.edu' },
    { id: '2', name: 'Aarav Sharma', age: 19, course: 'B.Tech ECE', email: 'aarav@example.edu' },
    { id: '3', name: 'Priya Verma', age: 22, course: 'B.Tech CSE', email: 'priya@example.edu' },
    { id: '4', name: 'Ananya Singh', age: 20, course: 'B.Tech IT', email: 'ananya@example.edu' },
  ];
}

module.exports = { createInitialStudents };
