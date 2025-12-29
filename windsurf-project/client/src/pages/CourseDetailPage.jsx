// client/src/pages/CourseDetailPage.jsx

import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Clock, Star, Play, BookOpen, Award } from 'lucide-react';
import useCourse from '../hooks/useCourse';
import { FullPageLoader } from '../components/Loader';
import EnrollmentModal from '../components/EnrollmentModal';
import StarRating from '../components/StarRating';
import enrollmentService from '../services/enrollment.service';
import toast from 'react-hot-toast';
import LessonItem from '../components/LessonItem';
import ReviewItem from '../components/ReviewItem';
import Chat from '../components/Chat';
import useFetch from '../hooks/useFetch';
import reviewsService from '../services/reviews.service';
import { useLanguage } from '../context/LanguageContext';

/**
 * Page to display the details of a single course.
 */
const CourseDetailPage = () => {
  const { id } = useParams();
  const { course, loading, error } = useCourse();
  const { data: reviewsData, refetch: refetchReviews } = useFetch(() => reviewsService.getByCourse(id), [id]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(0);
  const { t } = useLanguage();

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      await reviewsService.create(course._id, { rating: reviewRating, text: reviewText });
      toast.success(t('reviewSubmittedSuccess'));
      setShowReviewForm(false);
      setReviewText('');
      setReviewRating(0);
      refetchReviews();
    } catch (error) {
      toast.error(error.response?.data?.message || t('reviewSubmitFailed'));
    }
  };


  if (loading) return <FullPageLoader />;
  if (error) return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center">
        <div className="inline-block p-6 bg-red-50 dark:bg-red-950 rounded-lg">
          <p className="text-red-600 dark:text-red-400 font-semibold">{t('errorPrefix')} {error}</p>
        </div>
      </div>
    </div>
  );
  if (!course) return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center text-muted-foreground">{t('courseNotFound')}</div>
    </div>
  );

  const rating = course.rating || 4.8;
  const studentCount = course.students?.length || 0;
  const totalLessons = course.modules?.reduce((sum, m) => sum + (m.lessons?.length || 0), 0) || 0;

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
        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <p className="text-primary font-semibold mb-2">{course.category?.name || t('course')}</p>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 text-foreground">{course.title}</h1>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl">{course.description}</p>
            
            {/* Course Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-card/50 backdrop-blur p-4 rounded-lg border border-primary/10">
                <div className="flex items-center gap-2 mb-1">
                  <Users className="h-4 w-4 text-primary" />
                  <span className="text-sm text-muted-foreground">{t('studentsLabel')}</span>
                </div>
                <p className="text-2xl font-bold">{studentCount}</p>
              </div>
              <div className="bg-card/50 backdrop-blur p-4 rounded-lg border border-primary/10">
                <div className="flex items-center gap-2 mb-1">
                  <BookOpen className="h-4 w-4 text-primary" />
                  <span className="text-sm text-muted-foreground">{t('lessons')}</span>
                </div>
                <p className="text-2xl font-bold">{totalLessons}</p>
              </div>
              <div className="bg-card/50 backdrop-blur p-4 rounded-lg border border-primary/10">
                <div className="flex items-center gap-2 mb-1">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span className="text-sm text-muted-foreground">{t('rating')}</span>
                </div>
                <p className="text-2xl font-bold">{rating}</p>
              </div>
              <div className="bg-card/50 backdrop-blur p-4 rounded-lg border border-primary/10">
                <div className="flex items-center gap-2 mb-1">
                  <Award className="h-4 w-4 text-primary" />
                  <span className="text-sm text-muted-foreground">{t('certificate')}</span>
                </div>
                <p className="text-2xl font-bold">{t('yes')}</p>
              </div>
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <Link 
                to={`/courses/${course._id}/learn`} 
                className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground hover:shadow-lg hover:shadow-primary/50 px-8 py-4 rounded-lg text-lg font-semibold transition-all"
              >
                <Play className="h-5 w-5" />
                {t('startLearning')}
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Course Content */}
          <motion.div 
            className="md:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div className="bg-card p-8 rounded-xl shadow-soft border border-primary/10">
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
                <BookOpen className="h-8 w-8 text-primary" />
                {t('courseContent')}
              </h2>
              <div className="space-y-6">
                {course.modules?.map((module, idx) => (
                  <motion.div 
                    key={module._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + idx * 0.1, duration: 0.5 }}
                    className="bg-background p-4 rounded-lg border border-primary/10"
                  >
                    <h3 className="text-xl font-semibold mb-4 text-foreground">{module.title}</h3>
                    <div className="space-y-2">
                      {module.lessons?.map(lesson => (
                        <LessonItem key={lesson._id} lesson={lesson} courseId={course._id} />
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Sidebar - Teacher & Reviews */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            {/* Teacher Card */}
            <div className="bg-card p-6 rounded-xl shadow-soft border border-primary/10">
              <h3 className="text-lg font-bold mb-4">{t('instructor')}</h3>
              <div className="text-center">
                <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto mb-3"></div>
                <p className="font-semibold text-foreground">{course.teacher?.name}</p>
                <p className="text-sm text-muted-foreground">{t('expertInstructor')}</p>
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-card p-6 rounded-xl shadow-soft border border-primary/10">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500" />
                {t('reviews')}
              </h3>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {reviewsData?.reviews?.length > 0 ? (
                  reviewsData.reviews.map(review => (
                    <ReviewItem key={review._id} review={review} />
                  ))
                ) : (
                  <p className="text-muted-foreground text-sm">{t('noReviewsYet')}</p>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;