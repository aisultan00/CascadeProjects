// client/src/services/reviews.service.js

import api from './api';

const getByCourse = async (courseId) => {
  const response = await api.get(`/courses/${courseId}/reviews`);
  return response.data;
};

const create = async (courseId, reviewData) => {
  const response = await api.post(`/courses/${courseId}/reviews`, reviewData);
  return response.data;
};

export default {
  getByCourse,
  create,
};
