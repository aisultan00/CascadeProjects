// server/models/MagicLink.js

const mongoose = require('mongoose');
const crypto = require('crypto');
const { MAGIC_LINK_TYPES, MAGIC_LINK_EXPIRY } = require('../utils/constants');

const magicLinkSchema = new mongoose.Schema({
  token: { type: String, required: true, unique: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
  email: { type: String },
  expiresAt: { type: Date, required: true, default: () => new Date(Date.now() + MAGIC_LINK_EXPIRY) },
  isUsed: { type: Boolean, default: false },
  type: { type: String, enum: [MAGIC_LINK_TYPES.ENROLLMENT, MAGIC_LINK_TYPES.INVITE, MAGIC_LINK_TYPES.RESET], default: MAGIC_LINK_TYPES.ENROLLMENT },
}, { timestamps: true });

// Generate a token before saving
magicLinkSchema.pre('validate', function(next) {
  if (this.isNew) {
    this.token = crypto.randomBytes(32).toString('hex');
  }
  next();
});

module.exports = mongoose.model('MagicLink', magicLinkSchema);
