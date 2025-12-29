// server/services/auth.service.js

const User = require('../models/User');
const jwt = require('jsonwebtoken');
const env = require('../config/env');
const { generateAccessToken, generateRefreshToken } = require('../utils/jwt');

/**
 * Registers a new user.
 * @param {object} userData - The user's data.
 * @returns {Promise<object>} The new user and tokens.
 */
exports.registerUser = async (userData) => {
  const { name, email, password, role } = userData;
  const user = await User.create({ name, email, password, role });

  const accessToken = generateAccessToken(user._id);
  const refreshToken = generateRefreshToken(user._id);

  // Return user without password
  const userResponse = user.toObject();
  delete userResponse.password;

  return { user: userResponse, accessToken, refreshToken };
};

/**
 * Logs in a user.
 * @param {string} email - The user's email.
 * @param {string} password - The user's password.
 * @returns {Promise<object>} The user and tokens.
 */
exports.loginUser = async (email, password) => {
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    throw new Error('Invalid credentials');
  }

  const accessToken = generateAccessToken(user._id);
  const refreshToken = generateRefreshToken(user._id);

  const userResponse = user.toObject();
  delete userResponse.password;

  return { user: userResponse, accessToken, refreshToken };
};

/**
 * Refreshes the access token using a valid refresh token.
 * @param {string} refreshToken - The refresh token.
 * @returns {Promise<object>} New access token.
 */
exports.refreshAccessToken = async (refreshToken) => {
  try {
    const decoded = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET);
    
    // Verify user still exists
    const user = await User.findById(decoded.id);
    if (!user) {
      throw new Error('User not found');
    }

    const accessToken = generateAccessToken(user._id);
    return { accessToken };
  } catch (error) {
    throw new Error('Invalid or expired refresh token');
  }
};
