// client/src/pages/LessonPage.jsx

import React from 'react';
import { useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import lessonsService from '../services/lessons.service';
import { FullPageLoader } from '../components/Loader';

/**
 * Page to display the content of a single lesson.
 */
const LessonPage = () => {
  const { lessonId } = useParams();
  const { data: lesson, loading, error } = useFetch(() => lessonsService.getById(lessonId), [lessonId]);

  if (loading) return <FullPageLoader />;
  if (error) return <div className="text-center text-red-500">Error: {error}</div>;
  if (!lesson) return <div className="text-center">Lesson not found.</div>;

  const renderContent = () => {
    switch (lesson.type) {
      case 'video':
        return <video src={lesson.videoUrl} controls className="w-full rounded-lg" />;
      case 'text':
        return <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: lesson.content }} />;
      case 'test':
        return <div>Test content goes here.</div>; // Placeholder
      case 'assignment':
        return <div>Assignment content goes here.</div>; // Placeholder
      default:
        return <p>Unsupported lesson type.</p>;
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-4">{lesson.title}</h1>
      <div className="bg-card p-6 rounded-lg shadow-soft">
        {renderContent()}
      </div>
    </div>
  );
};

export default LessonPage;
