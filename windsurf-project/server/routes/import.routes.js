// server/routes/import.routes.js

const express = require('express');
const router = express.Router();
const importController = require('../controllers/import.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');
const upload = require('../middlewares/upload.middleware');

// @route   POST api/import/course
// @desc    Import a course from a .zip file
// @access  Private (Teacher)
router.post('/course', [protect, authorize('teacher', 'admin')], upload.single('course'), importController.importCourse);

module.exports = router;
