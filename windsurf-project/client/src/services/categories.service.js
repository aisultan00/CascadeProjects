// client/src/services/categories.service.js

import api from './api';

const getAll = async () => {
  const response = await api.get('/categories');
  // Backend returns { success, message, data: categories }
  return { categories: response.data.data };
};

export default {
  getAll,
};
