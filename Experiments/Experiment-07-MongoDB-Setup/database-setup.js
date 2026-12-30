/**
 * Experiment 7: MongoDB Setup Script
 * Connects to MongoDB (local or Atlas via MONGODB_URI), creates database "studentDB",
 * creates collection "students" if missing, adds a unique index on email,
 * and verifies the setup.
 */

require('dotenv').config();
const { MongoClient } = require('mongodb');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const DB_NAME = process.env.DB_NAME || 'studentDB';
const COLLECTION_NAME = process.env.COLLECTION_NAME || 'students';

async function setupDatabase() {
  const client = new MongoClient(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });

  try {
    await client.connect();
    console.log('Connected successfully to MongoDB.');

    // Verify server responsiveness
    const db = client.db(DB_NAME);
    const pingResult = await db.command({ ping: 1 });
    console.log(`Ping check (${DB_NAME}):`, pingResult);

    // Create collection only if it does not already exist
    const existingCollections = await db
      .listCollections({ name: COLLECTION_NAME })
      .toArray();

    if (existingCollections.length === 0) {
      await db.createCollection(COLLECTION_NAME);
      console.log(`Created collection "${COLLECTION_NAME}" in database "${DB_NAME}".`);
    } else {
      console.log(`Collection "${COLLECTION_NAME}" already exists in database "${DB_NAME}".`);
    }

    // Create a unique index on email to keep student records clean
    const collection = db.collection(COLLECTION_NAME);
    const indexName = await collection.createIndex({ email: 1 }, { unique: true });
    console.log(`Ensured unique index on email: ${indexName}`);

    // Display final list of collections and document count
    const collections = await db.listCollections().toArray();
    const docCount = await collection.countDocuments();

    console.log('Collections in studentDB:', collections.map((c) => c.name));
    console.log(`Current document count in "${COLLECTION_NAME}": ${docCount}`);
  } finally {
    await client.close();
    console.log('MongoDB connection closed.');
  }
}

if (require.main === module) {
  setupDatabase().catch((err) => {
    console.error('MongoDB setup failed:', err.message);
    process.exitCode = 1;
  });
}

module.exports = { setupDatabase };
