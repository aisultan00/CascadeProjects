// client/src/pages/NotFoundPage.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Search, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/**
 * A 404 Not Found page with modern design.
 */
const NotFoundPage = () => {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <motion.div 
        className="text-center max-w-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Animated 404 */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="mb-8"
        >
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full blur-3xl opacity-20"></div>
            <h1 className="text-9xl md:text-[150px] font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent relative">
              404
            </h1>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">{t('notFoundTitle')}</h2>
          <p className="text-lg text-muted-foreground mb-2">{t('notFoundSubtitle1')}</p>
          <p className="text-muted-foreground">{t('notFoundSubtitle2')}</p>
        </motion.div>

        {/* Illustration */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mb-12 py-8"
        >
          <div className="flex justify-center gap-4 text-muted-foreground opacity-50">
            <Search className="h-16 w-16 animate-bounce" style={{animationDelay: '0s'}} />
            <div className="text-4xl">?</div>
            <Search className="h-16 w-16 animate-bounce" style={{animationDelay: '0.2s'}} />
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link 
            to="/" 
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground px-8 py-3 rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all font-semibold"
          >
            <Home className="h-5 w-5" />
            {t('goHome')}
          </Link>
          <Link 
            to="/courses" 
            className="inline-flex items-center justify-center gap-2 bg-muted text-foreground px-8 py-3 rounded-lg hover:bg-muted/80 transition-all font-semibold"
          >
            {t('browseCourses')}
            <ArrowRight className="h-5 w-5" />
          </Link>
        </motion.div>

        {/* Help Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-12 text-sm text-muted-foreground"
        >
          {t('needHelp')} <Link to="/" className="text-primary hover:underline font-semibold">{t('contactSupport')}</Link>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default NotFoundPage;
