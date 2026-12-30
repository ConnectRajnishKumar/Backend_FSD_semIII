# Assignment 03 – Basic GraphQL API using Express

## 1. Assignment Number
Assignment 03

## 2. Assignment Title
Basic GraphQL API using Express.js

## 3. Aim and Objective
Create a GraphQL API using Express.js, `graphql`, and `express-graphql` with a `Student` type, in-memory dataset, query resolvers (`hello`, `students`, `student(id)`), a mutation (`addStudent(name, course)`), and GraphiQL enabled for interactive testing.

## 4. Technologies Used
- Node.js
- Express.js (`^4.21.2`)
- GraphQL (`^15.10.1`)
- express-graphql (`^0.12.0`)
- GraphiQL (built-in interactive IDE)
- Node.js built-in test runner (`node:test`)

## 5. Required Dependencies
| Package | Version | Purpose |
|---------|---------|---------|
| `express` | `^4.21.2` | HTTP server (compatible with `express-graphql@0.12`) |
| `graphql` | `^15.10.1` | Core GraphQL schema builder & execution engine |
| `express-graphql` | `^0.12.0` | Express middleware exposing `/graphql` & GraphiQL |

## 6. Folder Structure
```text
Assignment-03-GraphQL-API/
├── data/
│   └── students.js         # In-memory student records & helpers
├── tests/
│   └── graphql.test.js     # Automated GraphQL query/mutation tests
├── .env.example            # Port configuration example
├── package.json            # Dependencies & npm scripts
├── resolvers.js            # Query and Mutation resolvers
├── schema.js               # GraphQL SDL schema definition
├── server.js               # Express + GraphQL server entry point
└── README.md               # Documentation & sample operations
```

## 7. Installation Steps
```bash
cd Assignments/Assignment-03-GraphQL-API
npm install
```

## 8. Execution Commands
```bash
# Start the GraphQL server
npm start

# Start with auto-reload during development
npm run dev

# Run automated tests
npm test
```

## 9. Expected Output
```text
GraphQL server running at http://localhost:4000/graphql
```
Open `http://localhost:4000/graphql` in a browser to access the GraphiQL IDE.

## 10. Explanation of Important Code
- **`schema.js`**: Uses `buildSchema` to declare the `Student` type (`id`, `name`, `course`), `Query` (`hello`, `students`, `student(id: ID!)`), and `Mutation` (`addStudent(name: String!, course: String!): Student!`).
- **`data/students.js`**: Holds the initial sample records (`Aarav - CSE`, `Diya - IT`) and provides `getStudents`, `getStudentById`, `addStudentRecord`, and `resetStudents`.
- **`resolvers.js`**: Implements query and mutation resolvers, including trimming and empty-string validation in `addStudent`.
- **`server.js`**: Mounts `graphqlHTTP` on `/graphql` with `graphiql: true` on port `4000`.

## 11. Sample Queries & Mutations

### `hello` Query
```graphql
{
  hello
}
```
Response:
```json
{
  "data": {
    "hello": "Welcome to GraphQL API"
  }
}
```

### `students` Query
```graphql
{
  students {
    id
    name
    course
  }
}
```

### `student(id)` Query
```graphql
{
  student(id: "1") {
    id
    name
    course
  }
}
```

### `addStudent` Mutation
```graphql
mutation {
  addStudent(name: "Kabir", course: "ECE") {
    id
    name
    course
  }
}
```
Response:
```json
{
  "data": {
    "addStudent": {
      "id": "3",
      "name": "Kabir",
      "course": "ECE"
    }
  }
}
```
Re-running `{ students { id name course } }` returns the newly added student in the in-memory array.

## 12. Testing Instructions
Run the automated test suite:
```bash
npm test
```
Tests verify `hello`, `students`, `student(id)`, missing student returning `null`, `addStudent` mutation updating the array, empty-field error handling, and GraphiQL availability.

## 13. Screenshots
Add GraphiQL screenshots here before submission:
- `docs/query-students.png`
- `docs/query-student-by-id.png`
- `docs/mutation-add-student.png`
