// server/models/Submission.js

const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
  assignment: { type: mongoose.Schema.Types.ObjectId, ref: 'Assignment', required: true },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String }, // Can be text or a file path
  filePath: { type: String },
  submittedAt: { type: Date, default: Date.now },
  grade: { type: Number, min: 0, max: 100 },
  feedback: { type: String },
  status: {
    type: String,
    enum: ['submitted', 'graded'],
    default: 'submitted',
  },
}, { timestamps: true });

// Ensure a student can only submit once per assignment
submissionSchema.index({ assignment: 1, student: 1 }, { unique: true });

module.exports = mongoose.model('Submission', submissionSchema);
