// server/routes/modules.routes.js

const express = require('express');
const router = express.Router({ mergeParams: true });
const { body } = require('express-validator');
const modulesController = require('../controllers/modules.controller');
const lessonsController = require('../controllers/lessons.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

// The following routes are nested under /api/courses/:courseId/modules or /api/modules

// @route   POST /api/courses/:courseId/modules
// @desc    Create a new module in a course
// @access  Private (Teacher)
router.post('/', [protect, authorize('teacher', 'admin')], [
    body('title', 'Module title is required').not().isEmpty(),
], modulesController.createModule);

// @route   PUT /api/modules/:moduleId
// @desc    Update a module
// @access  Private (Teacher)
router.put('/:moduleId', [protect, authorize('teacher', 'admin')], [
    body('title', 'Module title is required').optional().not().isEmpty(),
], modulesController.updateModule);

// @route   DELETE /api/modules/:moduleId
// @desc    Delete a module
// @access  Private (Teacher)
router.delete('/:moduleId', [protect, authorize('teacher', 'admin')], modulesController.deleteModule);

// Lessons under modules routes
// @route   POST /api/modules/:moduleId/lessons
// @desc    Create a new lesson in a module
// @access  Private (Teacher)
router.post('/:moduleId/lessons', [protect, authorize('teacher', 'admin')], [
    body('title', 'Lesson title is required').not().isEmpty(),
    body('videoUrl', 'Video URL must be valid format').optional().isURL(),
], lessonsController.createLessonInModule);

module.exports = router;
