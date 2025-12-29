// client/src/pages/DashboardStudentPage.jsx

import React from 'react';
import useAuth from '../hooks/useAuth';
import useFetch from '../hooks/useFetch';
import statisticsService from '../services/statistics.service';
import activitiesService from '../services/activities.service';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import ProgressBar from '../components/ProgressBar';
import RecentActivity from '../components/RecentActivity';
import Schedule from '../components/Schedule';
import SkeletonLoader from '../components/Loader';
import { useLanguage } from '../context/LanguageContext';

/**
 * The dashboard page for students.
 * Displays enrolled courses, progress, and grades.
 */
const DashboardStudentPage = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const { data: studentStats, loading, error } = useFetch(statisticsService.getStudentStats);
  const { data: activitiesData } = useFetch(() => activitiesService.getStudentActivities(10));

  // Extract data from studentStats
  const enrolledCourses = studentStats?.courseProgress || [];
  const averageTestScore = studentStats?.averageTestScore || 0;
  const learningStreak = studentStats?.learningStreak || 0;
  const recentSubmissions = studentStats?.recentSubmissions || [];

  // Extract all tests from courses (tests are in lessons within modules)
  const allTests = enrolledCourses.flatMap(course => {
    const testsInCourse = [];
    if (course.modules) {
      course.modules.forEach(module => {
        if (module.lessons) {
          module.lessons.forEach(lesson => {
            if (lesson.tests && Array.isArray(lesson.tests)) {
              testsInCourse.push(...lesson.tests.map(test => ({ 
                ...test, 
                courseName: course.title, 
                courseId: course._id,
                lessonName: lesson.title,
                lessonId: lesson._id
              })));
            }
          });
        }
      });
    }
    return testsInCourse;
  });

  // Get recent activities from server, fallback to empty array
  const recentActivities = Array.isArray(activitiesData) ? activitiesData : [];

  const upcomingDeadlines = [
    { id: 1, course: 'React Basics', dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) },
    { id: 2, course: 'JavaScript', dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000) },
  ];

  return (
    <div className="space-y-8">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-card p-6 rounded-lg shadow-soft"
      >
        <h1 className="text-3xl font-bold">{t('welcomeBack')} {user?.name}!</h1>
        <p className="text-muted-foreground mt-2">{t('continueLearningJourney')}</p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content: Enrolled Courses */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-card p-6 rounded-lg shadow-soft">
            <h2 className="text-2xl font-bold mb-4">{t('myCourses')}</h2>
            {loading ? (
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => <SkeletonLoader key={i} className="h-20" />)}
              </div>
            ) : error ? (
              <p className="text-red-500">{error}</p>
            ) : enrolledCourses && enrolledCourses.length > 0 ? (
              <div className="space-y-4">
                {enrolledCourses.map((course, index) => (
                  <motion.div 
                    key={course._id} 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-background p-4 rounded-md shadow-sm flex items-center space-x-4"
                  >
                    <div className="flex-grow">
                      <Link to={`/courses/${course._id}`} className="font-bold hover:underline">{course.title}</Link>
                      <ProgressBar progress={course.completionPercentage || 0} />
                    </div>
                    <Link to={`/courses/${course._id}`} className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors text-sm font-medium">
                      {t('continue')}
                    </Link>
                  </motion.div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">{t('notEnrolled')} <Link to="/courses" className="text-primary hover:underline">{t('exploreCoursesLink')}</Link>.</p>
            )}
          </div>

          {/* Tests Section */}
          <div className="bg-card p-6 rounded-lg shadow-soft">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold">{t('availableTests')}</h2>
            </div>
            {loading ? (
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => <SkeletonLoader key={i} className="h-16" />)}
              </div>
            ) : allTests.length > 0 ? (
              <div className="space-y-3">
                {allTests.map((test, index) => {
                  const submission = testSubmissions[test._id];
                  return (
                    <motion.div
                      key={test._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-background p-4 rounded-md flex items-center justify-between hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex-grow">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold">{test.title}</p>
                          {submission && (
                            <div className="flex items-center gap-1">
                              {submission.passed ? (
                                <CheckCircle className="h-4 w-4 text-green-500" />
                              ) : (
                                <AlertCircle className="h-4 w-4 text-red-500" />
                              )}
                              <span className={`text-xs font-bold ${
                                submission.passed ? 'text-green-600' : 'text-red-600'
                              }`}>
                                {submission.score}%
                              </span>
                            </div>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{test.courseName}</p>
                        {submission && (
                          <p className="text-xs text-muted-foreground mt-1">{t('completed')} {submission.date}</p>
                        )}
                      </div>
                      {!submission && (
                        <Link
                          to={`/tests/${test._id}`}
                          className="ml-4 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition-colors text-sm font-medium whitespace-nowrap"
                        >
                          {t('takeTest')}
                        </Link>
                      )}
                      {submission && (
                        <Link
                          to={`/tests/${test._id}`}
                          className="ml-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium whitespace-nowrap"
                        >
                          {t('retake')}
                        </Link>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <p className="text-muted-foreground">{t('noTestsAvailable')}</p>
            )}
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-card p-4 rounded-lg shadow-soft">
              <p className="text-muted-foreground text-sm">{t('averageTestScore')}</p>
              <p className="text-3xl font-bold text-primary">{Math.round(averageTestScore)}%</p>
            </div>
            <div className="bg-card p-4 rounded-lg shadow-soft">
              <p className="text-muted-foreground text-sm">{t('learningStreak')}</p>
              <p className="text-3xl font-bold text-orange-500">{learningStreak} {t('days')}</p>
            </div>
          </div>
        </div>

        {/* Sidebar: Activity, Schedule, and Quick Tests */}
        <div className="space-y-8">
          {/* Quick Tests Access */}
          {allTests.length > 0 && (
            <div className="bg-card p-4 rounded-lg shadow-soft">
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-500" />
                {t('quickTests')}
              </h3>
              <div className="space-y-2">
                {allTests.slice(0, 5).map(test => (
                  <Link
                    key={test._id}
                    to={`/tests/${test._id}`}
                    className="block text-sm p-2 bg-background hover:bg-muted rounded transition-colors"
                  >
                    <p className="font-medium text-foreground hover:text-primary">{test.title}</p>
                    <p className="text-xs text-muted-foreground">{test.courseName}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <RecentActivity activities={recentActivities} />

          <Schedule deadlines={upcomingDeadlines} />
        </div>
      </div>
    </div>
  );
};

export default DashboardStudentPage;
