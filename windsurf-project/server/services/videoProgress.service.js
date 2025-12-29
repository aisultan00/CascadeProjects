// server/services/videoProgress.service.js

const VideoProgress = require('../models/VideoProgress');
const Lesson = require('../models/Lesson');

/**
 * Records or updates video progress for a student watching a lesson
 * @param {string} studentId - The ID of the student
 * @param {string} lessonId - The ID of the lesson (video)
 * @param {string} courseId - The ID of the course
 * @param {number} progressPercentage - Progress as percentage (0-100)
 * @param {number} totalSecondsWatched - Total seconds of video watched
 * @returns {Promise<object>} The updated video progress record
 */
exports.recordProgress = async (studentId, lessonId, courseId, progressPercentage, totalSecondsWatched) => {
  try {
    // Ensure values are valid
    progressPercentage = Math.min(Math.max(progressPercentage, 0), 100);

    const lesson = await Lesson.findById(lessonId);
    if (!lesson) {
      throw new Error('Lesson not found');
    }

    // Find or create progress record
    let progress = await VideoProgress.findOne({
      student: studentId,
      lesson: lessonId,
    });

    const wasCompleted = progress?.isCompleted || false;

    if (!progress) {
      progress = new VideoProgress({
        student: studentId,
        lesson: lessonId,
        course: courseId,
        progressPercentage,
        totalSecondsWatched,
        startedAt: new Date(),
        lastWatchedAt: new Date(),
      });
    } else {
      // Update existing progress
      progress.progressPercentage = Math.max(progress.progressPercentage, progressPercentage);
      progress.totalSecondsWatched = Math.max(progress.totalSecondsWatched, totalSecondsWatched);
      progress.lastWatchedAt = new Date();
    }

    // Mark as completed if reached 100%
    if (progressPercentage >= 100 && !progress.isCompleted) {
      progress.isCompleted = true;
      progress.completedAt = new Date();
    }

    await progress.save();

    return {
      ...progress.toObject(),
      justCompleted: !wasCompleted && progress.isCompleted,
    };
  } catch (error) {
    throw new Error(`Failed to record video progress: ${error.message}`);
  }
};

/**
 * Gets the progress of a student for a specific lesson
 * @param {string} studentId - The ID of the student
 * @param {string} lessonId - The ID of the lesson
 * @returns {Promise<object>} The video progress record or null
 */
exports.getProgress = async (studentId, lessonId) => {
  try {
    const progress = await VideoProgress.findOne({
      student: studentId,
      lesson: lessonId,
    });
    return progress;
  } catch (error) {
    throw new Error(`Failed to get video progress: ${error.message}`);
  }
};

/**
 * Gets all progress for a student in a course
 * @param {string} studentId - The ID of the student
 * @param {string} courseId - The ID of the course
 * @returns {Promise<Array>} Array of video progress records
 */
exports.getCourseProgress = async (studentId, courseId) => {
  try {
    const progress = await VideoProgress.find({
      student: studentId,
      course: courseId,
    }).populate('lesson', 'title');

    return progress;
  } catch (error) {
    throw new Error(`Failed to get course progress: ${error.message}`);
  }
};

/**
 * Calculates overall progress percentage for a student in a course
 * @param {string} studentId - The ID of the student
 * @param {string} courseId - The ID of the course
 * @returns {Promise<object>} Object with overall progress percentage and count
 */
exports.calculateCourseCompletionPercentage = async (studentId, courseId) => {
  try {
    const progress = await VideoProgress.find({
      student: studentId,
      course: courseId,
    });

    if (progress.length === 0) {
      return { completionPercentage: 0, totalLessons: 0, completedLessons: 0 };
    }

    const completedCount = progress.filter(p => p.isCompleted).length;
    const completionPercentage = Math.round((completedCount / progress.length) * 100);

    return {
      completionPercentage,
      totalLessons: progress.length,
      completedLessons: completedCount,
    };
  } catch (error) {
    throw new Error(`Failed to calculate course completion: ${error.message}`);
  }
};

/**
 * Gets students who are at risk (low progress) in a course
 * @param {string} courseId - The ID of the course
 * @param {number} riskThreshold - Progress percentage below which student is considered at risk (default: 20%)
 * @returns {Promise<Array>} Array of at-risk students with their progress
 */
exports.getAtRiskStudents = async (courseId, riskThreshold = 20) => {
  try {
    const atRiskStudents = await VideoProgress.aggregate([
      { $match: { course: mongoose.Types.ObjectId(courseId) } },
      {
        $group: {
          _id: '$student',
          avgProgress: { $avg: '$progressPercentage' },
          lessonsCount: { $sum: 1 },
        },
      },
      { $match: { avgProgress: { $lt: riskThreshold } } },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'studentInfo',
        },
      },
    ]);

    return atRiskStudents;
  } catch (error) {
    throw new Error(`Failed to get at-risk students: ${error.message}`);
  }
};
