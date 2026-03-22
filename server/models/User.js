const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6,
    select: false, // Don't return password by default
  },
  avatar: {
    type: String,
    default: '',
  },
  // ─── Learning Progress ───
  progress: {
    overallAccuracy: { type: Number, default: 0 },
    totalAttempts: { type: Number, default: 0 },
    correctAttempts: { type: Number, default: 0 },
    currentModule: { type: Number, default: 1 },
    moduleProgress: { type: Number, default: 0 }, // percentage
    weeklyGoal: { type: Number, default: 70 }, // percentage target
    weeklyProgress: { type: Number, default: 0 },
  },
  // ─── Streak Tracking ───
  streak: {
    current: { type: Number, default: 0 },
    longest: { type: Number, default: 0 },
    lastActiveDate: { type: Date, default: null },
  },
  // ─── Difficulty Level ───
  currentDifficulty: {
    type: Number,
    default: 2, // 1-5 scale
    min: 1,
    max: 5,
  },
  // ─── Topic mastery map ───
  topicMastery: {
    type: Map,
    of: Number, // topic -> mastery percentage
    default: {},
  },
}, {
  timestamps: true,
});

// ─── Pre-save: Hash password ───
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// ─── Method: Compare password ───
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// ─── Method: Update streak ───
userSchema.methods.updateStreak = function () {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (this.streak.lastActiveDate) {
    const lastActive = new Date(this.streak.lastActiveDate);
    lastActive.setHours(0, 0, 0, 0);
    const diffDays = Math.floor((today - lastActive) / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      this.streak.current += 1;
    } else if (diffDays > 1) {
      this.streak.current = 1; // Reset streak
    }
    // Same day — no change
  } else {
    this.streak.current = 1;
  }

  if (this.streak.current > this.streak.longest) {
    this.streak.longest = this.streak.current;
  }
  this.streak.lastActiveDate = today;
};

module.exports = mongoose.model('User', userSchema);
