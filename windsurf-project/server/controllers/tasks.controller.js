// server/controllers/tasks.controller.js

const taskService = require('../services/tasks.service');
const { validationResult } = require('express-validator');

/**
 * Creates a new submission for an assignment.
 */
exports.createSubmission = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: 'Validation failed', data: errors.array() });
  }

  try {
    // If a file is uploaded, add its path to the body
    if (req.file) {
      req.body.filePath = req.file.path;
    }

    const submission = await taskService.createSubmission(req.body, req.user.id);
    res.status(201).json({ success: true, message: 'Submission created successfully', data: submission });
  } catch (error) {
     if (error.code === 11000) { // Duplicate key error for submission
      return res.status(409).json({ success: false, message: 'You have already submitted for this task.' });
    }
    next(error);
  }
};

/**
 * Gets all submissions for the logged-in teacher.
 */
exports.getSubmissionsForTeacher = async (req, res, next) => {
    try {
        const submissions = await taskService.getSubmissionsForTeacher(req.user.id);
        res.status(200).json({ success: true, message: 'Submissions fetched successfully', data: submissions });
    } catch (error) {
        next(error);
    }
};
