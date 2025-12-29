// server/routes/tests.routes.js

const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const testsController = require('../controllers/tests.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

// @route   POST api/tests
// @desc    Create a new test
// @access  Private (Teacher)
router.post('/', [protect, authorize('teacher', 'admin')], [
    body('lesson', 'Lesson ID is required').isMongoId(),
    body('questions', 'Questions are required').isArray({ min: 1 }),
], testsController.createTest);

// @route   POST api/tests/:testId/submit
// @desc    Submit answers for a test
// @access  Private (Student)
router.post('/:testId/submit', [protect, authorize('student')], [
    body('answers', 'Answers are required').isArray({ min: 1 }),
], testsController.submitTest);

// @route   GET api/tests/:testId
// @desc    Get a single test by ID
// @access  Public
router.get('/:testId', testsController.getTestById);

module.exports = router;
