/**
 * REST routes for /students resource.
 *   POST   /students      — Add a new student
 *   GET    /students      — Retrieve all students (supports ?minAge= & ?search=)
 *   GET    /students/:id  — Retrieve a single student
 *   PUT    /students/:id  — Update a student by ID
 *   DELETE /students/:id  — Delete a student by ID
 */

const express = require('express');
const mongoose = require('mongoose');
const Student = require('../models/Student');

const router = express.Router();

// Helper to reject invalid ObjectIds early with 400
function validateObjectId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid student ID format' });
  }
  next();
}

// POST /students
router.post('/', async (req, res, next) => {
  try {
    const { name, age, email, course, rollNumber } = req.body;
    const student = await Student.create({ name, age, email, course, rollNumber });
    return res.status(201).json({
      message: 'Student created successfully',
      data: student,
    });
  } catch (err) {
    next(err);
  }
});

// GET /students
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.minAge !== undefined) {
      const minAge = Number(req.query.minAge);
      if (Number.isNaN(minAge)) {
        return res.status(400).json({ error: 'Query parameter minAge must be a number' });
      }
      filter.age = { $gte: minAge };
    }
    if (req.query.search) {
      const pattern = new RegExp(String(req.query.search).trim(), 'i');
      filter.$or = [{ name: pattern }, { email: pattern }, { course: pattern }];
    }

    const students = await Student.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({
      count: students.length,
      data: students,
    });
  } catch (err) {
    next(err);
  }
});

// GET /students/:id
router.get('/:id', validateObjectId, async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    return res.status(200).json({ data: student });
  } catch (err) {
    next(err);
  }
});

// PUT /students/:id
router.put('/:id', validateObjectId, async (req, res, next) => {
  try {
    const allowedFields = ['name', 'age', 'email', 'course', 'rollNumber'];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const updated = await Student.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ error: 'Student not found' });
    }

    return res.status(200).json({
      message: 'Student updated successfully',
      data: updated,
    });
  } catch (err) {
    next(err);
  }
});

// DELETE /students/:id
router.delete('/:id', validateObjectId, async (req, res, next) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Student not found' });
    }
    return res.status(200).json({
      message: 'Student deleted successfully',
      data: deleted,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
