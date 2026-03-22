const mongoose = require('mongoose');

const lectureSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  module: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  videoUrl: {
    type: String,
    default: '',
  },
  thumbnailUrl: {
    type: String,
    default: '',
  },
  duration: {
    type: Number, // in seconds
    default: 0,
  },
  instructor: {
    type: String,
    default: 'Dr. Aris Thorne',
  },
  // ─── AI-generated content ───
  transcript: {
    type: String,
    default: '',
  },
  summary: {
    type: String,
    default: '',
  },
  keyFormulas: [{
    label: String,
    formula: String,
  }],
  keyTakeaways: [String],
  // ─── RAG chunks for this lecture ───
  chunks: [{
    text: String,
    embedding: [Number], // vector
    startTime: Number,   // timestamp in video
  }],
  tags: [String],
  viewCount: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Lecture', lectureSchema);
