const express = require('express');
const {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent
} = require('../controllers/studentController');
const { validateObjectId, validateStudentBody } = require('../middleware/validateStudent');

const router = express.Router();

router.post('/', validateStudentBody({ partial: false }), createStudent);
router.get('/', getAllStudents);
router.get('/:id', validateObjectId, getStudentById);
router.put('/:id', validateObjectId, validateStudentBody({ partial: true }), updateStudent);
router.delete('/:id', validateObjectId, deleteStudent);

module.exports = router;
