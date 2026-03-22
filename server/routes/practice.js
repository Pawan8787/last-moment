const express = require('express');
const router = express.Router();
const { getQuestions, submitAnswer, getWeakTopics } = require('../controllers/practiceController');
const auth = require('../middleware/auth');

router.get('/questions', auth, getQuestions);
router.post('/submit', auth, submitAnswer);
router.get('/weakness', auth, getWeakTopics);

module.exports = router;
