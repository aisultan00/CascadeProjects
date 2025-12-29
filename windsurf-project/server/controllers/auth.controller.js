// server/controllers/auth.controller.js

const authService = require('../services/auth.service');
const { validationResult } = require('express-validator');

/**
 * Handles user registration.
 */
exports.register = async (req, res, next) => {
  // Validate request
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: 'Validation failed', data: errors.array() });
  }

  try {
    const { name, email, password, role } = req.body;
    const { user, accessToken, refreshToken } = await authService.registerUser({ name, email, password, role });
    res.status(201).json({ 
      success: true, 
      message: 'User registered successfully', 
      data: { user, accessToken, refreshToken } 
    });
  } catch (error) {
    if (error.code === 11000) { // Duplicate key error
      return res.status(409).json({ success: false, message: 'Email already exists' });
    }
    next(error);
  }
};

/**
 * Handles user login.
 */
exports.login = async (req, res, next) => {
  // Validate request
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: 'Validation failed', data: errors.array() });
  }

  try {
    const { email, password } = req.body;
    const { user, accessToken, refreshToken } = await authService.loginUser(email, password);
    res.status(200).json({ 
      success: true, 
      message: 'Login successful', 
      data: { user, accessToken, refreshToken } 
    });
  } catch (error) {
    if (error.message === 'Invalid credentials') {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    next(error);
  }
};

/**
 * Handles token refresh.
 */
exports.refreshToken = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: 'Validation failed', data: errors.array() });
  }

  try {
    const { refreshToken } = req.body;
    const { accessToken } = await authService.refreshAccessToken(refreshToken);
    res.status(200).json({
      success: true,
      message: 'Token refreshed successfully',
      data: { accessToken }
    });
  } catch (error) {
    if (error.message === 'Invalid or expired refresh token') {
      return res.status(401).json({ success: false, message: error.message });
    }
    next(error);
  }
};
