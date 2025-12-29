// server/models/OralResponse.js

const mongoose = require('mongoose');

const OralResponseSchema = new mongoose.Schema({
  lesson: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lesson',
    required: true,
  },
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  fileUrl: {
    type: String,
    required: true,
  },
  graded: {
    type: Boolean,
    default: false,
  },
  grade: {
    type: Number,
  },
  feedback: {
    type: String,
  },
}, { timestamps: true });

module.exports = mongoose.model('OralResponse', OralResponseSchema);
