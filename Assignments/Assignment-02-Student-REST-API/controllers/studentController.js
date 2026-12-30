const Student = require('../models/Student');

async function createStudent(req, res, next) {
  try {
    const student = await Student.create(req.validatedBody);
    return res.status(201).json(student);
  } catch (err) {
    return next(err);
  }
}

async function getAllStudents(req, res, next) {
  try {
    const students = await Student.find().sort({ rollno: 1 });
    return res.status(200).json(students);
  } catch (err) {
    return next(err);
  }
}

async function getStudentById(req, res, next) {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    return res.status(200).json(student);
  } catch (err) {
    return next(err);
  }
}

async function updateStudent(req, res, next) {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.validatedBody, {
      new: true,
      runValidators: true
    });
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    return res.status(200).json(student);
  } catch (err) {
    return next(err);
  }
}

async function deleteStudent(req, res, next) {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    return res.status(200).json({ message: 'Student deleted successfully' });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent
};
