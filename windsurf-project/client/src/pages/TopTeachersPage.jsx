// client/src/pages/TopTeachersPage.jsx

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import useFetch from '../hooks/useFetch';
import usersService from '../services/users.service';
import SkeletonLoader from '../components/Loader';
import UserCard from '../components/UserCard';
import { Search, Star, Award, Zap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const TopTeachersPage = () => {
  const { data: teachers, loading, error } = useFetch(usersService.getTopTeachers);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('rating_desc');
  const { t } = useLanguage();

  // Normalize API response safely
  const teacherArray = useMemo(() => {
    if (Array.isArray(teachers)) return teachers;

    // supports backend returning: { data: [] } or { teachers: [] }
    if (Array.isArray(teachers?.data)) return teachers.data;
    if (Array.isArray(teachers?.teachers)) return teachers.teachers;

    return []; // fallback
  }, [teachers]);

  const filteredAndSortedTeachers = useMemo(() => {
    let filtered = teacherArray.filter(teacher =>
      (teacher.name || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating_desc':
          return (b.averageRating || 0) - (a.averageRating || 0);
        case 'courses_desc':
          return (b.courseCount || 0) - (a.courseCount || 0);
        default:
          return 0;
      }
    });

    return filtered;
  }, [teacherArray, searchTerm, sortBy]);

  if (error)
    return (
      <div className="container mx-auto px-4 py-20">
        <div className="text-center">
          <div className="inline-block p-6 bg-red-50 dark:bg-red-950 rounded-lg">
            <p className="text-red-600 dark:text-red-400 font-semibold">Error: {error?.message || String(error)}</p>
          </div>
        </div>
      </div>
    );

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <motion.section 
        className="relative py-20 px-4 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 rounded-2xl overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>
        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <Award className="h-8 w-8 text-primary" />
              <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">{t('topTeachersTitle')}</h1>
            </div>
            <p className="text-lg text-muted-foreground">{t('topTeachersSubtitle')}</p>
          </motion.div>
        </div>
      </motion.section>

      {/* Filters Section */}
      <motion.div
        className="max-w-6xl mx-auto px-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <div className="bg-card p-6 rounded-xl shadow-soft border border-primary/10">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Search Input */}
            <div>
              <label className="block text-sm font-medium mb-2 text-foreground">{t('searchTeachers')}</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input 
                  type="text" 
                  placeholder={t('findYourFavoriteTeacher')} 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)} 
                  className="w-full pl-10 pr-4 py-3 bg-background border border-primary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Sort Selector */}
            <div>
              <label className="block text-sm font-medium mb-2 text-foreground">{t('sortBy')}</label>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)} 
                className="w-full px-4 py-3 bg-background border border-primary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              >
                <option value="rating_desc">{t('highestRating')}</option>
                <option value="courses_desc">{t('mostCourses')}</option>
              </select>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Teachers Grid */}
      <div className="max-w-6xl mx-auto px-4">
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonLoader key={i} className="h-64" />
            ))}
          </div>
        ) : (
          <>
            {/* No results message */}
            {filteredAndSortedTeachers.length === 0 && (
              <motion.div
                className="text-center py-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-lg text-muted-foreground">{t('noTeachersFound')}</p>
              </motion.div>
            )}

            {/* Teachers list */}
            {filteredAndSortedTeachers.length > 0 && (
              <motion.div
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {filteredAndSortedTeachers.map((teacher, idx) => (
                  <motion.div
                    key={teacher._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05, duration: 0.5 }}
                  >
                    <UserCard user={teacher} type="teacher" />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default TopTeachersPage;
