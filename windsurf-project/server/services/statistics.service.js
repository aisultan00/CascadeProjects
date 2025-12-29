// server/services/statistics.service.js

const Course = require('../models/Course');
const User = require('../models/User');
const Review = require('../models/Review');
const TestSubmission = require('../models/TestSubmission');
const VideoProgress = require('../models/VideoProgress');

/**
 * Gets comprehensive statistics for a teacher
 */
exports.getTeacherStats = async (teacherId) => {
  try {
    // Get all courses taught by the teacher
    const courses = await Course.find({ teacher: teacherId })
      .populate('students.student', 'name email')
      .populate('category', 'name')
      .lean();

    // Calculate total students enrolled
    const totalStudents = courses.reduce((acc, course) => {
      return acc + course.students.length;
    }, 0);

    // Get all reviews for the teacher's courses
    const reviews = await Review.find({
      course: { $in: courses.map(c => c._id) },
    }).lean();

    // Calculate average rating
    const averageRating = reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : 0;

    // Calculate course performance metrics
    const coursePerformance = await Promise.all(
      courses.map(async (course) => {
        const courseReviews = reviews.filter(r => r.course.toString() === course._id.toString());
        const avgCourseRating = courseReviews.length > 0
          ? courseReviews.reduce((sum, r) => sum + r.rating, 0) / courseReviews.length
          : 0;

        return {
          _id: course._id,
          title: course.title,
          students: course.students.length,
          rating: parseFloat(avgCourseRating.toFixed(1)),
          reviews: courseReviews.length,
        };
      })
    );

    // Get recent submissions from this teacher's courses
    const courseIds = courses.map(c => c._id);
    const recentSubmissions = await TestSubmission.find({})
      .populate({
        path: 'test',
        select: 'lesson',
        populate: {
          path: 'lesson',
          select: 'title course',
          populate: {
            path: 'course',
            select: 'title',
          },
        },
      })
      .populate('student', 'name')
      .sort({ submittedAt: -1 })
      .limit(10)
      .lean()
      .then(submissions => 
        submissions.filter(sub => courseIds.some(cId => cId.toString() === sub.test?.lesson?.course?.toString())).slice(0, 5)
      );

    // Mock revenue (this would come from a payment system in production)
    const totalRevenue = courses.length > 0 ? totalStudents * 100 : 0;

    return {
      totalStudents,
      totalCourses: courses.length,
      averageRating: parseFloat(averageRating),
      totalRevenue,
      coursePerformance,
      recentSubmissions: recentSubmissions || [],
      courses: courses.map(c => ({
        _id: c._id,
        title: c.title,
        students: c.students.length,
        category: c.category?.name,
        mode: c.mode,
        status: c.status,
      })),
    };
  } catch (error) {
    throw new Error(`Failed to get teacher statistics: ${error.message}`);
  }
};

/**
 * Gets statistics for a student
 */
exports.getStudentStats = async (studentId) => {
  try {
    // Get all enrolled courses with full details
    const enrolledCourses = await Course.find({
      'students.student': studentId,
    })
      .populate('teacher', 'name')
      .populate('category', 'name')
      .populate({
        path: 'modules',
        populate: {
          path: 'lessons',
          populate: {
            path: 'tests'
          }
        }
      })
      .lean();

    // Calculate progress for each course
    const courseProgress = await Promise.all(
      enrolledCourses.map(async (course) => {
        const videoProgress = await VideoProgress.find({
          student: studentId,
          course: course._id,
        }).lean();

        const completedLessons = videoProgress.filter(p => p.isCompleted).length;
        const totalLessons = videoProgress.length || 1; // Avoid division by zero

        return {
          _id: course._id,
          title: course.title,
          teacher: course.teacher?.name,
          category: course.category?.name,
          completionPercentage: Math.round((completedLessons / totalLessons) * 100),
          completedLessons,
          totalLessons,
        };
      })
    );

    // Get test results
    const testResults = await TestSubmission.find({ student: studentId })
      .populate('test', 'lesson duration')
      .sort({ submittedAt: -1 })
      .lean();

    // Calculate average test score
    const averageTestScore = testResults.length > 0
      ? (testResults.reduce((sum, r) => sum + r.score, 0) / testResults.length).toFixed(1)
      : 0;

    // Calculate learning streak (consecutive days of activity)
    const videoProgressRecords = await VideoProgress.find({ student: studentId })
      .select('lastWatchedAt')
      .sort({ lastWatchedAt: -1 })
      .lean();

    let learningStreak = 0;
    if (videoProgressRecords.length > 0) {
      let currentDate = new Date();
      currentDate.setHours(0, 0, 0, 0);

      for (const record of videoProgressRecords) {
        const recordDate = new Date(record.lastWatchedAt);
        recordDate.setHours(0, 0, 0, 0);

        const daysDiff = Math.floor((currentDate - recordDate) / (1000 * 60 * 60 * 24));

        if (daysDiff === 0) {
          learningStreak++;
          currentDate = new Date(recordDate);
          currentDate.setDate(currentDate.getDate() - 1);
        } else if (daysDiff === 1) {
          learningStreak++;
          currentDate = new Date(recordDate);
          currentDate.setDate(currentDate.getDate() - 1);
        } else {
          break;
        }
      }
    }

    return {
      enrolledCourses: enrolledCourses.length,
      averageTestScore: parseFloat(averageTestScore),
      completedTests: testResults.length,
      learningStreak,
      courseProgress,
      recentTests: testResults.slice(0, 5).map(t => ({
        score: t.score,
        date: t.submittedAt,
        duration: t.test?.duration,
      })),
    };
  } catch (error) {
    throw new Error(`Failed to get student statistics: ${error.message}`);
  }
};

/**
 * Gets platform-wide statistics (for admins)
 */
exports.getPlatformStats = async () => {
  try {
    const totalUsers = await User.countDocuments();
    const totalTeachers = await User.countDocuments({ role: 'teacher' });
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalCourses = await Course.countDocuments();

    const activeCourses = await Course.countDocuments({
      status: { $in: ['active', 'upcoming'] },
    });

    const totalEnrollments = await Course.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: { $size: '$students' } },
        },
      },
    ]);

    const avgCourseSize = totalCourses > 0
      ? Math.round(totalEnrollments[0]?.total / totalCourses || 0)
      : 0;

    const topRatedCourses = await Review.aggregate([
      {
        $group: {
          _id: '$course',
          avgRating: { $avg: '$rating' },
          reviewCount: { $sum: 1 },
        },
      },
      { $sort: { avgRating: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: 'courses',
          localField: '_id',
          foreignField: '_id',
          as: 'courseInfo',
        },
      },
    ]);

    return {
      totalUsers,
      totalTeachers,
      totalStudents,
      totalCourses,
      activeCourses,
      totalEnrollments: totalEnrollments[0]?.total || 0,
      averageCourseSize: avgCourseSize,
      topRatedCourses: topRatedCourses.map(c => ({
        courseId: c._id,
        courseName: c.courseInfo[0]?.title,
        rating: parseFloat(c.avgRating.toFixed(1)),
        reviews: c.reviewCount,
      })),
    };
  } catch (error) {
    throw new Error(`Failed to get platform statistics: ${error.message}`);
  }
};

/**
 * Gets course-specific statistics
 */
exports.getCourseStats = async (courseId) => {
  try {
    const course = await Course.findById(courseId)
      .populate('teacher', 'name email')
      .populate('students.student', 'name email')
      .lean();

    if (!course) {
      throw new Error('Course not found');
    }

    // Get reviews
    const reviews = await Review.find({ course: courseId }).lean();
    const avgRating = reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : 0;

    // Get student progress
    const studentProgress = await Promise.all(
      course.students.map(async (enrollment) => {
        const videoProgress = await VideoProgress.find({
          student: enrollment.student._id,
          course: courseId,
        }).lean();

        const completedLessons = videoProgress.filter(p => p.isCompleted).length;
        const totalLessons = videoProgress.length || 1;

        return {
          studentId: enrollment.student._id,
          studentName: enrollment.student.name,
          completionPercentage: Math.round((completedLessons / totalLessons) * 100),
          enrolledAt: enrollment.registeredAt,
        };
      })
    );

    // Calculate course metrics
    const avgCompletionPercentage = studentProgress.length > 0
      ? Math.round(
        studentProgress.reduce((sum, p) => sum + p.completionPercentage, 0) /
        studentProgress.length
      )
      : 0;

    return {
      courseId: course._id,
      courseTitle: course.title,
      teacher: course.teacher,
      totalEnrollments: course.students.length,
      rating: parseFloat(avgRating),
      reviewCount: reviews.length,
      averageCompletionPercentage: avgCompletionPercentage,
      studentProgress,
      status: course.status,
      startDate: course.courseStart,
      endDate: course.courseEnd,
    };
  } catch (error) {
    throw new Error(`Failed to get course statistics: ${error.message}`);
  }
};
