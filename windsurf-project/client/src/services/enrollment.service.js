// client/src/services/enrollment.service.js

import api from './api';

// Helper to save enrollment to localStorage
const saveEnrollmentToStorage = (courseId) => {
  try {
    const courseIdStr = String(courseId);
    const enrolledCourses = JSON.parse(localStorage.getItem('enrolled-courses') || '[]');
    
    // Check if not already in list (case-insensitive)
    const alreadyEnrolled = enrolledCourses.some(id => String(id) === courseIdStr);
    
    if (!alreadyEnrolled) {
      enrolledCourses.push(courseIdStr);
      localStorage.setItem('enrolled-courses', JSON.stringify(enrolledCourses));
      console.log('✓ Saved enrollment to localStorage:', courseIdStr);
    }
  } catch (error) {
    console.error('Failed to save enrollment to localStorage:', error);
  }
};

const enrollInPublicCourse = async (courseId) => {
  const response = await api.post(`/courses/${courseId}/enroll/public`);
  // Save to localStorage on successful enrollment
  if (response.data?.success || response.data?.data) {
    saveEnrollmentToStorage(courseId);
  }
  return response.data;
};

const requestPrivateCourseEnrollment = async (courseId, password) => {
  const response = await api.post(`/courses/${courseId}/enroll/private/request`, { password });
  return response.data;
};

const confirmPrivateCourseEnrollment = async (courseId, token) => {
  const response = await api.post(`/courses/${courseId}/enroll/private/confirm`, { token });
  // Save to localStorage on successful enrollment
  if (response.data?.success || response.data?.data) {
    saveEnrollmentToStorage(courseId);
  }
  return response.data;
};

export default {
  enrollInPublicCourse,
  requestPrivateCourseEnrollment,
  confirmPrivateCourseEnrollment,
};
