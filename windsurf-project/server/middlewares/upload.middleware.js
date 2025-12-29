// server/middlewares/upload.middleware.js

const multer = require('multer');
const path = require('path');
const fs = require('fs-extra');
const { FILE_UPLOAD } = require('../utils/constants');

// Ensure uploads directory exists
fs.ensureDirSync('uploads');

// Set up storage for uploaded files
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    // Sanitize filename: remove special characters
    const sanitized = file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_');
    cb(null, `${Date.now()}-${sanitized}`);
  },
});

// File filter to allow only specific types
const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  
  if (FILE_UPLOAD.ALLOWED_MIMES.includes(file.mimetype) && FILE_UPLOAD.ALLOWED_EXTENSIONS.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error(`File type not allowed. Allowed types: ${FILE_UPLOAD.ALLOWED_EXTENSIONS.join(', ')}`));
  }
};

// Create the multer instance with size limit and file filter
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: FILE_UPLOAD.MAX_SIZE,
  },
});

module.exports = upload;
