// Equivalent MongoDB Shell (mongosh) script for Experiment 8
// Run with: mongosh --file mongosh-crud.js

use("studentDB");

// Clean previous demo documents for repeatable execution
db.students.deleteMany({
  email: {
    $in: [
      "rajnish.exp8@example.edu",
      "aarav.exp8@example.edu",
      "priya.exp8@example.edu",
      "rohan.exp8@example.edu",
      "ananya.exp8@example.edu",
    ],
  },
});

// 1. Insert 5 student records
db.students.insertMany([
  { name: "Rajnish Kumar", age: 21, email: "rajnish.exp8@example.edu", course: "B.Tech CSE" },
  { name: "Aarav Sharma", age: 19, email: "aarav.exp8@example.edu", course: "B.Tech ECE" },
  { name: "Priya Verma", age: 22, email: "priya.exp8@example.edu", course: "B.Tech IT" },
  { name: "Rohan Gupta", age: 20, email: "rohan.exp8@example.edu", course: "B.Tech CSE" },
  { name: "Ananya Singh", age: 23, email: "ananya.exp8@example.edu", course: "B.Tech AI" },
]);

// 2. Find all students older than 20
print("Students older than 20:");
printjson(db.students.find({ age: { $gt: 20 } }).toArray());

// 3. Update a student's age using $set
db.students.updateOne({ email: "aarav.exp8@example.edu" }, { $set: { age: 21 } });

// 4. Delete one student
db.students.deleteOne({ email: "rohan.exp8@example.edu" });

// 5. Display remaining documents
print("Remaining students:");
printjson(db.students.find().toArray());
