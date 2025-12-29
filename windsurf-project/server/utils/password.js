// server/utils/password.js

const bcrypt = require('bcrypt');

/**
 * Hashes a password.
 * @param {string} password - The plain text password.
 * @returns {Promise<string>} The hashed password.
 */
exports.hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

/**
 * Compares a plain text password with a hashed password.
 * @param {string} candidatePassword - The plain text password.
 * @param {string} hashedPassword - The hashed password.
 * @returns {Promise<boolean>} True if the passwords match.
 */
exports.comparePassword = async (candidatePassword, hashedPassword) => {
  return bcrypt.compare(candidatePassword, hashedPassword);
};
