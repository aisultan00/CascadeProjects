// server/models/Lesson.js

const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: {
    type: String,
    enum: ['video', 'text', 'test', 'assignment', 'project', 'oral_response'],
    required: true,
  },
  content: { type: String }, // For text lessons
  videoUrl: { type: String }, // For video lessons
  module: { type: mongoose.Schema.Types.ObjectId, ref: 'Module', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true }, // For quick reference
  order: { type: Number, default: 0 },
}, { timestamps: true });

// Virtual field to populate tests
lessonSchema.virtual('tests', {
  ref: 'Test',
  localField: '_id',
  foreignField: 'lesson'
});

// Enable virtuals in JSON
lessonSchema.set('toJSON', { virtuals: true });
lessonSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Lesson', lessonSchema);
