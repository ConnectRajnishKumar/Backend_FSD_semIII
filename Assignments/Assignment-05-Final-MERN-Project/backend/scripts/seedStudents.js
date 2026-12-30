require('dotenv').config();
const { connectDB, disconnectDB } = require('../config/db');
const Student = require('../models/Student');

// Sample demonstration records (safe to re-run; upserted by rollno)
const SAMPLE_STUDENTS = [
  { name: 'Aarav Sharma', email: 'aarav.sharma@example.edu', rollno: 101, department: 'Computer Science', course: 'B.Tech CSE', semester: 3 },
  { name: 'Diya Patel', email: 'diya.patel@example.edu', rollno: 102, department: 'Information Technology', course: 'B.Tech IT', semester: 3 },
  { name: 'Kabir Verma', email: 'kabir.verma@example.edu', rollno: 103, department: 'Electronics', course: 'B.Tech ECE', semester: 5 },
  { name: 'Meera Nair', email: 'meera.nair@example.edu', rollno: 104, department: 'Computer Science', course: 'B.Tech AI & ML', semester: 4 },
  { name: 'Rohan Gupta', email: 'rohan.gupta@example.edu', rollno: 105, department: 'Mechanical', course: 'B.Tech ME', semester: 6 }
];

async function seed() {
  await connectDB();
  let inserted = 0;

  for (const record of SAMPLE_STUDENTS) {
    const result = await Student.updateOne(
      { rollno: record.rollno },
      { $setOnInsert: record },
      { upsert: true }
    );
    if (result.upsertedCount > 0) inserted += 1;
  }

  console.log(`Seed complete. Inserted ${inserted} new sample student(s).`);
  await disconnectDB();
}

seed().catch(async (err) => {
  console.error('Seed failed:', err.message);
  await disconnectDB();
  process.exit(1);
});
