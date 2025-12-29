// server/jobs/studentProgress.job.js

const Course = require('../models/Course');

/**
 * A cron job to monitor student progress and identify at-risk students.
 * This is a mock-up and will only log to the console.
 */
const studentProgressJob = async () => {
  console.log('Running student progress job...');
  const activeCourses = await Course.find({ status: 'active' }).populate('students.student');

  for (const course of activeCourses) {
    for (const student of course.students) {
      // Mock logic: check if student has completed a certain percentage of the course
      // based on the current date and course duration.
      const courseDuration = course.courseEnd.getTime() - course.courseStart.getTime();
      const timeElapsed = new Date().getTime() - course.courseStart.getTime();
      const expectedProgress = (timeElapsed / courseDuration) * 100;

      // This is a simplified progress calculation. A real implementation would
      // track completed lessons.
      const actualProgress = student.progress || 0;

      if (actualProgress < expectedProgress - 20) { // 20% buffer
        console.log(`Student ${student.student.name} is falling behind in course '${course.title}'.`);
        // Here you could trigger an email or other notification.
        // Or, implement logic to expel the student.
      }
    }
  }

  console.log('Student progress job finished.');
};

module.exports = { studentProgressJob };
