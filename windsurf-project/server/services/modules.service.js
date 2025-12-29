// server/services/modules.service.js

const Course = require('../models/Course');
const Module = require('../models/Module');

/**
 * Creates a new module and adds it to a course.
 * @param {object} moduleData - The data for the new module.
 * @param {string} courseId - The ID of the course to add the module to.
 * @param {string} teacherId - The ID of the teacher creating the module.
 * @returns {Promise<object>} The newly created module.
 */
exports.createModule = async (moduleData, courseId, teacherId) => {
  const course = await Course.findById(courseId);
  if (!course) {
    throw new Error('Course not found');
  }
  if (course.teacher.toString() !== teacherId) {
    throw new Error('User is not authorized to add modules to this course');
  }

  const module = new Module({ ...moduleData, course: courseId });
  await module.save();

  course.modules.push(module._id);
  await course.save();

  return module;
};

/**
 * Updates an existing module.
 * @param {string} moduleId - The ID of the module to update.
 * @param {object} updateData - The data to update the module with.
 * @param {string} teacherId - The ID of the teacher updating the module.
 * @returns {Promise<object>} The updated module.
 */
exports.updateModule = async (moduleId, updateData, teacherId) => {
    const module = await Module.findById(moduleId).populate('course');
    if (!module) {
        throw new Error('Module not found');
    }
    if (module.course.teacher.toString() !== teacherId) {
        throw new Error('User is not authorized to update this module');
    }

    Object.assign(module, updateData);
    await module.save();
    return module;
};

/**
 * Deletes a module.
 * @param {string} moduleId - The ID of the module to delete.
 * @param {string} teacherId - The ID of the teacher deleting the module.
 */
exports.deleteModule = async (moduleId, teacherId) => {
    const module = await Module.findById(moduleId).populate('course');
    if (!module) {
        throw new Error('Module not found');
    }
    if (module.course.teacher.toString() !== teacherId) {
        throw new Error('User is not authorized to delete this module');
    }

    const Lesson = require('../models/Lesson');
    
    // Delete all lessons within the module (cascading delete)
    await Lesson.deleteMany({ module: moduleId });

    // Remove module from course's modules array
    await Course.findByIdAndUpdate(module.course._id, { $pull: { modules: moduleId } });

    await module.remove();
};
