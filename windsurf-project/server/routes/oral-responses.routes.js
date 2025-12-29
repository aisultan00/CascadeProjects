// server/routes/oral-responses.routes.js

const express = require('express');
const router = express.Router();
const oralResponsesController = require('../controllers/oral-responses.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');
const upload = require('../middlewares/upload.middleware');

// @route   POST api/oral-responses/:lessonId
// @desc    Upload an oral response for a lesson
// @access  Private (Student)
router.post('/:lessonId', [protect, authorize('student')], upload.single('response'), oralResponsesController.uploadResponse);

module.exports = router;
