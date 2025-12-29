// server/models/Activity.js

const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    action: {
      type: String,
      enum: ['viewed_lesson', 'submitted_test', 'enrolled_course', 'completed_lesson', 'started_course'],
      required: true,
    },
    metadata: {
      lessonId: mongoose.Schema.Types.ObjectId,
      testId: mongoose.Schema.Types.ObjectId,
      moduleId: mongoose.Schema.Types.ObjectId,
      score: Number,
      timeSpent: Number, // in seconds
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Index for faster queries
activitySchema.index({ student: 1, course: 1, createdAt: -1 });
activitySchema.index({ course: 1, createdAt: -1 });

module.exports = mongoose.model('Activity', activitySchema);
