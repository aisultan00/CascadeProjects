// client/src/pages/CoursesPage.jsx

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import useFetch from '../hooks/useFetch';
import coursesService from '../services/courses.service';
import categoriesService from '../services/categories.service';
import CourseCard from '../components/CourseCard';
import SkeletonLoader from '../components/Loader';
import CourseFilters from '../components/CourseFilters';
import Pagination from '../components/Pagination';
import { Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/**
 * Page to display a list of all available courses.
 */
const CoursesPage = () => {
  const [filters, setFilters] = useState({ category: '', sort: '', search: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const { data: coursesData, loading, error, refetch } = useFetch(() => coursesService.getAll({ ...filters, page: currentPage, limit: 9 }));
  const { data: categoriesData } = useFetch(categoriesService.getAll);
  const { t } = useLanguage();

  useEffect(() => {
    refetch();
  }, [filters, currentPage, refetch]);

  const handleFilterChange = (category) => {
    setFilters(prev => ({ ...prev, category }));
    setCurrentPage(1);
  };

  const handleSortChange = (sort) => {
    setFilters(prev => ({ ...prev, sort }));
  };

  const handleSearch = (search) => {
    setFilters(prev => ({ ...prev, search }));
    setCurrentPage(1);
  };

  if (error) return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center">
        <div className="inline-block p-6 bg-red-50 dark:bg-red-950 rounded-lg">
          <p className="text-red-600 dark:text-red-400 font-semibold">{t('errorLoadingCourses')} {error}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header Section */}
      <motion.div
        className="mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">{t('coursesPageTitle')}</h1>
        <p className="text-lg text-muted-foreground max-w-2xl">{t('coursesPageSubtitle')}</p>
      </motion.div>

      {/* Filters Section */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <CourseFilters 
          categories={categoriesData?.categories}
          onFilterChange={handleFilterChange}
          onSortChange={handleSortChange}
          onSearch={handleSearch}
        />
      </motion.div>

      {/* Courses Grid */}
      <motion.div
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {loading
          ? Array.from({ length: 9 }).map((_, i) => <SkeletonLoader key={i} className="h-64" />)
          : coursesData?.courses && coursesData.courses.length > 0
            ? coursesData.courses.map((course, idx) => (
                <motion.div
                  key={course._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.5 }}
                >
                  <CourseCard course={course} />
                </motion.div>
              ))
            : (
              <div className="col-span-full text-center py-12">
                <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-lg text-muted-foreground">{t('noCoursesFound')}</p>
              </div>
            )
        }
      </motion.div>

      {/* Pagination */}
      {coursesData && coursesData.courses && coursesData.courses.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Pagination 
            currentPage={currentPage}
            totalPages={coursesData.totalPages}
            onPageChange={setCurrentPage}
          />
        </motion.div>
      )}
    </div>
  );
};

export default CoursesPage;
