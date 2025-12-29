// client/src/services/invites.service.js

import api from './api';

const generate = async (courseId) => {
  const response = await api.post(`/invites/generate/${courseId}`);
  return response.data;
};

const enroll = async (token) => {
  const response = await api.post(`/invites/enroll/${token}`);
  return response.data;
};

export default {
  generate,
  enroll,
};
