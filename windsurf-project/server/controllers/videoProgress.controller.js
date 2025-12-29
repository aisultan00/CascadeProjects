// server/controllers/videoProgress.controller.js

const videoProgressService = require('../services/videoProgress.service');
const { validationResult } = require('express-validator');

/**
 * Records video progress for a student
 */
exports.recordProgress = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: 'Validation failed', data: errors.array() });
  }

  try {
    const { lessonId, courseId, progressPercentage, totalSecondsWatched } = req.body;
    const progress = await videoProgressService.recordProgress(
      req.user.id,
      lessonId,
      courseId,
      progressPercentage,
      totalSecondsWatched
    );

    res.status(200).json({
      success: true,
      message: 'Video progress recorded successfully',
      data: progress,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Gets progress for a specific lesson
 */
exports.getProgress = async (req, res, next) => {
  try {
    const { lessonId } = req.params;
    const progress = await videoProgressService.getProgress(req.user.id, lessonId);

    res.status(200).json({
      success: true,
      message: 'Progress fetched successfully',
      data: progress,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Gets all progress for a student in a course
 */
exports.getCourseProgress = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const progress = await videoProgressService.getCourseProgress(req.user.id, courseId);

    res.status(200).json({
      success: true,
      message: 'Course progress fetched successfully',
      data: progress,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Gets overall completion percentage for a course
 */
exports.getCourseCompletionPercentage = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const completionData = await videoProgressService.calculateCourseCompletionPercentage(req.user.id, courseId);

    res.status(200).json({
      success: true,
      message: 'Completion percentage calculated',
      data: completionData,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Gets at-risk students for a teacher's course
 */
exports.getAtRiskStudents = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const { threshold = 20 } = req.query;

    const atRiskStudents = await videoProgressService.getAtRiskStudents(courseId, parseInt(threshold));

    res.status(200).json({
      success: true,
      message: 'At-risk students retrieved',
      data: atRiskStudents,
    });
  } catch (error) {
    next(error);
  }
};
