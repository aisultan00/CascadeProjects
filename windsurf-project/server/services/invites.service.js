// server/services/invites.service.js

const InviteLink = require('../models/InviteLink');
const Course = require('../models/Course');

/**
 * Generates a new one-time invite link for a course.
 * @param {string} courseId - The ID of the course.
 * @param {string} teacherId - The ID of the teacher generating the link.
 * @returns {Promise<object>} The newly created invite link.
 */
exports.generateInviteLink = async (courseId, teacherId) => {
  const course = await Course.findById(courseId);
  if (!course) {
    throw new Error('Course not found');
  }
  if (course.teacher.toString() !== teacherId) {
    throw new Error('User is not authorized to generate invite links for this course');
  }

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 1); // Link expires in 1 day

  const link = new InviteLink({ course: courseId, expiresAt });
  await link.save();
  return link;
};

/**
 * Enrolls a student in a course using an invite link.
 * @param {string} token - The invite link token.
 * @param {string} userId - The ID of the student enrolling.
 * @returns {Promise<object>} The updated course.
 */
exports.enrollWithInviteLink = async (token, userId) => {
    const link = await InviteLink.findOne({ token });
    if (!link) {
        throw new Error('Invite link not found');
    }
    if (link.isUsed) {
        throw new Error('Invite link has already been used');
    }
    if (link.expiresAt < new Date()) {
        throw new Error('Invite link has expired');
    }

    const course = await Course.findById(link.course);
    if (!course) {
        throw new Error('Course not found');
    }
    if (course.students.some(s => s.student.toString() === userId)) {
        throw new Error('You are already enrolled in this course');
    }

    course.students.push({ student: userId });
    link.isUsed = true;

    await Promise.all([course.save(), link.save()]);

    return course;
};
