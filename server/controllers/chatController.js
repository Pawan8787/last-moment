const ChatHistory = require('../models/ChatHistory');
const { routeToLLM, callGPT } = require('../ai/aiService');

/**
 * POST /api/chat
 * AI doubt solver with multi-turn memory
 */
exports.chat = async (req, res) => {
  try {
    const { message, chatId, model, context } = req.body;
    const userId = req.userId;

    if (!message) {
      return res.status(400).json({ error: 'Message is required.' });
    }

    // ─── Load or create chat history ───
    let chatHistory;
    if (chatId) {
      chatHistory = await ChatHistory.findOne({ _id: chatId, userId });
    }
    if (!chatHistory) {
      chatHistory = new ChatHistory({
        userId,
        title: message.substring(0, 50),
        model: model || 'gemini-2.0-flash',
      });
    }

    // ─── Build messages array for GPT ───
    const systemMessage = {
      role: 'system',
      content: `You are NeuroLearn AI, an expert academic tutor. Explain concepts step by step for students. 
Be concise but thorough. Use examples when helpful. If code is involved, provide clean, commented snippets.
${context ? `\nAdditional context:\n${context}` : ''}`,
    };

    // Get conversation history (limit to last 10 messages for context window)
    const historyMessages = chatHistory.messages
      .slice(-10)
      .map(m => ({ role: m.role, content: m.content }));

    const messages = [
      systemMessage,
      ...historyMessages,
      { role: 'user', content: message },
    ];

    // ─── Route to appropriate LLM ───
    const aiResponse = await routeToLLM(messages, model === 'gemini-2.0-flash' ? 'high' : 'auto');

    // ─── Store messages ───
    chatHistory.messages.push(
      { role: 'user', content: message },
      { role: 'assistant', content: aiResponse }
    );

    // Auto-detect subject from first message
    if (chatHistory.messages.length <= 2) {
      const subjectDetect = await callGPT([
        { role: 'system', content: 'Classify this question into a single academic subject (e.g., "Quantum Physics", "Computer Science", "Mathematics"). Reply with ONLY the subject name.' },
        { role: 'user', content: message },
      ], { model: 'gemini-1.5-flash', maxTokens: 20 });
      chatHistory.subject = subjectDetect.trim();
    }

    await chatHistory.save();

    res.json({
      response: aiResponse,
      chatId: chatHistory._id,
      subject: chatHistory.subject,
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Failed to process chat.' });
  }
};

/**
 * GET /api/chat/history
 * Get all chat threads for user
 */
exports.getChatHistory = async (req, res) => {
  try {
    const chats = await ChatHistory.find({ userId: req.userId })
      .select('title subject model createdAt updatedAt')
      .sort({ updatedAt: -1 })
      .limit(20);

    res.json({ chats });
  } catch (error) {
    res.status(500).json({ error: 'Failed to load chat history.' });
  }
};

/**
 * GET /api/chat/:id
 * Get a specific chat thread
 */
exports.getChat = async (req, res) => {
  try {
    const chat = await ChatHistory.findOne({
      _id: req.params.id,
      userId: req.userId,
    });
    if (!chat) return res.status(404).json({ error: 'Chat not found.' });
    res.json({ chat });
  } catch (error) {
    res.status(500).json({ error: 'Failed to load chat.' });
  }
};
