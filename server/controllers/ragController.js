const pdfParse = require('pdf-parse');
const fs = require('fs');
const DocumentChunk = require('../models/DocumentChunk');
const { generateEmbedding, ragQuery } = require('../ai/aiService');

/**
 * POST /api/upload/pdf
 * Upload PDF, chunk it, generate embeddings, store in vector DB
 */
exports.uploadPDF = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No PDF file uploaded.' });
    }

    // ─── Step 1: Parse PDF ───
    const pdfBuffer = fs.readFileSync(req.file.path);
    const pdfData = await pdfParse(pdfBuffer);
    const text = pdfData.text;

    if (!text || text.length < 50) {
      return res.status(400).json({ error: 'PDF has insufficient text content.' });
    }

    // ─── Step 2: Chunk text (~500 tokens per chunk) ───
    const chunks = chunkText(text, 500);
    console.log(`PDF "${req.file.originalname}": ${chunks.length} chunks created`);

    // ─── Step 3: Generate embeddings and store ───
    const storedChunks = [];
    for (let i = 0; i < chunks.length; i++) {
      const embedding = await generateEmbedding(chunks[i]);

      const docChunk = await DocumentChunk.create({
        sourceType: 'pdf',
        sourceId: req.file.filename,
        fileName: req.file.originalname,
        chunkIndex: i,
        text: chunks[i],
        embedding,
        metadata: { page: Math.floor(i / 2) + 1 },
      });

      storedChunks.push({
        id: docChunk._id,
        chunkIndex: i,
        preview: chunks[i].substring(0, 100) + '...',
      });
    }

    // Clean up uploaded file
    fs.unlinkSync(req.file.path);

    res.status(201).json({
      message: `PDF processed: ${chunks.length} chunks embedded.`,
      fileName: req.file.originalname,
      totalChunks: chunks.length,
      chunks: storedChunks,
    });
  } catch (error) {
    console.error('PDF upload error:', error);
    res.status(500).json({ error: 'Failed to process PDF.' });
  }
};

/**
 * POST /api/rag/query
 * Query the RAG pipeline
 */
exports.ragQueryEndpoint = async (req, res) => {
  try {
    const { query, sourceId } = req.body;

    if (!query) {
      return res.status(400).json({ error: 'Query is required.' });
    }

    // ─── Get all stored chunks (or filter by source) ───
    const filter = sourceId ? { sourceId } : {};
    const chunks = await DocumentChunk.find(filter).lean();

    if (chunks.length === 0) {
      return res.status(400).json({
        error: 'No documents available. Please upload a PDF first.',
      });
    }

    // ─── Run RAG pipeline ───
    const result = await ragQuery(query, chunks);

    res.json({
      answer: result.answer,
      sources: result.sources,
      totalChunksSearched: chunks.length,
    });
  } catch (error) {
    console.error('RAG query error:', error);
    res.status(500).json({ error: 'Failed to process query.' });
  }
};

/**
 * Utility: Split text into chunks
 */
function chunkText(text, tokenCount = 500) {
  const words = text.split(/\s+/).filter(w => w.length > 0);
  const chunks = [];
  for (let i = 0; i < words.length; i += tokenCount) {
    const chunk = words.slice(i, i + tokenCount).join(' ');
    if (chunk.length > 20) { // Skip tiny fragments
      chunks.push(chunk);
    }
  }
  return chunks;
}
