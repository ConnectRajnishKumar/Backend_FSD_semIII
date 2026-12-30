/**
 * Initial in-memory dataset for Experiment 5 HTTP Routing.
 */

function createStore() {
  let nextId = 3;
  const students = [
    { id: 1, name: 'Rajnish Kumar', age: 21, branch: 'CSE' },
    { id: 2, name: 'Priya Verma', age: 22, branch: 'IT' },
  ];

  return {
    getAll: () => students,
    getById: (id) => students.find((s) => s.id === id) || null,
    create: ({ name, age, branch }) => {
      const student = { id: nextId++, name, age, branch };
      students.push(student);
      return student;
    },
    update: (id, payload) => {
      const student = students.find((s) => s.id === id);
      if (!student) return null;
      if (payload.name !== undefined) student.name = payload.name;
      if (payload.age !== undefined) student.age = payload.age;
      if (payload.branch !== undefined) student.branch = payload.branch;
      return student;
    },
    remove: (id) => {
      const idx = students.findIndex((s) => s.id === id);
      if (idx === -1) return null;
      const [removed] = students.splice(idx, 1);
      return removed;
    },
  };
}

module.exports = { createStore };
