// Equivalent MongoDB Shell (mongosh) script for Experiment 7
// Run with: mongosh < mongosh-setup.js

use("studentDB");

if (!db.getCollectionNames().includes("students")) {
  db.createCollection("students");
  print("Created collection: students");
} else {
  print("Collection 'students' already exists.");
}

db.students.createIndex({ email: 1 }, { unique: true });
printjson(db.getCollectionNames());
