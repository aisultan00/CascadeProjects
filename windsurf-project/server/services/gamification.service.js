// server/services/gamification.service.js

const User = require('../models/User');

const XP_PER_LEVEL = 1000;

/**
 * Awards XP to a student and handles level ups.
 * @param {string} userId - The ID of the student.
 * @param {number} amount - The amount of XP to award.
 */
exports.awardXp = async (userId, amount) => {
  const user = await User.findById(userId);
  if (!user || user.role !== 'student') {
    return;
  }

  user.studentInfo.xp += amount;

  // Check for level up
  while (user.studentInfo.xp >= XP_PER_LEVEL) {
    user.studentInfo.level++;
    user.studentInfo.xp -= XP_PER_LEVEL;
    // Award a badge for leveling up
    awardBadge(userId, `Level ${user.studentInfo.level} Reached`);
  }

  await user.save();
};

/**
 * Awards a badge to a student.
 * @param {string} userId - The ID of the student.
 * @param {string} badge - The name of the badge to award.
 */
exports.awardBadge = async (userId, badge) => {
    const user = await User.findById(userId);
    if (!user || user.role !== 'student') {
        return;
    }

    if (!user.studentInfo.badges.includes(badge)) {
        user.studentInfo.badges.push(badge);
        await user.save();
    }
};
