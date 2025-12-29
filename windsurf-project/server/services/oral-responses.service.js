// server/services/oral-responses.service.js

const Lesson = require('../models/Lesson');
const OralResponse = require('../models/OralResponse'); // Assuming this model exists

/**
 * Uploads an oral response for a lesson.
 * @param {string} lessonId - The ID of the lesson.
 * @param {string} userId - The ID of the student.
 * @param {object} file - The uploaded file.
 * @returns {Promise<object>} The newly created oral response.
 */
exports.uploadResponse = async (lessonId, userId, file) => {
  const lesson = await Lesson.findById(lessonId).populate({ path: 'module', populate: { path: 'course' } });
  if (!lesson) {
    throw new Error('Lesson not found');
  }

  const isEnrolled = lesson.module.course.students.some(s => s.student.toString() === userId);
  if (!isEnrolled) {
    throw new Error('User is not authorized to submit a response for this lesson');
  }

  const response = new OralResponse({
    lesson: lessonId,
    student: userId,
    fileUrl: file.path,
  });

  await response.save();
  return response;
};
