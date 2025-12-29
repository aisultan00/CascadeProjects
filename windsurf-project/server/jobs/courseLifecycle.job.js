// server/jobs/courseLifecycle.job.js

const Course = require('../models/Course');

/**
 * A cron job to manage the lifecycle of courses, transitioning them between
 * pending, registration_open, active, and archived statuses.
 */
const courseLifecycleJob = async () => {
  console.log('Running course lifecycle job...');
  const now = new Date();

  // Transition pending -> registration_open
  await Course.updateMany(
    { status: 'pending', registrationStart: { $lte: now } },
    { $set: { status: 'registration_open' } }
  );

  // Transition registration_open -> active
  await Course.updateMany(
    { status: 'registration_open', courseStart: { $lte: now } },
    { $set: { status: 'active' } }
  );

  // Transition active -> archived
  await Course.updateMany(
    { status: 'active', courseEnd: { $lte: now } },
    { $set: { status: 'archived' } }
  );

  console.log('Course lifecycle job finished.');
};

module.exports = { courseLifecycleJob };
