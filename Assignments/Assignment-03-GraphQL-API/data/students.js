const initialStudents = [
  { id: '1', name: 'Aarav', course: 'CSE' },
  { id: '2', name: 'Diya', course: 'IT' }
];

const students = initialStudents.map((s) => ({ ...s }));

let nextId = students.length + 1;

function getStudents() {
  return students;
}

function getStudentById(id) {
  return students.find((student) => student.id === String(id)) || null;
}

function addStudentRecord({ name, course }) {
  const newStudent = {
    id: String(nextId++),
    name,
    course
  };
  students.push(newStudent);
  return newStudent;
}

function resetStudents() {
  students.length = 0;
  initialStudents.forEach((s) => students.push({ ...s }));
  nextId = students.length + 1;
}

module.exports = {
  getStudents,
  getStudentById,
  addStudentRecord,
  resetStudents
};
