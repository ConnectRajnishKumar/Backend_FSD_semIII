# Experiment 04 — GraphQL API

## Aim
Build a working GraphQL API using Express and `graphql-http` (the modern official successor to `express-graphql`) with a typed schema, queries, mutations, sample data, and automated tests.

> **Why `graphql-http` instead of `express-graphql`?** The legacy `express-graphql` package is officially deprecated and has peer dependency conflicts with newer GraphQL/Express releases. `graphql-http` is maintained by the GraphQL Foundation as its drop-in modern replacement.

## Technologies Used
- Node.js (v18+)
- Express.js
- `graphql`
- `graphql-http`

## Folder Structure
```text
Experiment-04-GraphQL-API/
├── data.js
├── package.json
├── schema.js
├── server.js
├── test.js
└── README.md
```

## Installation Instructions
```bash
cd Experiment-04-GraphQL-API
npm install
```

## Execution Commands
```bash
# Start server on http://localhost:3004
npm start

# Run automated GraphQL query/mutation tests
npm test
```

Open `http://localhost:3004/` in a browser for the built-in interactive GraphQL query explorer.

## Example Operations

### Query all students
```graphql
{
  hello
  students {
    id
    name
    age
    course
    email
  }
}
```

### Add a student (Mutation)
```graphql
mutation {
  addStudent(input: {
    name: "Kabir Mehta"
    age: 23
    course: "B.Tech AI"
    email: "kabir@example.edu"
  }) {
    id
    name
    age
  }
}
```

### Update a student (Mutation)
```graphql
mutation {
  updateStudent(id: "1", input: { age: 22 }) {
    id
    name
    age
  }
}
```

### Delete a student (Mutation)
```graphql
mutation {
  deleteStudent(id: "2")
}
```

## Expected Output
- `POST /graphql` returns JSON `{ "data": { ... } }` for valid operations and `{ "errors": [...] }` for invalid inputs such as age out of range (`15–100`).
- `npm test` verifies list query, age filter query, add mutation, update mutation, delete mutation, and validation errors.

## Explanation of Implementation
- `data.js` seeds four sample students via `createInitialStudents()`.
- `schema.js` defines the SDL schema (`Student`, `StudentInput`, `UpdateStudentInput`, `Query`, `Mutation`) and corresponding resolver functions.
- `server.js` mounts the `graphql-http` handler on `/graphql` and serves an offline-friendly HTML query runner on `/`.

## Important Concepts Learned
- Strongly typed GraphQL Schema Definition Language (SDL)
- Queries (read operations) vs. Mutations (write operations)
- GraphQL variables and input validation inside resolvers
- Modern `graphql-http` integration with Express
