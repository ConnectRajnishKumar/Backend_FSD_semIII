/**
 * Mongoose Student model for the Student Management System (Experiment 12).
 */

const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required.'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters.'],
      maxlength: [100, 'Name must be at most 100 characters.'],
    },
    rollNumber: {
      type: String,
      required: [true, 'Roll number is required.'],
      unique: true,
      trim: true,
      uppercase: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required.'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email address.'],
    },
    age: {
      type: Number,
      required: [true, 'Age is required.'],
      min: [15, 'Age must be at least 15.'],
      max: [100, 'Age must be at most 100.'],
    },
    course: {
      type: String,
      required: [true, 'Course is required.'],
      trim: true,
    },
    semester: {
      type: Number,
      default: 3,
      min: [1, 'Semester must be between 1 and 8.'],
      max: [8, 'Semester must be between 1 and 8.'],
    },
    status: {
      type: String,
      enum: ['Active', 'Inactive', 'Graduated'],
      default: 'Active',
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model('Student', studentSchema);
