// client/src/services/users.service.js

import api from './api';

const getTopTeachers = async () => {
  const response = await api.get('/users/top-teachers');
  return response.data;
};

const getTopStudents = async () => {
  const response = await api.get('/users/top-students');
  return response.data;
};

const getEnrolledCourses = async (userId) => {
  const response = await api.get(`/users/${userId}/enrolled-courses`);
  return response.data;
};

const getTeacherCourses = async (userId) => {
  const response = await api.get(`/users/${userId}/teacher-courses`);
  return response.data;
};

export default {
  getTopTeachers,
  getTopStudents,
  getEnrolledCourses,
  getTeacherCourses,
};

