// server/utils/jwt.js

const jwt = require('jsonwebtoken');
const env = require('../config/env');

/**
 * Generates a JWT access token.
 * @param {string} id - The user ID.
 * @returns {string} The generated JWT.
 */
exports.generateAccessToken = (id) => {
  return jwt.sign({ id }, env.JWT_ACCESS_SECRET, {
    expiresIn: env.JWT_ACCESS_EXPIRES_IN,
  });
};

/**
 * Generates a JWT refresh token.
 * @param {string} id - The user ID.
 * @returns {string} The generated JWT.
 */
exports.generateRefreshToken = (id) => {
  return jwt.sign({ id }, env.JWT_REFRESH_SECRET, {
    expiresIn: env.JWT_REFRESH_EXPIRES_IN,
  });
};
