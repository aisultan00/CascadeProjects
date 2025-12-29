// server/models/VideoProgress.js

const mongoose = require('mongoose');

const videoProgressSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  lesson: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lesson',
    required: true,
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true,
  },
  // Progress as percentage (0-100)
  progressPercentage: {
    type: Number,
    default: 0,
    min: 0,
    max: 100,
  },
  // Total duration watched in seconds
  totalSecondsWatched: {
    type: Number,
    default: 0,
  },
  // Whether the video has been fully completed (100%)
  isCompleted: {
    type: Boolean,
    default: false,
  },
  // Timestamp when video was first started
  startedAt: {
    type: Date,
  },
  // Timestamp when video was last watched
  lastWatchedAt: {
    type: Date,
    default: Date.now,
  },
  // Timestamp when video was completed (reached 100%)
  completedAt: {
    type: Date,
  },
}, { timestamps: true });

// Compound index to ensure one progress record per student per lesson
videoProgressSchema.index({ student: 1, lesson: 1 }, { unique: true });

// Index for querying student progress across courses
videoProgressSchema.index({ student: 1, course: 1 });

module.exports = mongoose.model('VideoProgress', videoProgressSchema);
