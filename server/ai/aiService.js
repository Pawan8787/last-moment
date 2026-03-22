const { GoogleGenerativeAI } = require('@google/generative-ai');

// ─── Initialize Gemini client ───
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Generate embedding vector for a text string
 * Uses Gemini's text-embedding-004 model
 */
async function generateEmbedding(text) {
  try {
    const model = genAI.getGenerativeModel({ model: 'text-embedding-004' });
    const result = await model.embedContent(text);
    return result.embedding.values;
  } catch (error) {
    console.error('Embedding generation error:', error.message);
    // Return a zero vector as fallback for MVP
    return new Array(768).fill(0); // Gemini embeddings are 768-dim
  }
}

/**
 * Call Gemini with messages
 * Supports model selection for multi-LLM routing
 */
async function callGPT(messages, options = {}) {
  const {
    model: modelName = 'gemini-2.0-flash',
    temperature = 0.7,
    maxTokens = 1024,
  } = options;

  try {
    const model = genAI.getGenerativeModel({
      model: modelName,
      generationConfig: {
        temperature,
        maxOutputTokens: maxTokens,
      },
    });

    // Convert OpenAI-style messages to Gemini format
    const systemInstruction = messages
      .filter(m => m.role === 'system')
      .map(m => m.content)
      .join('\n');

    const chatMessages = messages
      .filter(m => m.role !== 'system')
      .map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      }));

    // Use chat for multi-turn, or generateContent for single-turn
    if (chatMessages.length <= 1) {
      const prompt = systemInstruction
        ? `${systemInstruction}\n\n${chatMessages[0]?.parts[0]?.text || ''}`
        : chatMessages[0]?.parts[0]?.text || '';

      const result = await model.generateContent(prompt);
      return result.response.text();
    }

    // Multi-turn chat
    const chat = model.startChat({
      history: chatMessages.slice(0, -1),
      ...(systemInstruction && { systemInstruction }),
    });

    const lastMsg = chatMessages[chatMessages.length - 1].parts[0].text;
    const result = await chat.sendMessage(lastMsg);
    return result.response.text();
  } catch (error) {
    console.error(`Gemini call error (${modelName}):`, error.message);

    // ─── Fallback: try lighter model ───
    if (modelName === 'gemini-2.0-flash') {
      console.log('Falling back to gemini-1.5-flash...');
      try {
        const fallbackModel = genAI.getGenerativeModel({
          model: 'gemini-1.5-flash',
          generationConfig: { temperature, maxOutputTokens: maxTokens },
        });

        const prompt = messages.map(m => m.content).join('\n\n');
        const result = await fallbackModel.generateContent(prompt);
        return result.response.text();
      } catch (fallbackError) {
        console.error('Fallback also failed:', fallbackError.message);
      }
    }

    return 'I apologize, but I\'m unable to process your request right now. Please try again later.';
  }
}

/**
 * Multi-LLM Router
 * Routes to appropriate Gemini model based on query complexity
 */
async function routeToLLM(messages, complexity = 'auto') {
  let model = 'gemini-1.5-flash'; // default fast/cheap model

  if (complexity === 'auto') {
    const lastMessage = messages[messages.length - 1]?.content || '';
    const isComplex = lastMessage.length > 200 ||
      /explain|derive|prove|analyze|compare|implement/i.test(lastMessage) ||
      messages.length > 4;
    model = isComplex ? 'gemini-2.0-flash' : 'gemini-1.5-flash';
  } else if (complexity === 'high') {
    model = 'gemini-2.0-flash';
  }

  return callGPT(messages, { model });
}

/**
 * Summarize a lecture transcript
 */
async function summarizeLecture(transcript) {
  const messages = [
    {
      role: 'system',
      content: 'You are an expert academic summarizer. Create concise, educational summaries.',
    },
    {
      role: 'user',
      content: `Summarize this lecture transcript into key points, important formulas, and core concepts:\n\n${transcript}`,
    },
  ];
  return callGPT(messages, { model: 'gemini-2.0-flash', temperature: 0.3 });
}

/**
 * Generate quiz questions from text content
 */
async function generateQuiz(text, numQuestions = 3, difficulty = 3) {
  const difficultyLabel = ['very easy', 'easy', 'medium', 'hard', 'very hard'][difficulty - 1];
  const messages = [
    {
      role: 'system',
      content: `You are an expert quiz generator. Generate exactly ${numQuestions} multiple choice questions. 
      Return as JSON array with format: [{"questionText": "...", "options": [{"letter": "A", "text": "..."}, ...], "correctAnswer": "B", "explanation": "..."}]`,
    },
    {
      role: 'user',
      content: `Generate ${numQuestions} ${difficultyLabel} difficulty questions from this text:\n\n${text}`,
    },
  ];
  const result = await callGPT(messages, { model: 'gemini-2.0-flash', temperature: 0.5 });

  try {
    const jsonMatch = result.match(/\[[\s\S]*\]/);
    if (jsonMatch) return JSON.parse(jsonMatch[0]);
  } catch (e) {
    console.error('Quiz generation parse error:', e.message);
  }
  return [];
}

/**
 * Calculate cosine similarity between two vectors
 */
function cosineSimilarity(vecA, vecB) {
  if (!vecA.length || !vecB.length || vecA.length !== vecB.length) return 0;
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  const denominator = Math.sqrt(normA) * Math.sqrt(normB);
  return denominator === 0 ? 0 : dotProduct / denominator;
}

/**
 * Query vector DB (in-memory cosine similarity search)
 * Returns top-k most similar document chunks
 */
async function queryVectorDB(queryEmbedding, chunks, topK = 3) {
  const scored = chunks
    .filter(chunk => chunk.embedding && chunk.embedding.length > 0)
    .map(chunk => ({
      ...chunk,
      score: cosineSimilarity(queryEmbedding, chunk.embedding),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);

  return scored;
}

/**
 * RAG Query — full pipeline
 * 1. Embed query
 * 2. Find similar chunks
 * 3. Generate answer with context
 */
async function ragQuery(query, chunks) {
  const queryEmbedding = await generateEmbedding(query);
  const topChunks = await queryVectorDB(queryEmbedding, chunks, 3);
  const context = topChunks.map(c => c.text).join('\n\n---\n\n');

  const messages = [
    {
      role: 'system',
      content: 'You are a helpful academic assistant. Answer ONLY using the provided context. If the context does not contain enough information, say so clearly.',
    },
    {
      role: 'user',
      content: `Context:\n${context}\n\n---\n\nQuestion: ${query}\n\nAnswer using ONLY the context above:`,
    },
  ];

  const answer = await callGPT(messages, { model: 'gemini-2.0-flash', temperature: 0.3 });
  return {
    answer,
    sources: topChunks.map(c => ({ text: c.text.substring(0, 200), score: c.score })),
  };
}

module.exports = {
  generateEmbedding,
  callGPT,
  routeToLLM,
  summarizeLecture,
  generateQuiz,
  cosineSimilarity,
  queryVectorDB,
  ragQuery,
};
