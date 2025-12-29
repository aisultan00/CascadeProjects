// server/models/Test.js

const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswer: { type: Number, required: true }, // Index of the correct option
});

const testSchema = new mongoose.Schema({
  lesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson', required: true, unique: true },
  questions: [questionSchema],
  duration: { type: Number, required: true }, // Duration in minutes
}, { timestamps: true });

module.exports = mongoose.model('Test', testSchema);
