// server/models/TestSubmission.js

const mongoose = require('mongoose');

const testSubmissionSchema = new mongoose.Schema({
  test: { type: mongoose.Schema.Types.ObjectId, ref: 'Test', required: true },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  answers: [{ type: Number, required: true }], // Array of selected option indices
  score: { type: Number, required: true }, // Percentage score
  submittedAt: { type: Date, default: Date.now },
}, { timestamps: true });

// Ensure a student can only submit once per test
testSubmissionSchema.index({ test: 1, student: 1 }, { unique: true });

module.exports = mongoose.model('TestSubmission', testSubmissionSchema);
