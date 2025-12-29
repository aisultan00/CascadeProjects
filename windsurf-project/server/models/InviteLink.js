// server/models/InviteLink.js

const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const InviteLinkSchema = new mongoose.Schema({
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true,
  },
  token: {
    type: String,
    default: uuidv4,
    unique: true,
  },
  expiresAt: {
    type: Date,
    required: true,
  },
  isUsed: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

module.exports = mongoose.model('InviteLink', InviteLinkSchema);
