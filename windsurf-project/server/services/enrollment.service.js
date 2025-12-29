// server/services/enrollment.service.js

const Course = require('../models/Course');
const User = require('../models/User');
const MagicLink = require('../models/MagicLink');
const { sendEmail } = require('../utils/email');

/**
 * Enrolls a student in a public course.
 * @param {string} courseId - The ID of the course to enroll in.
 * @param {string} userId - The ID of the student enrolling.
 * @returns {Promise<object>} The updated course.
 */
exports.enrollInPublicCourse = async (courseId, userId) => {
  const course = await Course.findById(courseId);
  if (!course) {
    throw new Error('Course not found');
  }
  if (course.mode !== 'public') {
    throw new Error('This course is not public');
  }
  if (course.students.some(s => s.student.toString() === userId)) {
    throw new Error('You are already enrolled in this course');
  }

  course.students.push({ student: userId });
  await course.save();

  return course;
};

/**
 * Enrolls a student in a private course using a password.
 * @param {string} courseId - The ID of the course to enroll in.
 * @param {string} userId - The ID of the student enrolling.
 * @param {string} password - The password for the private course.
 * @returns {Promise<object>} The updated course.
 */
exports.requestPrivateCourseEnrollment = async (courseId, userId, password) => {
    const course = await Course.findById(courseId);
    if (!course) {
        throw new Error('Course not found');
    }
    if (course.mode !== 'private') {
        throw new Error('This course is not private');
    }
    if (course.students.some(s => s.student.toString() === userId)) {
        throw new Error('You are already enrolled in this course');
    }

    // Verify password against hashed course password
    const bcrypt = require('bcrypt');
    if (!await bcrypt.compare(password, course.password)) {
      throw new Error('Invalid password');
    }
    // Generate and send one-time code
    const user = await User.findById(userId);
    const magicLink = await MagicLink.create({
        user: userId,
        course: courseId,
        type: 'enrollment',
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    });

    const emailText = `Your enrollment code for ${course.title} is: ${magicLink.token}`;
    await sendEmail({
        to: user.email,
        subject: `Enrollment Code for ${course.title}`,
        text: emailText,
    });
};

exports.confirmPrivateCourseEnrollment = async (courseId, userId, token) => {
    const magicLink = await MagicLink.findOne({
        token,
        user: userId,
        course: courseId,
        type: 'enrollment',
        expiresAt: { $gt: Date.now() },
        isUsed: false,
    });

    if (!magicLink) {
        throw new Error('Invalid or expired enrollment code');
    }

    const course = await Course.findById(courseId);
    if (!course) {
        throw new Error('Course not found');
    }

    course.students.push({ student: userId });
    magicLink.isUsed = true;

    await Promise.all([course.save(), magicLink.save()]);

    return course;
};
