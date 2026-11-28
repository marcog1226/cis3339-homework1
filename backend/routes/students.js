const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Enrollment = require('../models/Enrollment');

// GET all students or filter by ?q=
router.get('/', async (req, res) => {
  try {
    const { q } = req.query;
    let filter = {};
    if (q) {
      filter = {
        $or: [
          { name: { $regex: q, $options: 'i' } },
          { studentId: { $regex: q, $options: 'i' } }
        ]
      };
    }
    const students = await Student.find(filter).sort({ studentId: 1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch students', details: err.message });
  }
});

// POST add student (enforces unique studentId)
router.post('/', async (req, res) => {
  try {
    const { studentId, name, phone, zipCode } = req.body;
    if (!studentId || !name || !phone || !zipCode) {
      return res.status(400).json({ error: 'All fields (studentId, name, phone, zipCode) are required.' });
    }

    const existing = await Student.findOne({ studentId: studentId.trim() });
    if (existing) {
      return res.status(409).json({ error: `Student ID "${studentId}" already exists.` });
    }

    const student = await Student.create({ studentId, name, phone, zipCode });
    res.status(201).json(student);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Duplicate student ID detected.' });
    }
    res.status(400).json({ error: err.message });
  }
});

// DELETE student and cascade-remove enrollments
router.delete('/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found.' });
    }

    await Enrollment.deleteMany({ student: student._id });
    res.json({ message: 'Student and related enrollments deleted.', student });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete student', details: err.message });
  }
});

module.exports = router;