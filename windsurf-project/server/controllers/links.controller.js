// server/controllers/links.controller.js

const linkService = require('../services/links.service');

/**
 * Uses a magic link to enroll the current user in a course.
 */
exports.useCourseInviteLink = async (req, res, next) => {
  try {
    const { token } = req.params;
    const course = await linkService.useCourseInviteLink(token, req.user.id);
    res.status(200).json({ success: true, message: 'Successfully enrolled in course', data: course });
  } catch (error) {
    if (error.message === 'Invalid or expired invitation link.') {
        return res.status(400).json({ success: false, message: error.message });
    }
    if (error.message === 'Course not found.') {
        return res.status(404).json({ success: false, message: error.message });
    }
    next(error);
  }
};
