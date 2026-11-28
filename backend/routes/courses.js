const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');

// GET all courses
router.get('/', async (req, res) => {
  try {
    const courses = await Course.find().sort({ courseId: 1 });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch courses', details: err.message });
  }
});

// POST add course (enforces unique courseId)
router.post('/', async (req, res) => {
  try {
    const { courseId, courseName } = req.body;
    if (!courseId || !courseName) {
      return res.status(400).json({ error: 'Both courseId and courseName are required.' });
    }

    const existing = await Course.findOne({ courseId: courseId.trim().toUpperCase() });
    if (existing) {
      return res.status(409).json({ error: `Course ID "${courseId}" already exists.` });
    }

    const course = await Course.create({ courseId, courseName });
    res.status(201).json(course);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Duplicate course ID detected.' });
    }
    res.status(400).json({ error: err.message });
  }
});

// DELETE course and cascade-remove enrollments
router.delete('/:id', async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) {
      return res.status(404).json({ error: 'Course not found.' });
    }

    await Enrollment.deleteMany({ course: course._id });
    res.json({ message: 'Course and related enrollments deleted.', course });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete course', details: err.message });
  }
});

module.exports = router;