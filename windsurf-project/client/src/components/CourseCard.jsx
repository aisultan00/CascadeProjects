// client/src/components/CourseCard.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Star, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/**
 * A card component to display a summary of a course.
 * Features a hover animation and modern design.
 */
const CourseCard = ({ course }) => {
  const { t } = useLanguage();
  const rating = course.rating || 4.8;
  const duration = course.duration || '4 weeks';
  
  return (
    <motion.div
      whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
      className="bg-card rounded-xl overflow-hidden shadow-soft hover:shadow-lg transition-all duration-300 border border-primary/5 hover:border-primary/20 flex flex-col h-full"
    >
      <Link to={`/courses/${course._id}`} className="flex-1 flex flex-col">
        {/* Course Header with gradient background */}
        <div className="h-40 bg-gradient-to-br from-primary/20 to-secondary/20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary rounded-full mix-blend-multiply filter blur-2xl"></div>
          </div>
          <div className="absolute top-3 right-3 bg-primary/90 text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
            {course.category?.name || t('course')}
          </div>
        </div>

        {/* Course Content */}
        <div className="p-6 flex-1 flex flex-col">
          <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2 hover:text-primary transition-colors">{course.title}</h3>
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2 flex-1">{course.description}</p>
          
          {/* Course Meta */}
          <div className="space-y-3 mb-4 pt-4 border-t border-primary/10">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>{course.students?.length || 0} {t('students')}</span>
              </div>
              <div className="flex items-center gap-1 text-yellow-500">
                <Star className="h-4 w-4 fill-current" />
                <span className="font-semibold">{rating}</span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground text-sm">
              <Clock className="h-4 w-4" />
              <span>{duration}</span>
            </div>
          </div>

          {/* Teacher Info */}
          <div className="pt-4 border-t border-primary/10">
            <p className="text-sm text-muted-foreground">{t('by')} <span className="font-semibold text-foreground">{course.teacher?.name || t('unknown')}</span></p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default CourseCard;
