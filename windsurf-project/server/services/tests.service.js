// server/services/tests.service.js

const Test = require('../models/Test');
const TestSubmission = require('../models/TestSubmission');
const Lesson = require('../models/Lesson');
const gamificationService = require('./gamification.service');

/**
 * Creates a new test for a lesson.
 * @param {object} testData - The data for the new test.
 * @param {string} teacherId - The ID of the teacher creating the test.
 * @returns {Promise<object>} The newly created test.
 */
exports.createTest = async (testData, teacherId) => {
  const lesson = await Lesson.findById(testData.lesson).populate({ path: 'module', populate: { path: 'course' } });
  if (!lesson) {
    throw new Error('Lesson not found');
  }
  if (lesson.module.course.teacher.toString() !== teacherId.toString()) {
    throw new Error('User is not authorized to add a test to this lesson');
  }

  const existingTest = await Test.findOne({ lesson: testData.lesson });
  if (existingTest) {
    throw new Error('A test for this lesson already exists');
  }

  const test = new Test(testData);
  await test.save();
  return test;
};

/**
 * Submits a student's answers for a test and calculates the score.
 * @param {string} testId - The ID of the test being submitted.
 * @param {Array<number>} answers - An array of the student's answers.
 * @param {string} studentId - The ID of the student submitting the test.
 * @returns {Promise<object>} The test submission details.
 */
exports.submitTest = async (testId, answers, studentId) => {
    const test = await Test.findById(testId);
    if (!test) {
        throw new Error('Test not found');
    }

    const existingSubmission = await TestSubmission.findOne({ test: testId, student: studentId });
    if (existingSubmission) {
        throw new Error('You have already submitted this test');
    }

    let score = 0;
    test.questions.forEach((question, index) => {
        if (question.correctAnswer === answers[index]) {
            score++;
        }
    });

    const percentageScore = (score / test.questions.length) * 100;

    const submission = new TestSubmission({
        test: testId,
        student: studentId,
        answers,
        score: percentageScore,
    });

    await submission.save();

    // Award XP and badges
    await gamificationService.awardXp(studentId, 100);
    if (percentageScore === 100) {
        await gamificationService.awardBadge(studentId, 'Perfect Score');
    }
    return submission;
};

/**
 * Gets a single test by its ID.
 * @param {string} testId - The ID of the test.
 * @returns {Promise<object>} The test details.
 */
exports.getTestById = async (testId) => {
    const test = await Test.findById(testId).populate({ 
        path: 'lesson', 
        populate: { 
            path: 'module',
            populate: { path: 'course' }
        }
    });
    if (!test) {
        throw new Error('Test not found');
    }

    // Don't reveal correct answers to anyone viewing publicly
    test.questions.forEach(q => q.correctAnswer = undefined);

    return test;
};
