const Question = require('../models/Question');
const Attempt = require('../models/Attempt');
const User = require('../models/User');
const SpacedRepetition = require('../models/SpacedRepetition');

/**
 * GET /api/questions
 * Get adaptive questions based on user's current difficulty
 */
exports.getQuestions = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    const { topic, count = 5 } = req.query;

    const query = {
      difficulty: {
        $gte: Math.max(1, user.currentDifficulty - 1),
        $lte: Math.min(5, user.currentDifficulty + 1),
      },
    };
    if (topic) query.topic = topic;

    const questions = await Question.aggregate([
      { $match: query },
      { $sample: { size: parseInt(count) } },
    ]);

    // Don't send correct answers to client
    const sanitized = questions.map(q => ({
      _id: q._id,
      topic: q.topic,
      subtopic: q.subtopic,
      difficulty: q.difficulty,
      questionText: q.questionText,
      options: q.options,
      tags: q.tags,
    }));

    res.json({
      questions: sanitized,
      currentDifficulty: user.currentDifficulty,
      totalAvailable: await Question.countDocuments(query),
    });
  } catch (error) {
    console.error('Get questions error:', error);
    res.status(500).json({ error: 'Failed to load questions.' });
  }
};

/**
 * POST /api/submit
 * Submit an answer and apply adaptive logic + spaced repetition
 */
exports.submitAnswer = async (req, res) => {
  try {
    const { questionId, selectedAnswer, timeTaken } = req.body;
    const userId = req.userId;

    // Get the question
    const question = await Question.findById(questionId);
    if (!question) {
      return res.status(404).json({ error: 'Question not found.' });
    }

    const correct = selectedAnswer === question.correctAnswer;

    // ─── Store attempt ───
    await Attempt.create({
      userId,
      questionId,
      topic: question.topic,
      selectedAnswer,
      correct,
      difficulty: question.difficulty,
      timeTaken: timeTaken || 0,
    });

    // ─── Update user stats ───
    const user = await User.findById(userId);
    user.progress.totalAttempts += 1;
    if (correct) user.progress.correctAttempts += 1;
    user.progress.overallAccuracy = Math.round(
      (user.progress.correctAttempts / user.progress.totalAttempts) * 100
    );

    // ─── Adaptive difficulty adjustment ───
    // Check accuracy for last 10 attempts at this topic
    const recentTopicAttempts = await Attempt.find({
      userId,
      topic: question.topic,
    }).sort({ createdAt: -1 }).limit(10);

    const topicCorrect = recentTopicAttempts.filter(a => a.correct).length;
    const topicAccuracy = recentTopicAttempts.length > 0
      ? (topicCorrect / recentTopicAttempts.length) * 100
      : 50;

    if (topicAccuracy > 80 && user.currentDifficulty < 5) {
      user.currentDifficulty += 1;
    } else if (topicAccuracy < 50 && user.currentDifficulty > 1) {
      user.currentDifficulty -= 1;
    }

    // ─── Update topic mastery ───
    user.topicMastery.set(question.topic, Math.round(topicAccuracy));

    // ─── Update streak ───
    user.updateStreak();
    await user.save();

    // ─── Spaced Repetition update ───
    let sr = await SpacedRepetition.findOne({ userId, topic: question.topic });
    if (!sr) {
      sr = new SpacedRepetition({ userId, topic: question.topic });
    }
    sr.updateSchedule(correct ? 4 : 1); // quality 4 = correct, 1 = wrong
    await sr.save();

    res.json({
      correct,
      correctAnswer: question.correctAnswer,
      explanation: question.explanation,
      newDifficulty: user.currentDifficulty,
      topicAccuracy: Math.round(topicAccuracy),
      streak: user.streak,
    });
  } catch (error) {
    console.error('Submit answer error:', error);
    res.status(500).json({ error: 'Failed to submit answer.' });
  }
};

/**
 * GET /api/weakness
 * Get weak topics for the user
 */
exports.getWeakTopics = async (req, res) => {
  try {
    const userId = req.userId;

    const last20 = await Attempt.find({ userId })
      .sort({ createdAt: -1 })
      .limit(20);

    const topicStats = {};
    last20.forEach(a => {
      if (!topicStats[a.topic]) topicStats[a.topic] = { total: 0, correct: 0 };
      topicStats[a.topic].total++;
      if (a.correct) topicStats[a.topic].correct++;
    });

    const weakTopics = Object.entries(topicStats)
      .map(([topic, stats]) => ({
        topic,
        accuracy: Math.round((stats.correct / stats.total) * 100),
        attempts: stats.total,
      }))
      .filter(t => t.accuracy < 60)
      .sort((a, b) => a.accuracy - b.accuracy);

    res.json({ weakTopics });
  } catch (error) {
    res.status(500).json({ error: 'Failed to analyze weaknesses.' });
  }
};
