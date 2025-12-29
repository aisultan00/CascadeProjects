// client/src/pages/HomePage.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import useFetch from '../hooks/useFetch';
import coursesService from '../services/courses.service';
import CourseCard from '../components/CourseCard';
import SkeletonLoader from '../components/Loader';
import TopCategories from '../components/TopCategories';
import { Star, BookOpen, Users, Zap, Target, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/**
 * The home page of the application.
 * Displays a hero section and a list of featured courses.
 */
const HomePage = () => {
  const { data: coursesData, loading } = useFetch(() => coursesService.getAll({ limit: 3 }));
  const { t } = useLanguage();

  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <motion.section 
        className="relative text-center py-24 px-4 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 rounded-2xl overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>
        <div className="relative z-10">
          <motion.h1 
            className="text-5xl md:text-7xl font-bold tracking-tight mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            {t('homeLearnWithoutLimits')}
          </motion.h1>
          <motion.p 
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            {t('homeHeroSubtitle')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <Link to="/courses" className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground hover:shadow-lg hover:shadow-primary/50 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105">
              <Zap className="h-5 w-5" />
              {t('homeExploreCourses')}
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Featured Courses Section */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-8">{t('homeFeaturedCourses')}</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading 
            ? Array.from({ length: 3 }).map((_, i) => <SkeletonLoader key={i} className="h-64" />)
            : coursesData?.courses.map(course => (
                <motion.div key={course._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * course._id }}>
                    <CourseCard course={course} />
                </motion.div>
              ))
          }
        </div>
      </section>

      <TopCategories />

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl">
        <div className="container mx-auto px-4 text-center">
            <motion.h2 
              className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              {t('homeWhyChooseUs')}
            </motion.h2>
            <p className="text-muted-foreground text-lg mb-12 max-w-2xl mx-auto">{t('homeWhyChooseUsSubtitle')}</p>
            <div className="grid md:grid-cols-3 gap-8">
                <motion.div 
                  className="p-8 flex flex-col items-center bg-card rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 border border-primary/10 hover:border-primary/30"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                    <div className="p-3 bg-primary/10 rounded-lg mb-4">
                      <Users className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{t('homeExpertTeachers')}</h3>
                    <p className="text-muted-foreground">{t('homeExpertTeachersDesc')}</p>
                </motion.div>
                <motion.div 
                  className="p-8 flex flex-col items-center bg-card rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 border border-primary/10 hover:border-primary/30"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                    <div className="p-3 bg-primary/10 rounded-lg mb-4">
                      <BookOpen className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{t('homeFlexibleLearning')}</h3>
                    <p className="text-muted-foreground">{t('homeFlexibleLearningDesc')}</p>
                </motion.div>
                <motion.div 
                  className="p-8 flex flex-col items-center bg-card rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 border border-primary/10 hover:border-primary/30"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                    <div className="p-3 bg-primary/10 rounded-lg mb-4">
                      <Award className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{t('homeCareerGrowth')}</h3>
                    <p className="text-muted-foreground">{t('homeCareerGrowthDesc')}</p>
                </motion.div>
            </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.h2 
            className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            {t('homeTestimonialsTitle')}
          </motion.h2>
          <p className="text-muted-foreground text-lg text-center mb-12 max-w-2xl mx-auto">{t('homeTestimonialsSubtitle')}</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div 
              className="bg-card p-8 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 border border-primary/10 hover:border-primary/30"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="flex gap-1 mb-4">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-5 w-5 text-yellow-500" fill="currentColor" />)}</div>
              <p className="text-muted-foreground mb-4 italic">"{t('homeTestimonial1')}"</p>
              <div className="font-bold text-foreground">Jane Doe</div>
              <div className="text-sm text-muted-foreground">{t('homeTestimonial1AuthorRole')}</div>
            </motion.div>
            <motion.div 
              className="bg-card p-8 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 border border-primary/10 hover:border-primary/30"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="flex gap-1 mb-4">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-5 w-5 text-yellow-500" fill="currentColor" />)}</div>
              <p className="text-muted-foreground mb-4 italic">"{t('homeTestimonial2')}"</p>
              <div className="font-bold text-foreground">John Smith</div>
              <div className="text-sm text-muted-foreground">{t('homeTestimonial2AuthorRole')}</div>
            </motion.div>
            <motion.div 
              className="bg-card p-8 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 border border-primary/10 hover:border-primary/30"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="flex gap-1 mb-4">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-5 w-5 text-yellow-500" fill="currentColor" />)}</div>
              <p className="text-muted-foreground mb-4 italic">"{t('homeTestimonial3')}"</p>
              <div className="font-bold text-foreground">Alex Johnson</div>
              <div className="text-sm text-muted-foreground">{t('homeTestimonial3AuthorRole')}</div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
