// server/services/tasks.service.js

const Submission = require('../models/Submission');

/**
 * Submits a solution for an assignment or project.
 * @param {object} submissionData - The data for the submission.
 * @param {string} studentId - The ID of the student submitting.
 * @returns {Promise<object>} The new submission.
 */
exports.createSubmission = async (submissionData, studentId) => {
  const submission = new Submission({ ...submissionData, student: studentId });
  await submission.save();
  return submission;
};

/**
 * Gets all submissions for a specific teacher.
 * @param {string} teacherId - The ID of the teacher.
 * @returns {Promise<Array>} A list of submissions.
 */
exports.getSubmissionsForTeacher = async (teacherId) => {
  const submissions = await Submission.find()
    .populate({
      path: 'assignment',
      populate: {
        path: 'lesson',
        populate: {
          path: 'course',
          match: { teacher: teacherId },
        },
      },
    })
    .populate('student', 'name email');

  // Filter out submissions where the course teacher doesn't match
  return submissions.filter(s => s.assignment && s.assignment.lesson && s.assignment.lesson.course);
};
