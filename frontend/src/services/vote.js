import api from './api';

export const voteService = {
  castVote: (electionId, candidateId) => {
    return api.post('/votes', { electionId, candidateId });
  },

  checkVoteStatus: (electionId) => {
    return api.get(`/votes/check/${electionId}`);
  },

  getVotingHistory: () => {
    return api.get('/votes/history');
  },
};
