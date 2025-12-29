// server/routes/lessons.routes.js

const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const lessonsController = require('../controllers/lessons.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

// @route   POST api/lessons
// @desc    Create a new lesson
// @access  Private (Teacher)
router.post('/', [protect, authorize('teacher', 'admin')], [
    body('title', 'Title is required').not().isEmpty(),
    body('type', 'Lesson type is required').isIn(['video', 'text', 'test', 'assignment', 'project']),
    body('module', 'Module ID is required').isMongoId(),
    body('course', 'Course ID is required').isMongoId(),
], lessonsController.createLesson);

// @route   GET api/lessons/:id
// @desc    Get a single lesson by ID
// @access  Public
router.get('/:id', lessonsController.getLessonById);

// @route   PUT api/lessons/:id
// @desc    Update a lesson
// @access  Private (Teacher)
router.put('/:id', [protect, authorize('teacher', 'admin')], [
    body('title', 'Title is required').optional().not().isEmpty(),
], lessonsController.updateLesson);

// @route   DELETE api/lessons/:id
// @desc    Delete a lesson
// @access  Private (Teacher)
router.delete('/:id', [protect, authorize('teacher', 'admin')], lessonsController.deleteLesson);

// @route   PUT api/lessons/:id/progress
// @desc    Update lesson progress for a student
// @access  Private (Student)
router.put('/:id/progress', [protect, authorize('student')], lessonsController.updateProgress);

module.exports = router;
