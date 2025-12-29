// client/src/pages/CourseLearningPage.jsx

import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useCourse from '../hooks/useCourse';
import useAuth from '../hooks/useAuth';
import { FullPageLoader } from '../components/Loader';
import { ChevronRight, ChevronLeft, CheckCircle, Circle, BookOpen, Menu, X, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import VideoPlayer from '../components/VideoPlayer';
import toast from 'react-hot-toast';

/**
 * Course Learning Page - Khan Academy style
 * Displays modules and lessons with a sidebar for navigation
 * Students can watch videos, track progress, and take tests
 */
const CourseLearningPage = () => {
  const { id: courseId } = useParams();
  const { course, loading, error } = useCourse();
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  // Flatten lessons for navigation
  const allLessons = useMemo(() => {
    if (!course?.modules) return [];
    return course.modules.flatMap((module, moduleIdx) =>
      (module.lessons || []).map((lesson, lessonIdx) => ({
        ...lesson,
        moduleId: module._id,
        moduleName: module.title,
        moduleIndex: moduleIdx,
        lessonIndex: lessonIdx,
      }))
    );
  }, [course?.modules]);

  // Set first lesson on load
  React.useEffect(() => {
    if (allLessons.length > 0 && !selectedLesson) {
      setSelectedLesson(allLessons[0]);
    }
  }, [allLessons, selectedLesson]);

  const currentLessonIndex = selectedLesson
    ? allLessons.findIndex((l) => l._id === selectedLesson._id)
    : 0;

  const previousLesson = currentLessonIndex > 0 ? allLessons[currentLessonIndex - 1] : null;
  const nextLesson = currentLessonIndex < allLessons.length - 1 ? allLessons[currentLessonIndex + 1] : null;

  const handlePreviousLesson = () => {
    if (previousLesson) {
      setSelectedLesson(previousLesson);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNextLesson = () => {
    if (nextLesson) {
      setSelectedLesson(nextLesson);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleViewTest = () => {
    if (!selectedLesson?._id) return;
    // Find tests for this lesson in the course
    const testsForLesson = [];
    course?.modules?.forEach(module => {
      if (module.lessons) {
        module.lessons.forEach(lesson => {
          if (lesson._id === selectedLesson._id && lesson.tests) {
            testsForLesson.push(...lesson.tests);
          }
        });
      }
    });
    
    if (testsForLesson.length === 0) {
      toast.error('No tests available for this lesson');
      return;
    }
    
    navigate(`/tests/${testsForLesson[0]._id}`);
  };

  if (loading) return <FullPageLoader />;
  if (error) return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center">
        <div className="inline-block p-6 bg-red-50 dark:bg-red-950 rounded-lg">
          <p className="text-red-600 dark:text-red-400 font-semibold">Error: {error}</p>
        </div>
      </div>
    </div>
  );
  if (!course) return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center text-muted-foreground">Course not found</div>
    </div>
  );

  return (
    <div className="flex h-[calc(100vh-80px)] bg-background">
      {/* Sidebar */}
      <motion.div
        initial={{ x: -300 }}
        animate={{ x: sidebarOpen ? 0 : -300 }}
        transition={{ duration: 0.3 }}
        className={`w-80 bg-card border-r border-primary/10 overflow-y-auto shadow-lg ${!sidebarOpen && 'hidden'}`}
      >
        <div className="p-6 space-y-6">
          <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-4 rounded-lg">
            <h2 className="text-xl font-bold mb-2 text-foreground">{course.title}</h2>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <BookOpen className="h-4 w-4" />
              <span>{allLessons.length} lessons</span>
            </div>
          </div>

          {course.modules?.map((module, moduleIdx) => (
            <motion.div 
              key={module._id} 
              className="space-y-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: moduleIdx * 0.05 }}
            >
              <h3 className="font-semibold text-sm flex items-center text-foreground">
                <div className="h-2 w-2 rounded-full bg-primary mr-2"></div>
                {module.title}
              </h3>
              <div className="space-y-1 pl-4">
                {(module.lessons || []).map((lesson) => {
                  const isActive = selectedLesson?._id === lesson._id;
                  return (
                    <motion.button
                      key={lesson._id}
                      onClick={() => {
                        setSelectedLesson({ ...lesson, moduleId: module._id });
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-all flex items-center space-x-2 ${
                        isActive
                          ? 'bg-primary text-primary-foreground shadow-md'
                          : 'hover:bg-muted text-foreground'
                      }`}
                      whileHover={{ x: 4 }}
                    >
                      {isActive ? (
                        <CheckCircle className="h-4 w-4 flex-shrink-0" />
                      ) : (
                        <Circle className="h-4 w-4 flex-shrink-0" />
                      )}
                      <span className="text-xs truncate">{lesson.title}</span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Toggle Sidebar Button */}
        <motion.button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed top-24 left-4 bg-primary text-primary-foreground p-2 rounded-lg z-10 hover:bg-primary/90 shadow-lg transition-all"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </motion.button>

        {selectedLesson ? (
          <motion.div
            key={selectedLesson._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="p-8 max-w-4xl mx-auto"
          >
            {/* Video Player */}
            <motion.div 
              className="mb-8 rounded-xl overflow-hidden shadow-xl bg-black"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <VideoPlayer 
                lesson={selectedLesson}
                courseId={courseId}
              />
            </motion.div>

            {/* Lesson Info */}
            <motion.div 
              className="bg-card p-8 rounded-xl shadow-soft mb-8 border border-primary/10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl font-bold mb-2 text-foreground">{selectedLesson.title}</h1>
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      {selectedLesson.moduleName}
                    </span>
                    <span>•</span>
                    <span>{selectedLesson.duration || 0} minutes</span>
                  </div>
                </div>
                <div className="text-right text-sm text-muted-foreground">
                  <div className="font-semibold text-foreground">Lesson {currentLessonIndex + 1}</div>
                  <div>of {allLessons.length}</div>
                </div>
              </div>
              {selectedLesson.content && (
                <div className="mt-6 pt-6 border-t border-primary/10">
                  <p className="text-foreground leading-relaxed">{selectedLesson.content}</p>
                </div>
              )}
            </motion.div>

            {/* Actions */}
            <motion.div 
              className="bg-gradient-to-r from-primary/10 to-secondary/10 p-8 rounded-xl mb-8 space-y-4 border border-primary/20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="text-lg font-semibold text-foreground">Ready to test your knowledge?</h3>
              <button
                onClick={handleViewTest}
                className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 py-3 rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all font-semibold flex items-center justify-center gap-2"
              >
                <Play className="h-5 w-5" />
                Take Test for This Module
              </button>
            </motion.div>

            {/* Navigation */}
            <motion.div 
              className="flex gap-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <motion.button
                onClick={handlePreviousLesson}
                disabled={!previousLesson}
                className="flex-1 flex items-center justify-center gap-2 bg-muted text-foreground px-6 py-3 rounded-lg hover:bg-muted/80 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                whileHover={previousLesson ? { scale: 1.02 } : {}}
                whileTap={previousLesson ? { scale: 0.98 } : {}}
              >
                <ChevronLeft className="h-5 w-5" />
                Previous Lesson
              </motion.button>
              <motion.button
                onClick={handleNextLesson}
                disabled={!nextLesson}
                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground px-6 py-3 rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                whileHover={nextLesson ? { scale: 1.02 } : {}}
                whileTap={nextLesson ? { scale: 0.98 } : {}}
              >
                Next Lesson
                <ChevronRight className="h-5 w-5" />
              </motion.button>
            </motion.div>
          </motion.div>
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <p>No lessons available</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseLearningPage;
