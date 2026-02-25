import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

export const habitsApi = {
  getAll: (archived = false) => api.get(`/habits?archived=${archived}`),
  getOne: (id) => api.get(`/habits/${id}`),
  create: (data) => api.post('/habits', data),
  update: (id, data) => api.put(`/habits/${id}`, data),
  delete: (id) => api.delete(`/habits/${id}`),
  toggle: (id, date) => api.patch(`/habits/${id}/toggle`, { date }),
  stats: (id) => api.get(`/habits/${id}/stats`),
};

export const themeApi = {
  get: () => api.get('/theme'),
  toggle: () => api.patch('/theme/toggle'),
};

export default api;
