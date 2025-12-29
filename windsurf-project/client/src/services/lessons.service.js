// client/src/services/lessons.service.js

import api from './api';

const getById = async (id) => {
  const response = await api.get(`/lessons/${id}`);
  return response.data;
};

const updateProgress = async (lessonId, progress) => {
  const response = await api.put(`/lessons/${lessonId}/progress`, { progress });
  return response.data;
};

/**
 * Create a new lesson in a module
 */
const create = async (moduleId, lessonData) => {
  const response = await api.post(`/modules/${moduleId}/lessons`, lessonData);
  return response.data;
};

/**
 * Update an existing lesson
 */
const update = async (lessonId, lessonData) => {
  const response = await api.put(`/lessons/${lessonId}`, lessonData);
  return response.data;
};

/**
 * Delete a lesson
 */
const delete_ = async (lessonId) => {
  const response = await api.delete(`/lessons/${lessonId}`);
  return response.data;
};

export default {
  getById,
  updateProgress,
  create,
  update,
  delete: delete_,
};
