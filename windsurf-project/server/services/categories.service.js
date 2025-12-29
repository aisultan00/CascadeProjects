// server/services/categories.service.js

const Category = require('../models/Category');

/**
 * Creates a new category.
 * @param {string} name - The name of the category.
 * @returns {Promise<object>} The new category.
 */
exports.createCategory = async (name) => {
  const category = new Category({ name });
  await category.save();
  return category;
};

/**
 * Gets all categories.
 * @returns {Promise<Array>} A list of all categories.
 */
exports.getAllCategories = async () => {
  return Category.find().sort({ name: 1 });
};
