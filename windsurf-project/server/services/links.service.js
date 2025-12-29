// server/services/links.service.js

const MagicLink = require('../models/MagicLink');
const Course = require('../models/Course');
const User = require('../models/User');

/**
 * Verifies a magic link and enrolls a user in a course.
 * @param {string} token - The magic link token.
 * @param {string} userId - The ID of the user to enroll.
 * @returns {Promise<object>} The updated course.
 */
exports.useCourseInviteLink = async (token, userId) => {
  const link = await MagicLink.findOne({
    token,
    expiresAt: { $gt: new Date() },
    used: false,
  });

  if (!link || !link.course) {
    throw new Error('Invalid or expired invitation link.');
  }

  const course = await Course.findById(link.course);
  if (!course) {
    throw new Error('Course not found.');
  }

  // Check if user is already enrolled
  if (course.students.some(s => s.student.toString() === userId)) {
    link.used = true;
    await link.save();
    return course; // Already enrolled, just invalidate the link
  }

  course.students.push({ student: userId });
  await course.save();

  link.used = true;
  await link.save();

  return course;
};
