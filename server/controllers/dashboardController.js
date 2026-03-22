const User = require('../models/User');
const Attempt = require('../models/Attempt');
const SpacedRepetition = require('../models/SpacedRepetition');

/**
 * GET /api/dashboard
 * Returns user dashboard data: accuracy, weak topics, streak, recent activity
 */
exports.getDashboard = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId);

    // ─── Get recent attempts (last 7 days) ───
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const recentAttempts = await Attempt.find({
      userId,
      createdAt: { $gte: weekAgo },
    }).sort({ createdAt: -1 });

    // ─── Calculate weekly activity (per day) ───
    const weeklyActivity = [];
    const dayNames = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      date.setHours(0, 0, 0, 0);
      const nextDay = new Date(date);
      nextDay.setDate(nextDay.getDate() + 1);

      const dayAttempts = recentAttempts.filter(a =>
        a.createdAt >= date && a.createdAt < nextDay
      );
      const total = dayAttempts.length;
      const correct = dayAttempts.filter(a => a.correct).length;

      weeklyActivity.push({
        day: dayNames[date.getDay()],
        total: Math.min(total * 10, 100), // scale to percentage
        filled: total > 0 ? Math.round((correct / total) * 100) : 0,
      });
    }

    // ─── Weakness Detection: analyze last 20 attempts ───
    const last20 = await Attempt.find({ userId })
      .sort({ createdAt: -1 })
      .limit(20);

    const topicStats = {};
    last20.forEach(a => {
      if (!topicStats[a.topic]) {
        topicStats[a.topic] = { total: 0, correct: 0 };
      }
      topicStats[a.topic].total++;
      if (a.correct) topicStats[a.topic].correct++;
    });

    const weakTopics = Object.entries(topicStats)
      .map(([topic, stats]) => ({
        topic,
        accuracy: Math.round((stats.correct / stats.total) * 100),
        attempts: stats.total,
        description: `Concept clarity score: ${Math.round((stats.correct / stats.total) * 100)}%`,
      }))
      .filter(t => t.accuracy < 60)
      .sort((a, b) => a.accuracy - b.accuracy)
      .slice(0, 5);

    // ─── Topics due for review (Spaced Repetition) ───
    const dueReviews = await SpacedRepetition.find({
      userId,
      nextReview: { $lte: new Date() },
    }).limit(5);

    // ─── AI Suggestions ───
    const suggestions = [];
    if (dueReviews.length > 0) {
      suggestions.push({
        icon: 'auto_fix_high',
        iconColor: 'text-tertiary',
        title: `Review "${dueReviews[0].topic}" for 15 mins`,
        desc: 'Your retention for this topic is dropping. A quick review will boost your score.',
      });
    }
    if (weakTopics.length > 0) {
      suggestions.push({
        icon: 'smart_toy',
        iconColor: 'text-secondary',
        title: `Practice: ${weakTopics[0].topic}`,
        desc: `Your accuracy is ${weakTopics[0].accuracy}%. Targeted practice recommended.`,
      });
    }
    suggestions.push({
      icon: 'lightbulb',
      iconColor: 'text-primary',
      title: 'Explore new modules',
      desc: 'Based on your progress, you may be ready for advanced topics.',
    });

    res.json({
      user: {
        name: user.name,
        streak: user.streak,
        progress: user.progress,
      },
      weeklyActivity,
      weakTopics,
      suggestions,
      recentAttempts: recentAttempts.slice(0, 10).map(a => ({
        topic: a.topic,
        correct: a.correct,
        difficulty: a.difficulty,
        date: a.createdAt,
      })),
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ error: 'Failed to load dashboard.' });
  }
};

/**
 * GET /api/analytics
 * Returns accuracy graph data, topic mastery
 */
exports.getAnalytics = async (req, res) => {
  try {
    const userId = req.userId;

    // ─── Accuracy over time (last 30 days, grouped by day) ───
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const attempts = await Attempt.find({
      userId,
      createdAt: { $gte: thirtyDaysAgo },
    }).sort({ createdAt: 1 });

    const dailyAccuracy = {};
    attempts.forEach(a => {
      const day = a.createdAt.toISOString().split('T')[0];
      if (!dailyAccuracy[day]) dailyAccuracy[day] = { total: 0, correct: 0 };
      dailyAccuracy[day].total++;
      if (a.correct) dailyAccuracy[day].correct++;
    });

    const accuracyGraph = Object.entries(dailyAccuracy).map(([date, stats]) => ({
      date,
      accuracy: Math.round((stats.correct / stats.total) * 100),
      attempts: stats.total,
    }));

    // ─── Topic mastery ───
    const allAttempts = await Attempt.find({ userId });
    const topicMap = {};
    allAttempts.forEach(a => {
      if (!topicMap[a.topic]) topicMap[a.topic] = { total: 0, correct: 0 };
      topicMap[a.topic].total++;
      if (a.correct) topicMap[a.topic].correct++;
    });

    const topicMastery = Object.entries(topicMap).map(([topic, stats]) => ({
      topic,
      mastery: Math.round((stats.correct / stats.total) * 100),
      totalAttempts: stats.total,
    })).sort((a, b) => b.mastery - a.mastery);

    res.json({ accuracyGraph, topicMastery });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ error: 'Failed to load analytics.' });
  }
};
