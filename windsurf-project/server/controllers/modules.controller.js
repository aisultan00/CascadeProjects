// server/controllers/modules.controller.js

const moduleService = require('../services/modules.service');
const { validationResult } = require('express-validator');

/**
 * Creates a new module within a course.
 */
exports.createModule = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: 'Validation failed', data: errors.array() });
  }

  try {
    const { courseId } = req.params;
    const module = await moduleService.createModule(req.body, courseId, req.user.id);
    res.status(201).json({ success: true, message: 'Module created successfully', data: module });
  } catch (error) {
    if (error.message.includes('not authorized')) {
        return res.status(403).json({ success: false, message: error.message });
    }
    next(error);
  }
};

/**
 * Updates an existing module.
 */
exports.updateModule = async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, message: 'Validation failed', data: errors.array() });
    }

    try {
        const { moduleId } = req.params;
        const module = await moduleService.updateModule(moduleId, req.body, req.user.id);
        res.status(200).json({ success: true, message: 'Module updated successfully', data: module });
    } catch (error) {
        if (error.message.includes('not found') || error.message.includes('not authorized')) {
            return res.status(error.message.includes('not found') ? 404 : 403).json({ success: false, message: error.message });
        }
        next(error);
    }
};

/**
 * Deletes a module.
 */
exports.deleteModule = async (req, res, next) => {
    try {
        const { moduleId } = req.params;
        await moduleService.deleteModule(moduleId, req.user.id);
        res.status(200).json({ success: true, message: 'Module deleted successfully' });
    } catch (error) {
        if (error.message.includes('not found') || error.message.includes('not authorized')) {
            return res.status(error.message.includes('not found') ? 404 : 403).json({ success: false, message: error.message });
        }
        next(error);
    }
};
