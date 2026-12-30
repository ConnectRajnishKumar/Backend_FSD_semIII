/**
 * Experiment 4: GraphQL Schema and Resolvers
 * Defines Student type, queries, and CRUD mutations.
 */

const { buildSchema } = require('graphql');
const { createInitialStudents } = require('./data');

const typeDefs = `
  type Student {
    id: ID!
    name: String!
    age: Int!
    course: String!
    email: String!
  }

  input StudentInput {
    name: String!
    age: Int!
    course: String!
    email: String!
  }

  input UpdateStudentInput {
    name: String
    age: Int
    course: String
    email: String
  }

  type Query {
    hello: String!
    students: [Student!]!
    student(id: ID!): Student
    studentsOlderThan(age: Int!): [Student!]!
  }

  type Mutation {
    addStudent(input: StudentInput!): Student!
    updateStudent(id: ID!, input: UpdateStudentInput!): Student
    deleteStudent(id: ID!): Boolean!
  }
`;

const schema = buildSchema(typeDefs);

/**
 * Factory creating isolated resolvers so tests start from clean data.
 */
function createRootResolvers() {
  const students = createInitialStudents();
  let nextId = students.length + 1;

  return {
    hello: () => 'Hello from Experiment 04 GraphQL API!',

    students: () => students,

    student: ({ id }) => students.find((s) => s.id === id) || null,

    studentsOlderThan: ({ age }) => students.filter((s) => s.age > age),

    addStudent: ({ input }) => {
      if (input.age < 15 || input.age > 100) {
        throw new Error('Student age must be between 15 and 100.');
      }
      const newStudent = {
        id: String(nextId++),
        name: input.name.trim(),
        age: input.age,
        course: input.course.trim(),
        email: input.email.trim().toLowerCase(),
      };
      students.push(newStudent);
      return newStudent;
    },

    updateStudent: ({ id, input }) => {
      const target = students.find((s) => s.id === id);
      if (!target) return null;

      if (input.name !== undefined) target.name = input.name.trim();
      if (input.age !== undefined) {
        if (input.age < 15 || input.age > 100) {
          throw new Error('Student age must be between 15 and 100.');
        }
        target.age = input.age;
      }
      if (input.course !== undefined) target.course = input.course.trim();
      if (input.email !== undefined) target.email = input.email.trim().toLowerCase();

      return target;
    },

    deleteStudent: ({ id }) => {
      const index = students.findIndex((s) => s.id === id);
      if (index === -1) return false;
      students.splice(index, 1);
      return true;
    },
  };
}

module.exports = { schema, createRootResolvers };
