// client/src/services/oral-responses.service.js

import api from './api';

const upload = async (lessonId, file) => {
  const formData = new FormData();
  formData.append('response', file);

  const response = await api.post(`/oral-responses/${lessonId}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};

export default {
  upload,
};
