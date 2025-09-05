const mongoose = require('mongoose');

const voteSchema = new mongoose.Schema({
  voter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  election: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Election',
    required: true
  },
  candidate: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Candidate',
    required: true
  },
  votedAt: {
    type: Date,
    default: Date.now
  },
  ipAddress: {
    type: String,
    required: true
  },
  userAgent: String
}, {
  timestamps: true
});

// Ensure one vote per voter per election
voteSchema.index({ voter: 1, election: 1 }, { unique: true });

// Index for faster queries
voteSchema.index({ election: 1, candidate: 1 });

module.exports = mongoose.model('Vote', voteSchema);
