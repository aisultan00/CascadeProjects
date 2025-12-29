// server/utils/pagination.js

// server/utils/pagination.js

const { PAGINATION } = require('./constants');

/**
 * Extracts pagination parameters from query and validates them.
 * @param {object} query - The query object from the request.
 * @returns {object} An object with limit and skip values.
 */
exports.getPagination = (query) => {
  const limit = Math.min(Math.max(parseInt(query.limit) || PAGINATION.DEFAULT_LIMIT, PAGINATION.MIN_LIMIT), PAGINATION.MAX_LIMIT);
  const page = Math.max(parseInt(query.page) || 1, 1);
  const skip = (page - 1) * limit;

  return { limit, skip, page };
};
