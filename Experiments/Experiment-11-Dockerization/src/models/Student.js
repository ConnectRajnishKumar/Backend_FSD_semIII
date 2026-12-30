/**
 * Mongoose Student model for the Dockerized Node.js + MongoDB service.
 */

const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 15, max: 100 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    course: { type: String, required: true, trim: true },
  },
  { timestamps: true, versionKey: false }
);

module.exports = mongoose.model('Student', studentSchema);
