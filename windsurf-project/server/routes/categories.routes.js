// server/routes/categories.routes.js

const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const categoriesController = require('../controllers/categories.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

// @route   POST api/categories
// @desc    Create a new category
// @access  Private (Admin)
router.post('/', [protect, authorize('admin')], [
    body('name', 'Category name is required').not().isEmpty(),
], categoriesController.createCategory);

// @route   GET api/categories
// @desc    Get all categories
// @access  Public
router.get('/', categoriesController.getAllCategories);

module.exports = router;
