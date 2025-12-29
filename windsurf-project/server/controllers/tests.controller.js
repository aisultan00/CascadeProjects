// server/controllers/tests.controller.js

const testService = require('../services/tests.service');
const { validationResult } = require('express-validator');

/**
 * Creates a new test for a lesson.
 */
exports.createTest = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: 'Validation failed', data: errors.array() });
  }

  try {
    const test = await testService.createTest(req.body, req.user.id);
    res.status(201).json({ success: true, message: 'Test created successfully', data: test });
  } catch (error) {
    if (error.message.includes('not authorized')) {
        return res.status(403).json({ success: false, message: error.message });
    }
    if (error.message.includes('already exists')) {
        return res.status(409).json({ success: false, message: error.message });
    }
    next(error);
  }
};

/**
 * Submits a student's answers for a test.
 */
exports.submitTest = async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, message: 'Validation failed', data: errors.array() });
    }

    try {
        const { testId } = req.params;
        const submission = await testService.submitTest(testId, req.body.answers, req.user.id);
        res.status(200).json({ success: true, message: 'Test submitted successfully', data: submission });
    } catch (error) {
        if (error.message.includes('not found') || error.message.includes('already submitted')) {
            return res.status(400).json({ success: false, message: error.message });
        }
        next(error);
    }
};

/**
 * Gets a single test by its ID.
 */
exports.getTestById = async (req, res, next) => {
    try {
        const test = await testService.getTestById(req.params.testId);
        res.status(200).json({ success: true, message: 'Test fetched successfully', data: test });
    } catch (error) {
        if (error.message.includes('not found')) {
            return res.status(404).json({ success: false, message: error.message });
        }
        next(error);
    }
};
