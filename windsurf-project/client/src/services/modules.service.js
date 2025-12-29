// client/src/services/modules.service.js

import api from './api';

/**
 * Create a new module in a course
 */
const create = async (courseId, moduleData) => {
  const response = await api.post(`/courses/${courseId}/modules`, moduleData);
  return response.data;
};

/**
 * Update a module
 */
const update = async (moduleId, moduleData) => {
  const response = await api.put(`/modules/${moduleId}`, moduleData);
  return response.data;
};

/**
 * Delete a module
 */
const delete_ = async (moduleId) => {
  const response = await api.delete(`/modules/${moduleId}`);
  return response.data;
};

export default {
  create,
  update,
  delete: delete_,
};
