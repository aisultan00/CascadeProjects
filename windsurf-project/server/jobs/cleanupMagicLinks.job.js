// server/jobs/cleanupMagicLinks.job.js

const MagicLink = require('../models/MagicLink');

/**
 * A cron job that deletes expired and used magic links from the database.
 */
const cleanupMagicLinksJob = async () => {
  console.log('Running cleanup for expired magic links...');
  try {
    const result = await MagicLink.deleteMany({
      $or: [
        { expiresAt: { $lt: new Date() } },
        { used: true },
      ],
    });
    console.log(`Cleanup finished. Deleted ${result.deletedCount} expired or used magic links.`);
  } catch (error) {
    console.error('Error cleaning up magic links:', error);
  }
};

module.exports = { cleanupMagicLinksJob };
