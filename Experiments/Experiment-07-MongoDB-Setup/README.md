# Experiment 07 — MongoDB Setup (`studentDB.students`)

## Aim
Connect to a local MongoDB instance (or MongoDB Atlas), create a database named `studentDB`, create a collection named `students`, and configure a unique index on `email`.

## Technologies Used
- MongoDB (local Community Server or MongoDB Atlas)
- Node.js (v18+)
- Official `mongodb` Node.js driver
- `dotenv`

## Folder Structure
```text
Experiment-07-MongoDB-Setup/
├── .env.example
├── database-setup.js
├── mongosh-setup.js
├── package.json
└── README.md
```

## Installation Instructions
```bash
cd Experiment-07-MongoDB-Setup
npm install
cp .env.example .env
```

Update `MONGODB_URI` in `.env` if you are using MongoDB Atlas instead of local MongoDB.

## Execution Commands
```bash
# Using Node.js driver
npm start

# Or using MongoDB Shell (mongosh)
mongosh --file mongosh-setup.js
```

## Expected Output
- Connects to MongoDB and confirms `{ ok: 1 }` via `ping`.
- Creates collection `students` inside `studentDB` (or detects it already exists).
- Ensures the unique index `email_1`.
- Prints the list of collections and current document count.

## Explanation of Implementation
- `database-setup.js` reads credentials from environment variables (`MONGODB_URI`, `DB_NAME`, `COLLECTION_NAME`) so secrets are never hardcoded.
- `serverSelectionTimeoutMS: 5000` provides fast, clear feedback when MongoDB is not running.
- `finally { await client.close(); }` guarantees clean socket teardown.

## Important Concepts Learned
- MongoDB databases and collections
- Connection strings for local MongoDB vs. MongoDB Atlas
- Creating collections programmatically and adding unique indexes
- Environment-based configuration with `.env` and `.env.example`
