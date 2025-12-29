// server/controllers/categories.controller.js

const categoryService = require('../services/categories.service');
const { validationResult } = require('express-validator');

/**
 * Creates a new category.
 */
exports.createCategory = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: 'Validation failed', data: errors.array() });
  }

  try {
    const { name } = req.body;
    const category = await categoryService.createCategory(name);
    res.status(201).json({ success: true, message: 'Category created successfully', data: category });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: 'Category already exists.' });
    }
    next(error);
  }
};

/**
 * Gets all categories.
 */
exports.getAllCategories = async (req, res, next) => {
  try {
    const categories = await categoryService.getAllCategories();
    res.status(200).json({ success: true, message: 'Categories fetched successfully', data: categories });
  } catch (error) {
    next(error);
  }
};
