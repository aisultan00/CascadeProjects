// server/controllers/oral-responses.controller.js

const oralResponseService = require('../services/oral-responses.service');

/**
 * Uploads an oral response for a lesson.
 */
exports.uploadResponse = async (req, res, next) => {
  try {
    const { lessonId } = req.params;
    const response = await oralResponseService.uploadResponse(lessonId, req.user.id, req.file);
    res.status(201).json({ success: true, message: 'Response uploaded successfully', data: response });
  } catch (error) {
    if (error.message.includes('not found') || error.message.includes('not authorized')) {
        return res.status(error.message.includes('not found') ? 404 : 403).json({ success: false, message: error.message });
    }
    next(error);
  }
};
