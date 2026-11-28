const express = require('express');
const router = express.Router();
const Enrollment = require('../models/Enrollment');
const Student = require('../models/Student');
const Course = require('../models/Course');

// POST enroll student
router.post('/', async (req, res) => {
  try {
    const { studentId, courseId } = req.body;
    if (!studentId || !courseId) {
      return res.status(400).json({ error: 'studentId and courseId are required.' });
    }

    const [student, course] = await Promise.all([
      Student.findById(studentId),
      Course.findById(courseId)
    ]);

    if (!student) return res.status(404).json({ error: 'Student not found.' });
    if (!course) return res.status(404).json({ error: 'Course not found.' });

    const existing = await Enrollment.findOne({ student: studentId, course: courseId });
    if (existing) {
      return res.status(409).json({ error: 'Student is already enrolled in this course.' });
    }

    const enrollment = await Enrollment.create({ student: studentId, course: courseId });
    res.status(201).json(enrollment);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Student is already enrolled in this course.' });
    }
    res.status(500).json({ error: 'Enrollment failed', details: err.message });
  }
});

// GET course roster
router.get('/course/:courseId', async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ course: req.params.courseId })
      .populate('student')
      .exec();

    const students = enrollments
      .filter((e) => e.student !== null)
      .map((e) => e.student);

    res.json(students);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch course roster', details: err.message });
  }
});

module.exports = router;