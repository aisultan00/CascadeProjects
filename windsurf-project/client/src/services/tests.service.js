// client/src/services/tests.service.js

import api from './api';

const create = async (testData) => {
  const response = await api.post('/tests', testData);
  return response.data;
};

const submit = async (testId, answers) => {
  const response = await api.post(`/tests/${testId}/submit`, { answers });
  return response.data;
};

const getById = async (testId) => {
  const response = await api.get(`/tests/${testId}`);
  return response.data;
};

export default {
  create,
  submit,
  getById,
};
