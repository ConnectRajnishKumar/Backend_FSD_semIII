const { getStudents, getStudentById, addStudentRecord } = require('./data/students');

const rootValue = {
  hello: () => 'Welcome to GraphQL API',

  students: () => getStudents(),

  student: ({ id }) => getStudentById(id),

  addStudent: ({ name, course }) => {
    const cleanName = typeof name === 'string' ? name.trim() : '';
    const cleanCourse = typeof course === 'string' ? course.trim() : '';

    if (!cleanName) {
      throw new Error('Student name cannot be empty.');
    }
    if (!cleanCourse) {
      throw new Error('Course name cannot be empty.');
    }

    return addStudentRecord({ name: cleanName, course: cleanCourse });
  }
};

module.exports = rootValue;
