// client/src/services/tasks.service.js

import api from './api';

const createSubmission = async (formData) => {
  const response = await api.post('/tasks/submissions', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export default {
  createSubmission,
};
