const Election = require('../models/Election');
const Candidate = require('../models/Candidate');
const Vote = require('../models/Vote');

// @desc    Get all elections
// @route   GET /api/elections
// @access  Public
exports.getElections = async (req, res, next) => {
  try {
    let query;

    // Copy req.query
    const reqQuery = { ...req.query };

    // Fields to exclude
    const removeFields = ['select', 'sort', 'page', 'limit'];

    // Loop over removeFields and delete them from reqQuery
    removeFields.forEach(param => delete reqQuery[param]);

    // Create query string
    let queryStr = JSON.stringify(reqQuery);

    // Create operators ($gt, $gte, etc)
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, match => `$${match}`);

    // Finding resource
    query = Election.find(JSON.parse(queryStr)).populate('candidates');

    // Select Fields
    if (req.query.select) {
      const fields = req.query.select.split(',').join(' ');
      query = query.select(fields);
    }

    // Sort
    if (req.query.sort) {
      const sortBy = req.query.sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      query = query.sort('-createdAt');
    }

    // Pagination
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const total = await Election.countDocuments(JSON.parse(queryStr));

    query = query.skip(startIndex).limit(limit);

    // Executing query
    const elections = await query;

    // Pagination result
    const pagination = {};

    if (endIndex < total) {
      pagination.next = {
        page: page + 1,
        limit
      };
    }

    if (startIndex > 0) {
      pagination.prev = {
        page: page - 1,
        limit
      };
    }

    res.status(200).json({
      success: true,
      count: elections.length,
      pagination,
      data: elections
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
};

// @desc    Get single election
// @route   GET /api/elections/:id
// @access  Public
exports.getElection = async (req, res, next) => {
  try {
    const election = await Election.findById(req.params.id)
      .populate('candidates')
      .populate('createdBy', 'name email');

    if (!election) {
      return res.status(404).json({
        success: false,
        message: 'Election not found'
      });
    }

    res.status(200).json({
      success: true,
      data: election
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
};

// @desc    Create election
// @route   POST /api/elections
// @access  Private (Admin only)
exports.createElection = async (req, res, next) => {
  try {
    // Add user to req.body
    req.body.createdBy = req.user.id;

    const election = await Election.create(req.body);

    res.status(201).json({
      success: true,
      data: election
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
};

// @desc    Update election
// @route   PUT /api/elections/:id
// @access  Private (Admin only)
exports.updateElection = async (req, res, next) => {
  try {
    let election = await Election.findById(req.params.id);

    if (!election) {
      return res.status(404).json({
        success: false,
        message: 'Election not found'
      });
    }

    // Make sure user is election owner or super admin
    if (election.createdBy.toString() !== req.user.id && req.user.role !== 'super_admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this election'
      });
    }

    election = await Election.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: election
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
};

// @desc    Delete election
// @route   DELETE /api/elections/:id
// @access  Private (Admin only)
exports.deleteElection = async (req, res, next) => {
  try {
    const election = await Election.findById(req.params.id);

    if (!election) {
      return res.status(404).json({
        success: false,
        message: 'Election not found'
      });
    }

    // Make sure user is election owner or super admin
    if (election.createdBy.toString() !== req.user.id && req.user.role !== 'super_admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this election'
      });
    }

    // Delete all candidates and votes associated with this election
    await Candidate.deleteMany({ election: req.params.id });
    await Vote.deleteMany({ election: req.params.id });

    await election.remove();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
};

// @desc    Get election results
// @route   GET /api/elections/:id/results
// @access  Public
exports.getElectionResults = async (req, res, next) => {
  try {
    const election = await Election.findById(req.params.id);

    if (!election) {
      return res.status(404).json({
        success: false,
        message: 'Election not found'
      });
    }

    // Check if results are published
    if (!election.resultsPublished && req.user.role !== 'admin' && req.user.role !== 'super_admin') {
      return res.status(403).json({
        success: false,
        message: 'Results are not published yet'
      });
    }

    // Get all candidates with vote counts
    const candidates = await Candidate.find({ election: req.params.id })
      .populate('user', 'name')
      .sort({ votesCount: -1 });

    // Calculate total votes
    const totalVotes = candidates.reduce((sum, candidate) => sum + candidate.votesCount, 0);

    // Calculate voter turnout
    // This would require knowing the total number of eligible voters
    // For now, we'll just use the total votes

    res.status(200).json({
      success: true,
      data: {
        election: election.title,
        totalVotes,
        candidates: candidates.map(candidate => ({
          name: candidate.user.name,
          party: candidate.party,
          votes: candidate.votesCount,
          percentage: totalVotes > 0 ? ((candidate.votesCount / totalVotes) * 100).toFixed(2) : 0
        }))
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
};
