const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  topic: {
    type: String,
    required: true,
    index: true,
  },
  subtopic: {
    type: String,
    default: '',
  },
  difficulty: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
    index: true,
  },
  questionText: {
    type: String,
    required: true,
  },
  options: [{
    letter: { type: String, required: true }, // A, B, C, D
    text: { type: String, required: true },
  }],
  correctAnswer: {
    type: String,
    required: true, // The letter, e.g. 'B'
  },
  explanation: {
    type: String,
    default: '',
  },
  tags: [String],
}, {
  timestamps: true,
});

module.exports = mongoose.model('Question', questionSchema);
