// server/controllers/import.controller.js

const importService = require('../services/import.service');

/**
 * Imports a course from a .zip file.
 */
exports.importCourse = async (req, res, next) => {
  try {
    const course = await importService.importCourse(req.file, req.user.id);
    res.status(201).json({ success: true, message: 'Course imported successfully', data: course });
  } catch (error) {
    next(error);
  }
};
