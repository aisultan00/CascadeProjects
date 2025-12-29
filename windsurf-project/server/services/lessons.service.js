// server/services/lessons.service.js

const Lesson = require('../models/Lesson');
const Module = require('../models/Module');

/**
 * Creates a new lesson and adds it to a module.
 * @param {object} lessonData - The data for the new lesson.
 * @returns {Promise<object>} The newly created lesson.
 */
exports.createLesson = async (lessonData, teacherId) => {
  const module = await Module.findById(lessonData.module).populate('course');
  if (!module) {
    throw new Error('Module not found');
  }
  if (module.course.teacher.toString() !== teacherId) {
    throw new Error('User is not authorized to add lessons to this module');
  }
  const lesson = new Lesson(lessonData);
  await lesson.save();

  // Add lesson to the parent module
  await Module.findByIdAndUpdate(lesson.module, { $push: { lessons: lesson._id } });

  return lesson;
};

/**
 * Gets a single lesson by its ID.
 * @param {string} lessonId - The ID of the lesson.
 * @returns {Promise<object>} The lesson details.
 */
exports.getLessonById = async (lessonId) => {
  const lesson = await Lesson.findById(lessonId).populate({ path: 'module', populate: { path: 'course' } });
  if (!lesson) {
    throw new Error('Lesson not found');
  }

  return lesson;
};

/**
 * Updates an existing lesson.
 * @param {string} lessonId - The ID of the lesson to update.
 * @param {object} updateData - The data to update the lesson with.
 * @param {string} teacherId - The ID of the teacher updating the lesson.
 * @returns {Promise<object>} The updated lesson.
 */
exports.updateLesson = async (lessonId, updateData, teacherId) => {
    const lesson = await Lesson.findById(lessonId).populate({ 
        path: 'module', 
        populate: { path: 'course' } 
    });
    if (!lesson) {
        throw new Error('Lesson not found');
    }
    if (lesson.module.course.teacher.toString() !== teacherId) {
        throw new Error('User is not authorized to update this lesson');
    }

    Object.assign(lesson, updateData);
    await lesson.save();
    return lesson;
};

/**
 * Deletes a lesson.
 * @param {string} lessonId - The ID of the lesson to delete.
 * @param {string} teacherId - The ID of the teacher deleting the lesson.
 */
exports.deleteLesson = async (lessonId, teacherId) => {
    const lesson = await Lesson.findById(lessonId).populate({ 
        path: 'module', 
        populate: { path: 'course' } 
    });
    if (!lesson) {
        throw new Error('Lesson not found');
    }
    if (lesson.module.course.teacher.toString() !== teacherId) {
        throw new Error('User is not authorized to delete this lesson');
    }

    // Remove lesson from module's lessons array
    await Module.findByIdAndUpdate(lesson.module._id, { $pull: { lessons: lessonId } });

    await lesson.remove();
};

/**
 * Updates the progress of a lesson for a student.
 * @param {string} lessonId - The ID of the lesson to update.
 * @param {string} userId - The ID of the student.
 * @param {number} progress - The new progress percentage.
 */
exports.updateProgress = async (lessonId, userId, progress) => {
    const lesson = await Lesson.findById(lessonId).populate({ 
        path: 'module', 
        populate: { path: 'course' } 
    });
    if (!lesson) {
        throw new Error('Lesson not found');
    }

    const isEnrolled = lesson.module.course.students.some(s => s.student.toString() === userId);
    if (!isEnrolled) {
        throw new Error('User is not authorized to update progress for this lesson');
    }

    // In a real app, you would store progress per student in the database.
    // For this mock, we'll just log it.
    console.log(`Updating progress for lesson ${lessonId} for user ${userId} to ${progress}%`);
};
