import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getCurrentUser: () => apiClient.get('/auth/me'),
};

// Project APIs
export const projectAPI = {
  createProject: (data) => apiClient.post('/projects', data),
  getAllProjects: () => apiClient.get('/projects'),
  getProjectById: (id) => apiClient.get(`/projects/${id}`),
  addMember: (id, memberId) => apiClient.post(`/projects/${id}/add-member`, { memberId }),
  deleteProject: (id) => apiClient.delete(`/projects/${id}`),
};

// Task APIs
export const taskAPI = {
  createTask: (data) => apiClient.post('/tasks', data),
  getAllTasks: () => apiClient.get('/tasks'),
  getProjectTasks: (projectId) => apiClient.get(`/tasks/project/${projectId}`),
  updateTaskStatus: (id, status) => apiClient.put(`/tasks/${id}`, { status }),
  deleteTask: (id) => apiClient.delete(`/tasks/${id}`),
};

export default apiClient;
