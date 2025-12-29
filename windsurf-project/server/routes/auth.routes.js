// server/routes/auth.routes.js

const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const rateLimit = require('express-rate-limit');
const { PASSWORD, RATE_LIMIT, USER_ROLES } = require('../utils/constants');
const authController = require('../controllers/auth.controller');

const authLimiter = rateLimit({
  windowMs: RATE_LIMIT.WINDOW_MS,
  max: RATE_LIMIT.AUTH_MAX_ATTEMPTS,
  message: 'Too many authentication attempts, please try again later',
});

// @route   POST api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', [authLimiter,
    body('name', 'Name is required').trim().notEmpty(),
    body('email', 'Please include a valid email').isEmail().normalizeEmail(),
    body('password', 'Password must be at least 6 characters with uppercase, lowercase, and a number')
      .isLength({ min: PASSWORD.MIN_LENGTH })
      .withMessage('Password must be at least 6 characters')
      .matches(PASSWORD.PATTERN)
      .withMessage('Password must contain uppercase, lowercase, and a number'),
    body('role', 'Role is required').isIn([USER_ROLES.STUDENT, USER_ROLES.TEACHER]),
], authController.register);

// @route   POST api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', [authLimiter,
    body('email', 'Please include a valid email').isEmail().normalizeEmail(),
    body('password', 'Password is required').exists(),
], authController.login);

// @route   POST api/auth/refresh
// @desc    Refresh access token using refresh token
// @access  Public
router.post('/refresh', [
    body('refreshToken', 'Refresh token is required').notEmpty(),
], authController.refreshToken);

module.exports = router;
