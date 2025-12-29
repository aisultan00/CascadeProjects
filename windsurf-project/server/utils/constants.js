// server/utils/constants.js

/**
 * Application constants to avoid magic numbers and hardcoded strings
 */

// User roles
exports.USER_ROLES = {
  ADMIN: 'admin',
  TEACHER: 'teacher',
  STUDENT: 'student',
  GUEST: 'guest',
};

// Course modes
exports.COURSE_MODES = {
  PUBLIC: 'public',
  PRIVATE: 'private',
  INVITE: 'invite',
};

// Course statuses
exports.COURSE_STATUS = {
  UPCOMING: 'upcoming',
  ACTIVE: 'active',
  COMPLETED: 'completed',
  HIDDEN: 'hidden',
};

// Magic link types
exports.MAGIC_LINK_TYPES = {
  ENROLLMENT: 'enrollment',
  INVITE: 'invite',
  RESET: 'reset',
};

// Magic link expiration (24 hours in milliseconds)
exports.MAGIC_LINK_EXPIRY = 24 * 60 * 60 * 1000;

// File upload limits
exports.FILE_UPLOAD = {
  MAX_SIZE: 50 * 1024 * 1024, // 50MB
  ALLOWED_MIMES: ['image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'video/mp4', 'application/zip'],
  ALLOWED_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.gif', '.pdf', '.mp4', '.zip'],
};

// Pagination
exports.PAGINATION = {
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
  MIN_LIMIT: 1,
};

// Rate limiting (in milliseconds)
exports.RATE_LIMIT = {
  WINDOW_MS: 15 * 60 * 1000, // 15 minutes
  AUTH_MAX_ATTEMPTS: 5,
  GENERAL_MAX_ATTEMPTS: 100,
};

// Password constraints
exports.PASSWORD = {
  MIN_LENGTH: 6,
  PATTERN: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{6,}$/,
};

// Timeout values (in milliseconds)
exports.TIMEOUTS = {
  DB_CONNECTION: 5000,
  DB_SOCKET: 45000,
};
