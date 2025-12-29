// server/models/Project.js

const mongoose = require('mongoose');

// Note: The project is a type of lesson. Submission for projects will be handled
// via the generic Assignment and Submission models for simplicity.
const projectSchema = new mongoose.Schema({
    lesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson', required: true, unique: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    deadline: { type: Date, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
