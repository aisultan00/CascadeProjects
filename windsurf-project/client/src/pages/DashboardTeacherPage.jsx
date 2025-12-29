// client/src/pages/DashboardTeacherPage.jsx

import React from 'react';
import useAuth from '../hooks/useAuth';
import useFetch from '../hooks/useFetch';
import statisticsService from '../services/statistics.service';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Book, Star, DollarSign } from 'lucide-react';
import StatsCard from '../components/StatsCard';
import CoursePerformanceChart from '../components/CoursePerformanceChart';
import RecentSubmissions from '../components/RecentSubmissions';
import SkeletonLoader from '../components/Loader';
import { useLanguage } from '../context/LanguageContext';

/**
 * The dashboard page for teachers.
 * Displays created courses, statistics, and submissions.
 */
const DashboardTeacherPage = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const { data: teacherStats, loading, error } = useFetch(statisticsService.getTeacherStats);

  return (
    <div className="space-y-8">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold">{t('teacherDashboard')}</h1>
        <p className="text-muted-foreground mt-2">{t('welcomeTeacher', { name: user?.name })}</p>
      </motion.div>

      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {Array.from({ length: 4 }).map((_, i) => <SkeletonLoader key={i} className="h-24" />)}
        </div>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : teacherStats && (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <StatsCard title={t('totalStudents')} value={teacherStats.totalStudents} icon={<Users className="h-6 w-6 text-white" />} color="bg-blue-500" />
          <StatsCard title={t('totalCourses')} value={teacherStats.totalCourses} icon={<Book className="h-6 w-6 text-white" />} color="bg-purple-500" />
          <StatsCard title={t('averageRating')} value={teacherStats.averageRating.toFixed(1)} icon={<Star className="h-6 w-6 text-white" />} color="bg-yellow-500" />

        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <CoursePerformanceChart data={teacherStats?.coursePerformance} />
        </div>
        <div>
          <RecentSubmissions submissions={teacherStats?.recentSubmissions} />
        </div>
      </div>

      <div className="bg-card p-6 rounded-lg shadow-soft">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">{t('myCourses')}</h2>
          <Link to="/dashboard/courses/create" className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors text-sm font-medium">
            {t('createNewCourse')}
          </Link>
        </div>
        <div className="space-y-4">
          {teacherStats?.courses.map(course => (
            <div key={course._id} className="bg-background p-4 rounded-md shadow-sm flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg">{course.title}</h3>
                <p className="text-sm text-muted-foreground">{course.students.length} students</p>
              </div>
              <Link to={`/dashboard/courses/${course._id}/edit`} className="bg-secondary text-secondary-foreground text-sm px-3 py-1 rounded-md hover:bg-muted">
                {t('manage')}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardTeacherPage;
