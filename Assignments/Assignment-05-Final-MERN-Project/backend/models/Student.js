const mongoose = require('mongoose');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long'],
      maxlength: [100, 'Name cannot exceed 100 characters']
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [emailRegex, 'Please provide a valid email address']
    },
    rollno: {
      type: Number,
      required: [true, 'Roll number is required'],
      unique: true,
      min: [1, 'Roll number must be a positive integer'],
      validate: {
        validator: Number.isInteger,
        message: 'Roll number must be a whole number'
      }
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      trim: true,
      maxlength: [80, 'Department cannot exceed 80 characters']
    },
    course: {
      type: String,
      required: [true, 'Course is required'],
      trim: true,
      maxlength: [80, 'Course cannot exceed 80 characters']
    },
    semester: {
      type: Number,
      required: [true, 'Semester is required'],
      min: [1, 'Semester must be between 1 and 12'],
      max: [12, 'Semester must be between 1 and 12'],
      validate: {
        validator: Number.isInteger,
        message: 'Semester must be a whole number'
      }
    }
  },
  {
    timestamps: true
  }
);

studentSchema.index({ name: 1, department: 1, semester: 1 });

const Student = mongoose.model('Student', studentSchema);

module.exports = Student;
