// client/src/services/courses.service.js

import api from './api';

const getAll = async (params) => {
  const response = await api.get('/courses', { params });
  // Backend returns { success, message, data: { courses, total, page } }
  return response.data.data;
};

const getById = async (id) => {
  const response = await api.get(`/courses/${id}`);
  // Backend returns { success, message, data: course }
  return response.data.data;
};

const create = async (courseData) => {
  const response = await api.post('/courses', courseData);
  return response.data;
};

export default {
  getAll,
  getById,
  create,
};
