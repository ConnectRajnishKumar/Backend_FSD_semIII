/**
 * REST routes for /api/students in the Student Management System.
 */

const express = require('express');
const mongoose = require('mongoose');
const Student = require('../models/Student');

const router = express.Router();

function checkObjectId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid student ID format.' });
  }
  next();
}

// GET /api/students/stats — summary dashboard metrics
router.get('/stats', async (_req, res, next) => {
  try {
    const [summary] = await Student.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          active: {
            $sum: { $cond: [{ $eq: ['$status', 'Active'] }, 1, 0] },
          },
          avgAge: { $avg: '$age' },
          courses: { $addToSet: '$course' },
        },
      },
    ]);

    res.json({
      total: summary?.total || 0,
      active: summary?.active || 0,
      avgAge: summary?.avgAge ? Number(summary.avgAge.toFixed(1)) : 0,
      courseCount: summary?.courses?.length || 0,
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/students — list students with optional search and course filter
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.course && req.query.course !== 'All') {
      filter.course = req.query.course;
    }
    if (req.query.search) {
      const regex = new RegExp(String(req.query.search).trim(), 'i');
      filter.$or = [{ name: regex }, { rollNumber: regex }, { email: regex }, { course: regex }];
    }

    const students = await Student.find(filter).sort({ createdAt: -1 });
    res.json({ count: students.length, data: students });
  } catch (err) {
    next(err);
  }
});

// GET /api/students/:id
router.get('/:id', checkObjectId, async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ error: 'Student not found.' });
    res.json({ data: student });
  } catch (err) {
    next(err);
  }
});

// POST /api/students
router.post('/', async (req, res, next) => {
  try {
    const { name, rollNumber, email, age, course, semester, status } = req.body;
    const student = await Student.create({
      name,
      rollNumber,
      email,
      age,
      course,
      semester,
      status,
    });
    res.status(201).json({ message: 'Student added successfully.', data: student });
  } catch (err) {
    next(err);
  }
});

// PUT /api/students/:id
router.put('/:id', checkObjectId, async (req, res, next) => {
  try {
    const allowed = ['name', 'rollNumber', 'email', 'age', 'course', 'semester', 'status'];
    const updates = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    }

    const updated = await Student.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: 'Student not found.' });
    res.json({ message: 'Student updated successfully.', data: updated });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/students/:id
router.delete('/:id', checkObjectId, async (req, res, next) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Student not found.' });
    res.json({ message: 'Student deleted successfully.', data: deleted });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
