// server/services/users.service.js

const User = require('../models/User');
const Course = require('../models/Course');
const Lesson = require('../models/Lesson');
const TestSubmission = require('../models/TestSubmission');

/**
 * Gets the profile of the currently authenticated user.
 * @param {string} userId - The ID of the user.
 * @returns {Promise<object>} The user's profile.
 */
exports.getUserProfile = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new Error('User not found');
  }
  return user;
};

/**
 * Gets the list of top teachers by rating.
 * @returns {Promise<Array>} A list of top teachers.
 */
exports.getTopTeachers = async () => {
  return User.find({ role: 'teacher' })
    .sort({ 'teacherInfo.rating': -1 })
    .limit(10)
    .select('name avatar teacherInfo.rating');
};

/**
 * Gets the list of top students by completed courses.
 * @returns {Promise<Array>} A list of top students.
 */
exports.getTopStudents = async () => {
  return User.find({ role: 'student' })
    .sort({ 'studentInfo.completedCourses.length': -1 })
    .limit(10)
    .select('name avatar studentInfo.completedCourses');
};

/**
 * Gets all courses a student is enrolled in.
 * @param {string} userId - The ID of the student.
 * @returns {Promise<Array>} A list of enrolled courses.
 */
exports.getEnrolledCourses = async (userId) => {
  const user = await User.findById(userId).populate('studentInfo.enrolledCourses');
  if (!user) {
    throw new Error('User not found');
  }
  const coursesWithProgress = await Promise.all(user.studentInfo.enrolledCourses.map(async (course) => {
    const totalLessons = await Lesson.countDocuments({ course: course._id });
    const completedLessons = await TestSubmission.countDocuments({ student: userId, test: { $in: course.lessons } }); // This is a simplification
    const progress = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;
    return { ...course.toObject(), progress };
  }));

  return coursesWithProgress;
};

/**
 * Gets all courses a teacher has created.
 * @param {string} userId - The ID of the teacher.
 * @returns {Promise<Array>} A list of created courses.
 */
exports.getTeacherCourses = async (userId) => {
  const courses = await Course.find({ teacher: userId });
  return courses;
};
