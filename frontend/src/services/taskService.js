import api from './api';

export const taskService = {
  getTasks: async (userId) => {
    const response = await api.get(`/api/tasks/user/${userId}`);
    return response.data;
  },

  createTask: async (taskData) => {
    const response = await api.post('/api/tasks', taskData);
    return response.data;
  },

  updateTask: async (id, taskData) => {
    const response = await api.put(`/api/tasks/${id}`, taskData);
    return response.data;
  },

  deleteTask: async (id, userId) => {
    const response = await api.delete(`/api/tasks/${id}`, {
      data: { user_id: userId }
    });
    return response.data;
  },

  getTaskStats: async (userId) => {
    const response = await api.get(`/api/tasks/stats/${userId}`);
    return response.data;
  }
};