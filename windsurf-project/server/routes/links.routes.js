// server/routes/links.routes.js

const express = require('express');
const router = express.Router();
const linksController = require('../controllers/links.controller');
const { protect } = require('../middlewares/auth.middleware');

// @route   GET api/links/invite/:token
// @desc    Use a course invite magic link
// @access  Private
router.get('/invite/:token', protect, linksController.useCourseInviteLink);

module.exports = router;
