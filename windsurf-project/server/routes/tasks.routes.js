// server/routes/tasks.routes.js

const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const tasksController = require('../controllers/tasks.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');
const multer = require('multer');

// Multer config for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'server/uploads/submissions');
    },
    filename: function (req, file, cb) {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});
const upload = multer({ storage: storage });

// @route   POST api/tasks/submissions
// @desc    Create a new submission for an assignment
// @access  Private (Student)
router.post('/submissions', [protect, authorize('student')], upload.single('file'), [
    body('assignment', 'Assignment ID is required').isMongoId(),
    // Content can be optional if a file is uploaded
    body('content').optional().isString(),
], tasksController.createSubmission);

// @route   GET api/tasks/submissions/teacher
// @desc    Get all submissions for the logged-in teacher's courses
// @access  Private (Teacher)
router.get('/submissions/teacher', [protect, authorize('teacher', 'admin')], tasksController.getSubmissionsForTeacher);

module.exports = router;
