// server/models/Course.js

const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  assistants: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    role: { type: String, enum: ['moderator', 'helper', 'grader'] },
  }],
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
  registrationStart: { type: Date, required: true },
  registrationDeadline: { type: Date, required: true },
  courseStart: { type: Date, required: true },
  courseEnd: { type: Date, required: true },
  mode: {
    type: String,
    enum: ['public', 'private', 'invite'],
    required: true,
  },
  password: { type: String }, // For private courses
  modules: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Module' }],
  students: [
    {
      student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      registeredAt: { type: Date, default: Date.now },
      progress: { type: Number, default: 0 }, // Percentage
    },
  ],
  status: {
    type: String,
    enum: ['upcoming', 'active', 'completed', 'hidden'],
    default: 'upcoming',
  },
}, { timestamps: true });

// Hash password for private courses before saving
courseSchema.pre('save', async function (next) {
  if (this.mode === 'private' && this.isModified('password')) {
    const bcrypt = require('bcrypt');
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  }
  next();
});

module.exports = mongoose.model('Course', courseSchema);
