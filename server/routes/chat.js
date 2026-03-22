const express = require('express');
const router = express.Router();
const { chat, getChatHistory, getChat } = require('../controllers/chatController');
const auth = require('../middleware/auth');

router.post('/', auth, chat);
router.get('/history', auth, getChatHistory);
router.get('/:id', auth, getChat);

module.exports = router;
