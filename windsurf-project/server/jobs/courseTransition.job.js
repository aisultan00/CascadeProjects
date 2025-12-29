// server/jobs/courseTransition.job.js

const Course = require('../models/Course');

/**
 * A cron job that transitions the status of courses based on their dates.
 * - upcoming -> active
 * - active -> completed
 * - completed -> hidden
 */
const courseTransitionJob = async () => {
  console.log('Running course transition job...');
  const now = new Date();

  try {
    // Transition upcoming courses to active
    const upcomingCourses = await Course.find({
      status: 'upcoming',
      courseStart: { $lte: now },
    });
    for (const course of upcomingCourses) {
      course.status = 'active';
      await course.save();
      console.log(`Course '${course.title}' is now active.`);
    }

    // Transition active courses to completed
    const activeCourses = await Course.find({
      status: 'active',
      courseEnd: { $lte: now },
    });
    for (const course of activeCourses) {
      course.status = 'completed';
      await course.save();
      console.log(`Course '${course.title}' is now completed.`);
    }

    // Transition completed courses to hidden (optional, can be done after a delay)
    // For this example, we'll just log it.
    const completedCourses = await Course.find({
        status: 'completed',
        // Example: hide after 30 days
        // courseEnd: { $lte: new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000) }
    });
     for (const course of completedCourses) {
      // course.status = 'hidden';
      // await course.save();
      // console.log(`Course '${course.title}' is now hidden.`);
    }

    console.log('Course transition job finished.');
  } catch (error) {
    console.error('Error running course transition job:', error);
  }
};

module.exports = { courseTransitionJob };
