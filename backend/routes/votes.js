const express = require('express');
const {
  castVote,
  checkVoteStatus,
  getVotingHistory
} = require('../controllers/voteController');

const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.route('/')
  .post(authorize('voter'), castVote)
  .get(authorize('voter'), getVotingHistory);

router.route('/check/:electionId')
  .get(checkVoteStatus);

module.exports = router;
