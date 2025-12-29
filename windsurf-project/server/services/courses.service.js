// server/services/courses.service.js

const Course = require('../models/Course');
const User = require('../models/User');
const MagicLink = require('../models/MagicLink');
const { getPagination } = require('../utils/pagination');

/**
 * Creates a new course.
 * @param {object} courseData - The data for the new course.
 * @param {string} teacherId - The ID of the teacher creating the course.
 * @returns {Promise<object>} The newly created course.
 */
exports.createCourse = async (courseData, teacherId) => {
  const course = new Course({ ...courseData, teacher: teacherId });
  await course.save();
  return course;
};

/**
 * Gets all courses with pagination.
 * @param {object} query - The request query parameters.
 * @returns {Promise<object>} An object with courses and pagination info.
 */
exports.getAllCourses = async (query) => {
  const { limit, skip, page } = getPagination(query);
  const total = await Course.countDocuments({ status: { $in: ['upcoming', 'active'] } });
  const courses = await Course.find({ status: { $in: ['upcoming', 'active'] } })
    .populate('teacher', 'name')
    .populate('category', 'name slug')
    .sort({ createdAt: -1 })
    .limit(limit)
    .skip(skip);

  const totalPages = Math.ceil(total / limit);
  return { courses, total, page, totalPages };
};

/**
 * Gets a single course by its ID.
 * @param {string} courseId - The ID of the course.
 * @returns {Promise<object>} The course details.
 */
exports.getCourseById = async (courseId) => {
  const course = await Course.findById(courseId)
    .populate('teacher', 'name avatar')
    .populate({
      path: 'modules',
      populate: {
        path: 'lessons',
        populate: {
          path: 'tests'
        }
      }
    })
    .populate('category', 'name')
    .populate('students.student', 'name avatar');
  if (!course) {
    throw new Error('Course not found');
  }
  return course;
};
