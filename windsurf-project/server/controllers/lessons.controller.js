// server/controllers/lessons.controller.js

const lessonService = require('../services/lessons.service');
const { validationResult } = require('express-validator');

/**
 * Creates a new lesson.
 */
exports.createLesson = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: 'Validation failed', data: errors.array() });
  }

  try {
    const lesson = await lessonService.createLesson(req.body, req.user.id);
    res.status(201).json({ success: true, message: 'Lesson created successfully', data: lesson });
  } catch (error) {
    next(error);
  }
};

/**
 * Gets a single lesson by its ID.
 */
exports.getLessonById = async (req, res, next) => {
  try {
    const lesson = await lessonService.getLessonById(req.params.id);
    res.status(200).json({ success: true, message: 'Lesson fetched successfully', data: lesson });
  } catch (error) {
    if (error.message.includes('not found')) {
        return res.status(404).json({ success: false, message: error.message });
    }
    next(error);
  }
};

/**
 * Updates an existing lesson.
 */
exports.updateLesson = async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, message: 'Validation failed', data: errors.array() });
    }

    try {
        const { id } = req.params;
        const lesson = await lessonService.updateLesson(id, req.body, req.user.id);
        res.status(200).json({ success: true, message: 'Lesson updated successfully', data: lesson });
    } catch (error) {
        if (error.message.includes('not found') || error.message.includes('not authorized')) {
            return res.status(error.message.includes('not found') ? 404 : 403).json({ success: false, message: error.message });
        }
        next(error);
    }
};

/**
 * Deletes a lesson.
 */
exports.deleteLesson = async (req, res, next) => {
    try {
        const { id } = req.params;
        await lessonService.deleteLesson(id, req.user.id);
        res.status(200).json({ success: true, message: 'Lesson deleted successfully' });
    } catch (error) {
        if (error.message.includes('not found') || error.message.includes('not authorized')) {
            return res.status(error.message.includes('not found') ? 404 : 403).json({ success: false, message: error.message });
        }
        next(error);
    }
};

/**
 * Updates the progress of a lesson for a student.
 */
exports.updateProgress = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { progress } = req.body;
        await lessonService.updateProgress(id, req.user.id, progress);
        res.status(200).json({ success: true, message: 'Progress updated successfully' });
    } catch (error) {
        if (error.message.includes('not found') || error.message.includes('not authorized')) {
            return res.status(error.message.includes('not found') ? 404 : 403).json({ success: false, message: error.message });
        }
        next(error);
    }
};

/**
 * Creates a new lesson in a module.
 */
exports.createLessonInModule = async (req, res, next) => {
  const errors = require('express-validator').validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: 'Validation failed', data: errors.array() });
  }

  try {
    const Module = require('../models/Module');
    const module = await Module.findById(req.params.moduleId).populate('course');
    
    if (!module) {
      return res.status(404).json({ success: false, message: 'Module not found' });
    }

    if (module.course.teacher.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to add lessons to this module' });
    }

    const lessonData = {
      title: req.body.title,
      content: req.body.description || '',
      videoUrl: req.body.videoUrl,
      module: req.params.moduleId,
      course: module.course._id,
      type: 'video',
    };

    // Service will automatically add lesson to module via $push
    const lesson = await lessonService.createLesson(lessonData, req.user.id);

    res.status(201).json({ success: true, message: 'Lesson created successfully', data: lesson });
  } catch (error) {
    if (error.message.includes('not found') || error.message.includes('not authorized')) {
      return res.status(error.message.includes('not found') ? 404 : 403).json({ success: false, message: error.message });
    }
    next(error);
  }
};

