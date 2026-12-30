/**
 * Mongoose schema and model for a Student document.
 */

const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Student name is required.'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long.'],
      maxlength: [100, 'Name cannot exceed 100 characters.'],
    },
    age: {
      type: Number,
      required: [true, 'Student age is required.'],
      min: [15, 'Age must be at least 15.'],
      max: [100, 'Age cannot exceed 100.'],
    },
    email: {
      type: String,
      required: [true, 'Email is required.'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email address.'],
    },
    course: {
      type: String,
      required: [true, 'Course is required.'],
      trim: true,
    },
    rollNumber: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model('Student', studentSchema);
