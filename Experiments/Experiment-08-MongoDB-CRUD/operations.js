/**
 * Experiment 8: MongoDB CRUD Operations on studentDB.students
 * Steps demonstrated:
 *   1. Insert 5 student records
 *   2. Find all students older than 20 ($gt)
 *   3. Update a student's age using $set
 *   4. Delete one student
 *   5. Print remaining records
 */

require('dotenv').config();
const { MongoClient } = require('mongodb');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const DB_NAME = process.env.DB_NAME || 'studentDB';
const COLLECTION_NAME = process.env.COLLECTION_NAME || 'students';

const SEED_STUDENTS = [
  { name: 'Rajnish Kumar', age: 21, email: 'rajnish.exp8@example.edu', course: 'B.Tech CSE' },
  { name: 'Aarav Sharma', age: 19, email: 'aarav.exp8@example.edu', course: 'B.Tech ECE' },
  { name: 'Priya Verma', age: 22, email: 'priya.exp8@example.edu', course: 'B.Tech IT' },
  { name: 'Rohan Gupta', age: 20, email: 'rohan.exp8@example.edu', course: 'B.Tech CSE' },
  { name: 'Ananya Singh', age: 23, email: 'ananya.exp8@example.edu', course: 'B.Tech AI' },
];

async function runCrudOperations() {
  const client = new MongoClient(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });

  try {
    await client.connect();
    const db = client.db(DB_NAME);
    const students = db.collection(COLLECTION_NAME);

    // Ensure repeatable runs by removing only this script's previous sample emails
    const seedEmails = SEED_STUDENTS.map((s) => s.email);
    await students.deleteMany({ email: { $in: seedEmails } });

    // 1. CREATE: Insert 5 student records
    const insertResult = await students.insertMany(SEED_STUDENTS);
    console.log(`\n[1. INSERT] Inserted ${insertResult.insertedCount} student records.`);

    // 2. READ: Find all students older than 20
    const olderThan20 = await students
      .find({ age: { $gt: 20 }, email: { $in: seedEmails } })
      .sort({ age: 1 })
      .toArray();
    console.log(`\n[2. FIND age > 20] Found ${olderThan20.length} students:`);
    console.table(olderThan20.map(({ name, age, course, email }) => ({ name, age, course, email })));

    // 3. UPDATE: Update a student's age using $set
    const updateResult = await students.updateOne(
      { email: 'aarav.exp8@example.edu' },
      { $set: { age: 21 } }
    );
    console.log(
      `\n[3. UPDATE $set] Matched: ${updateResult.matchedCount}, Modified: ${updateResult.modifiedCount}`
    );
    const updatedStudent = await students.findOne({ email: 'aarav.exp8@example.edu' });
    console.log('Updated record:', { name: updatedStudent.name, age: updatedStudent.age });

    // 4. DELETE: Delete one student
    const deleteResult = await students.deleteOne({ email: 'rohan.exp8@example.edu' });
    console.log(`\n[4. DELETE] Deleted count: ${deleteResult.deletedCount} (Rohan Gupta)`);

    // 5. FINAL READ: Verify remaining records from this experiment
    const remaining = await students
      .find({ email: { $in: seedEmails } })
      .sort({ name: 1 })
      .toArray();
    console.log(`\n[5. REMAINING] ${remaining.length} student records remain:`);
    console.table(remaining.map(({ name, age, course, email }) => ({ name, age, course, email })));
  } finally {
    await client.close();
    console.log('\nMongoDB connection closed.');
  }
}

if (require.main === module) {
  runCrudOperations().catch((err) => {
    console.error('MongoDB CRUD failed:', err.message);
    process.exitCode = 1;
  });
}

module.exports = { runCrudOperations, SEED_STUDENTS };
