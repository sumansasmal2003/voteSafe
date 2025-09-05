import api from './api';

export const authService = {
  login: (email, password) => {
    return api.post('/auth/login', { email, password });
  },

  register: (userData) => {
    return api.post('/auth/register', userData);
  },

  forgotPassword: (email) => {
    return api.post('/auth/forgotpassword', { email });
  },

  resetPassword: (token, password) => {
    return api.put(`/auth/resetpassword/${token}`, { password });
  },

  getMe: () => {
    return api.get('/auth/me');
  },

  updateProfile: (userId, data) => {
    return api.put(`/users/${userId}`, data);
  },
};
