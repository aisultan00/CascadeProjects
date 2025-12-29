// server/middlewares/auth.middleware.js

const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Course = require('../models/Course');
const env = require('../config/env');

/**
 * Protects routes by verifying the JWT token.
 * Attaches the authenticated user to the request object.
 */
exports.protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET);

      // Get user from the token
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        return res.status(401).json({ success: false, message: 'Not authorized, user not found' });
      }

      next();
    } catch (error) {
      console.error('Token verification error:', error);
      return res.status(401).json({ success: false, message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no token' });
  }
};

/**
 * Authorizes routes based on user roles.
 * @param  {...string} roles - The roles that are allowed to access the route.
 */
exports.authorize = (...roles) => {
  return async (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Not authorized, no user found' });
    }
    if (!roles.includes(req.user.role)) {
      // If the user is not a teacher or admin, check if they are an assistant for the course
      if (req.params.courseId) {
        const course = await Course.findById(req.params.courseId);
        if (course) {
          const assistant = course.assistants.find(a => a.user.toString() === req.user._id.toString());
          if (assistant && roles.includes(assistant.role)) {
            return next();
          }
        }
      }
      return res.status(403).json({
        success: false,
        message: `User role '${req.user.role}' is not authorized to access this route`,
      });
    }
    next();
  };
};

