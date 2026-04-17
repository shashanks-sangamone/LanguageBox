export const BASE_URL = 'http://10.0.2.2:5000/api';

const getHeaders = (token) => ({
  'Content-Type': 'application/json',
  Authorization: token ? `Bearer ${token}` : '',
});

export const api = {
  async get(endpoint, token) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'GET',
      headers: getHeaders(token),
    });
    return response.json();
  },

  async post(endpoint, data, token) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: getHeaders(token),
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async put(endpoint, data, token) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'PUT',
      headers: getHeaders(token),
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async delete(endpoint, token) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'DELETE',
      headers: getHeaders(token),
    });
    return response.json();
  },
};

export const authApi = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  me: (token) => api.get('/auth/me', token),
};

export const deviceApi = {
  getAll: (token) => api.get('/devices', token),
  get: (id, token) => api.get(`/devices/${id}`, token),
  register: (data, token) => api.post('/devices/register', data, token),
  update: (id, data, token) => api.put(`/devices/${id}`, data, token),
  delete: (id, token) => api.delete(`/devices/${id}`, token),
};

export const listApi = {
  getAll: (token) => api.get('/lists', token),
  get: (id, token) => api.get(`/lists/${id}`, token),
  create: (data, token) => api.post('/lists', data, token),
  update: (id, data, token) => api.put(`/lists/${id}`, data, token),
  delete: (id, token) => api.delete(`/lists/${id}`, token),
  getByFilename: (filename, token) => api.get(`/lists/filename/${filename}`, token),
};

export const wordApi = {
  getAll: () => api.get('/words/all'),
  getByLenAndAlpha: (length, alpha) => api.get(`/words/by-len-alpha?length=${length}&alpha=${alpha}`),
  search: (q, limit) => api.get(`/words/search?q=${q}&limit=${limit}`),
};

export const displayApi = {
  sendWord: (data, token) => api.post('/display/send', data, token),
  start: (data, token) => api.post('/display/start', data, token),
  stop: (data, token) => api.post('/display/stop', data, token),
  status: (deviceId) => api.get(`/display/status/${deviceId}`),
};

export const historyApi = {
  getAll: (token) => api.get('/history', token),
  getStats: (token, period) => api.get(`/history/stats?period=${period}`, token),
};

export const subscriptionApi = {
  getPlans: () => api.get('/subscription/plans'),
  activate: (data, token) => api.post('/subscription/activate', data, token),
  status: (token) => api.get('/subscription/status', token),
};
