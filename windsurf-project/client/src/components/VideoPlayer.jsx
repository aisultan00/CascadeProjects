// client/src/components/VideoPlayer.jsx

import React, { useRef, useEffect, useState, useCallback } from 'react';
import videoProgressService from '../services/videoProgress.service';
import toast from 'react-hot-toast';

/**
 * A video player component with progress tracking and anti-skip functionality.
 * Sends progress updates to the backend for tracking student engagement.
 */
const VideoPlayer = ({ src, lesson, lessonId, courseId, onProgress }) => {
  const videoRef = useRef(null);
  const [watched, setWatched] = useState(0);
  const [totalWatched, setTotalWatched] = useState(0);
  const progressTimeoutRef = useRef(null);

  // Determine lesson ID from either lesson object or lessonId prop
  const actualLessonId = lesson?._id || lessonId;
  const actualCourseId = lesson?.course?._id || courseId;
  const videoUrl = lesson?.videoUrl || src;

  // Send progress to backend
  const sendProgressToBackend = useCallback(async (percentage, seconds) => {
    try {
      await videoProgressService.recordProgress(actualLessonId, actualCourseId, percentage, seconds);
    } catch (error) {
      console.error('Failed to record progress:', error);
      // Don't show error toast for progress tracking to avoid annoying user
    }
  }, [actualLessonId, actualCourseId]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      const progress = (video.currentTime / video.duration) * 100;
      const totalSeconds = Math.floor(video.currentTime);

      if (progress > watched) {
        setWatched(progress);
        setTotalWatched(totalSeconds);
        onProgress?.(progress);

        // Send progress to backend every 30 seconds or when video completes
        if (
          progressTimeoutRef.current &&
          totalSeconds % 30 === 0 &&
          totalSeconds > 0
        ) {
          clearTimeout(progressTimeoutRef.current);
        }

        if (progress >= 100) {
          // Video completed - send final progress
          sendProgressToBackend(100, totalSeconds);
          toast.success('Lesson video completed!');
        }
      }
    };

    const handleSeeking = (e) => {
      // Prevent seeking forward beyond what has been watched
      if (video.currentTime > (watched * video.duration) / 100) {
        video.currentTime = (watched * video.duration) / 100;
        toast.error('You cannot skip ahead in the video');
      }
    };

    const handleEnded = () => {
      sendProgressToBackend(100, Math.floor(video.duration));
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('seeking', handleSeeking);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('seeking', handleSeeking);
      video.removeEventListener('ended', handleEnded);
      if (progressTimeoutRef.current) {
        clearTimeout(progressTimeoutRef.current);
      }
    };
  }, [watched, onProgress, sendProgressToBackend]);

  return (
    <div className="space-y-2">
      <video
        ref={videoRef}
        src={videoUrl}
        controls
        className="w-full rounded-lg bg-black"
      />
      <div className="flex justify-between text-sm text-muted-foreground">
        <span>Progress: {Math.round(watched)}%</span>
        <span>Watched: {Math.floor(totalWatched / 60)}m {totalWatched % 60}s</span>
      </div>
    </div>
  );
};

export default VideoPlayer;
