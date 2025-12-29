// client/src/components/LessonItem.jsx

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Video, ClipboardCheck, Mic } from 'lucide-react';
import OralResponseRecorder from './OralResponseRecorder';
import VideoPlayer from './VideoPlayer';
import lessonService from '../services/lessons.service'; // Assuming a service to track progress

/**
 * A component to display a single lesson in a list.
 * Shows an icon corresponding to the lesson type.
 */
const LessonItem = ({ lesson, courseId }) => {
  const ICONS = {
    text: <FileText className="h-5 w-5 text-muted-foreground" />,
    video: <Video className="h-5 w-5 text-muted-foreground" />,
    test: <ClipboardCheck className="h-5 w-5 text-muted-foreground" />,
    assignment: <ClipboardCheck className="h-5 w-5 text-muted-foreground" />,
    project: <ClipboardCheck className="h-5 w-5 text-muted-foreground" />,
    oral_response: <Mic className="h-5 w-5 text-muted-foreground" />,
  };

  return (
    <Link to={`/courses/${courseId}/learn`}>
      <div className="flex items-center p-3 bg-background rounded-md transition-colors hover:bg-muted cursor-pointer">
        {ICONS[lesson.type]}
        <span className="ml-3 text-foreground">{lesson.title}</span>
      </div>
    </Link>
  );
};

export default LessonItem;
