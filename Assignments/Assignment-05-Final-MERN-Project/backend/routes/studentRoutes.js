const express = require('express');
const {
  getStudents,
  getStudentStats,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
} = require('../controllers/studentController');
const { validateObjectId, validateStudentBody } = require('../middleware/validateStudent');

const router = express.Router();

router.get('/stats', getStudentStats);
router.get('/', getStudents);
router.post('/', validateStudentBody({ partial: false }), createStudent);
router.get('/:id', validateObjectId, getStudentById);
router.put('/:id', validateObjectId, validateStudentBody({ partial: true }), updateStudent);
router.delete('/:id', validateObjectId, deleteStudent);

module.exports = router;
