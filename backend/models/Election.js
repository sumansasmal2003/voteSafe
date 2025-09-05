const mongoose = require('mongoose');

const electionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide an election title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  startDate: {
    type: Date,
    required: [true, 'Please provide a start date']
  },
  endDate: {
    type: Date,
    required: [true, 'Please provide an end date']
  },
  status: {
    type: String,
    enum: ['draft', 'active', 'completed', 'cancelled'],
    default: 'draft'
  },
  type: {
    type: String,
    enum: ['state', 'national', 'local'],
    required: [true, 'Please specify election type']
  },
  constituency: {
    type: String,
    required: [true, 'Please specify constituency']
  },
  candidates: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Candidate'
  }],
  resultsPublished: {
    type: Boolean,
    default: false
  },
  voterTurnout: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index for efficient querying
electionSchema.index({ startDate: 1, endDate: 1 });
electionSchema.index({ status: 1, type: 1 });

module.exports = mongoose.model('Election', electionSchema);
