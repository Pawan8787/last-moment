const mongoose = require('mongoose');

const attemptSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  questionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Question',
    required: true,
  },
  topic: {
    type: String,
    required: true,
    index: true,
  },
  selectedAnswer: {
    type: String,
    required: true,
  },
  correct: {
    type: Boolean,
    required: true,
  },
  difficulty: {
    type: Number,
    required: true,
  },
  timeTaken: {
    type: Number, // seconds
    default: 0,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Attempt', attemptSchema);
