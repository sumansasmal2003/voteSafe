const Vote = require('../models/Vote');
const Election = require('../models/Election');
const Candidate = require('../models/Candidate');

// @desc    Cast a vote
// @route   POST /api/votes
// @access  Private (Voter only)
exports.castVote = async (req, res, next) => {
  try {
    const { electionId, candidateId } = req.body;

    // Check if election exists and is active
    const election = await Election.findById(electionId);

    if (!election) {
      return res.status(404).json({
        success: false,
        message: 'Election not found'
      });
    }

    if (election.status !== 'active') {
      return res.status(400).json({
        success: false,
        message: 'Election is not active'
      });
    }

    // Check if current time is within election period
    const now = new Date();
    if (now < election.startDate || now > election.endDate) {
      return res.status(400).json({
        success: false,
        message: 'Election is not currently open for voting'
      });
    }

    // Check if candidate exists and is approved for this election
    const candidate = await Candidate.findOne({
      _id: candidateId,
      election: electionId,
      isApproved: true
    });

    if (!candidate) {
      return res.status(404).json({
        success: false,
        message: 'Candidate not found or not approved for this election'
      });
    }

    // Check if user has already voted in this election
    const existingVote = await Vote.findOne({
      voter: req.user.id,
      election: electionId
    });

    if (existingVote) {
      return res.status(400).json({
        success: false,
        message: 'You have already voted in this election'
      });
    }

    // Record the vote
    const vote = await Vote.create({
      voter: req.user.id,
      election: electionId,
      candidate: candidateId,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    });

    // Update candidate's vote count
    await Candidate.findByIdAndUpdate(candidateId, {
      $inc: { votesCount: 1 }
    });

    // Update election voter turnout
    await Election.findByIdAndUpdate(electionId, {
      $inc: { voterTurnout: 1 }
    });

    res.status(201).json({
      success: true,
      message: 'Vote cast successfully',
      data: vote
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Server Error'
      });
    }
  }
};

// @desc    Check if user has voted in an election
// @route   GET /api/votes/check/:electionId
// @access  Private
exports.checkVoteStatus = async (req, res, next) => {
  try {
    const vote = await Vote.findOne({
      voter: req.user.id,
      election: req.params.electionId
    });

    res.status(200).json({
      success: true,
      hasVoted: !!vote,
      data: vote
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
};

// @desc    Get user's voting history
// @route   GET /api/votes/history
// @access  Private
exports.getVotingHistory = async (req, res, next) => {
  try {
    const votes = await Vote.find({ voter: req.user.id })
      .populate({
        path: 'election',
        select: 'title type constituency startDate endDate'
      })
      .populate({
        path: 'candidate',
        populate: {
          path: 'user',
          select: 'name'
        }
      });

    res.status(200).json({
      success: true,
      count: votes.length,
      data: votes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
};
