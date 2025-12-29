// server/services/import.service.js

const yauzl = require('yauzl');
const fs = require('fs-extra');
const path = require('path');
const Course = require('../models/Course');

/**
 * Imports a course from a .zip file.
 * @param {object} file - The uploaded .zip file.
 * @param {string} teacherId - The ID of the teacher importing the course.
 * @returns {Promise<object>} The newly created course.
 */
exports.importCourse = async (file, teacherId) => {
  const extractPath = path.join('uploads', 'imports', Date.now().toString());
  await fs.ensureDir(extractPath);

  return new Promise((resolve, reject) => {
    yauzl.open(file.path, { lazyEntries: true }, (err, zipfile) => {
      if (err) reject(err);
      zipfile.readEntry();
      zipfile.on('entry', (entry) => {
        const entryPath = path.join(extractPath, entry.fileName);
        if (/\/$/.test(entry.fileName)) {
          // Directory file names end with '/'
          fs.ensureDir(entryPath, (err) => {
            if (err) reject(err);
            zipfile.readEntry();
          });
        } else {
          // File entry
          zipfile.openReadStream(entry, (err, readStream) => {
            if (err) reject(err);
            const writeStream = fs.createWriteStream(entryPath);
            readStream.pipe(writeStream);
            writeStream.on('close', () => zipfile.readEntry());
          });
        }
      });
      zipfile.on('end', async () => {
        try {
          const courseData = await fs.readJson(path.join(extractPath, 'course.json'));
          courseData.teacher = teacherId;
          const course = new Course(courseData);
          await course.save();
          resolve(course);
        } catch (error) {
          reject(error);
        }
      });
    });
  });
};
