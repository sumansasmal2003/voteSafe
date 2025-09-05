import api from './api';

export const electionService = {
  getElections: (params = {}) => {
    return api.get('/elections', { params });
  },

  getElection: (id) => {
    return api.get(`/elections/${id}`);
  },

  createElection: (data) => {
    return api.post('/elections', data);
  },

  updateElection: (id, data) => {
    return api.put(`/elections/${id}`, data);
  },

  deleteElection: (id) => {
    return api.delete(`/elections/${id}`);
  },

  getCandidates: (electionId) => {
    return api.get(`/elections/${electionId}/candidates`);
  },

  getResults: (electionId) => {
    return api.get(`/elections/${electionId}/results`);
  },

  getStats: () => {
    return api.get('/elections/stats');
  },
};
