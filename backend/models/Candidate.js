const mongoose = require('mongoose');

const candidateSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  election: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Election',
    required: true
  },
  party: {
    type: String,
    required: [true, 'Please provide a party name'],
    trim: true
  },
  partySymbol: {
    url: String,
    public_id: String
  },
  agenda: {
    type: String,
    maxlength: [1000, 'Agenda cannot be more than 1000 characters']
  },
  qualifications: [String],
  experience: {
    type: String,
    maxlength: [500, 'Experience cannot be more than 500 characters']
  },
  assets: {
    type: String,
    maxlength: [500, 'Assets declaration cannot be more than 500 characters']
  },
  criminalCases: {
    type: String,
    maxlength: [500, 'Criminal cases cannot be more than 500 characters']
  },
  votesCount: {
    type: Number,
    default: 0
  },
  isApproved: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Prevent duplicate candidates in the same election
candidateSchema.index({ user: 1, election: 1 }, { unique: true });

module.exports = mongoose.model('Candidate', candidateSchema);
