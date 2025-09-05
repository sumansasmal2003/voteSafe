const express = require('express');
const {
  getElections,
  getElection,
  createElection,
  updateElection,
  deleteElection,
  getElectionResults
} = require('../controllers/electionController');

const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(getElections)
  .post(protect, authorize('admin', 'super_admin'), createElection);

router.route('/:id')
  .get(getElection)
  .put(protect, authorize('admin', 'super_admin'), updateElection)
  .delete(protect, authorize('admin', 'super_admin'), deleteElection);

router.route('/:id/results')
  .get(getElectionResults);

module.exports = router;
