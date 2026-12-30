# Experiment 08 — MongoDB CRUD Operations

## Aim
Perform Create, Read, Update, and Delete operations on the `studentDB.students` collection:
1. Insert 5 student records.
2. Find all students older than 20.
3. Update a student's age using `$set`.
4. Delete one student.

## Technologies Used
- MongoDB (local or MongoDB Atlas)
- Node.js (v18+)
- Official `mongodb` Node.js driver
- `dotenv`

## Folder Structure
```text
Experiment-08-MongoDB-CRUD/
├── .env.example
├── mongosh-crud.js
├── operations.js
├── package.json
└── README.md
```

## Installation Instructions
```bash
cd Experiment-08-MongoDB-CRUD
npm install
cp .env.example .env
```

## Execution Commands
```bash
# Run via Node.js driver
npm start

# Or run via MongoDB Shell
mongosh --file mongosh-crud.js
```

## Expected Output
- Inserts 5 sample records (`insertMany`).
- Displays the 3 students older than 20 (`Rajnish Kumar`, `Priya Verma`, `Ananya Singh`).
- Updates `Aarav Sharma`'s age from `19` to `21` using `$set`.
- Deletes `Rohan Gupta` (`deleteOne`).
- Prints the remaining 4 students in a clean table.

## Explanation of Implementation
- `operations.js` scopes its cleanup and queries to its own `*.exp8@example.edu` records so it can be re-run safely without duplicating documents or deleting records from other experiments.
- Both `operations.js` (Node.js) and `mongosh-crud.js` (shell) are provided for lab viva reference.

## Important Concepts Learned
- `insertMany()`, `find()`, `updateOne()`, `deleteOne()`, `deleteMany()`
- MongoDB query operator `$gt`
- MongoDB update operator `$set`
