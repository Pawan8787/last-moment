const mongoose = require('mongoose');

const spacedRepetitionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  topic: {
    type: String,
    required: true,
  },
  // ─── SM-2 Algorithm fields ───
  easeFactor: {
    type: Number,
    default: 2.5,
  },
  interval: {
    type: Number, // days
    default: 1,
  },
  repetitions: {
    type: Number,
    default: 0,
  },
  lastReviewed: {
    type: Date,
    default: Date.now,
  },
  nextReview: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
});

// Unique index per user+topic
spacedRepetitionSchema.index({ userId: 1, topic: 1 }, { unique: true });

// ─── Update review schedule (SM-2 algorithm) ───
spacedRepetitionSchema.methods.updateSchedule = function (quality) {
  // quality: 0-5 (0=complete failure, 5=perfect)
  if (quality >= 3) {
    // Correct answer
    if (this.repetitions === 0) {
      this.interval = 1;
    } else if (this.repetitions === 1) {
      this.interval = 6;
    } else {
      this.interval = Math.round(this.interval * this.easeFactor);
    }
    this.repetitions += 1;
  } else {
    // Wrong answer — reset
    this.repetitions = 0;
    this.interval = 1;
  }

  // Update ease factor
  this.easeFactor = Math.max(1.3,
    this.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
  );

  this.lastReviewed = new Date();
  this.nextReview = new Date(Date.now() + this.interval * 24 * 60 * 60 * 1000);
};

module.exports = mongoose.model('SpacedRepetition', spacedRepetitionSchema);
