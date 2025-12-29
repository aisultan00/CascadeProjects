// server/models/Assignment.js

const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
  lesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson', required: true, unique: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  deadline: { type: Date, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Assignment', assignmentSchema);
