// server/routes/invites.routes.js

const express = require('express');
const router = express.Router();
const invitesController = require('../controllers/invites.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

// @route   POST api/invites/generate/:courseId
// @desc    Generate a new one-time invite link
// @access  Private (Teacher)
router.post('/generate/:courseId', [protect, authorize('teacher', 'admin')], invitesController.generateInviteLink);

// @route   POST api/invites/enroll/:token
// @desc    Enroll in a course using an invite link
// @access  Private (Student)
router.post('/enroll/:token', [protect, authorize('student')], invitesController.enrollWithInviteLink);

module.exports = router;
