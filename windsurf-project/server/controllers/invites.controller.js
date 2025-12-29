// server/controllers/invites.controller.js

const inviteService = require('../services/invites.service');

/**
 * Generates a new one-time invite link for a course.
 */
exports.generateInviteLink = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const link = await inviteService.generateInviteLink(courseId, req.user.id);
    res.status(201).json({ success: true, message: 'Invite link generated successfully', data: link });
  } catch (error) {
    if (error.message.includes('not authorized')) {
        return res.status(403).json({ success: false, message: error.message });
    }
    next(error);
  }
};

/**
 * Enrolls a student in a course using an invite link.
 */
exports.enrollWithInviteLink = async (req, res, next) => {
    try {
        const { token } = req.params;
        const course = await inviteService.enrollWithInviteLink(token, req.user.id);
        res.status(200).json({ success: true, message: 'Successfully enrolled in course', data: course });
    } catch (error) {
        if (error.message.includes('not found') || error.message.includes('expired') || error.message.includes('already used') || error.message.includes('already enrolled')) {
            return res.status(400).json({ success: false, message: error.message });
        }
        next(error);
    }
};
