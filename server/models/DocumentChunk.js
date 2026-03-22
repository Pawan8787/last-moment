const mongoose = require('mongoose');

// ─── In-memory vector store for RAG pipeline ───
const documentChunkSchema = new mongoose.Schema({
  sourceType: {
    type: String,
    enum: ['pdf', 'lecture', 'notes'],
    default: 'pdf',
  },
  sourceId: {
    type: String, // reference to the original document
    default: '',
  },
  fileName: {
    type: String,
    default: '',
  },
  chunkIndex: {
    type: Number,
    default: 0,
  },
  text: {
    type: String,
    required: true,
  },
  embedding: {
    type: [Number], // vector from OpenAI embeddings
    default: [],
  },
  metadata: {
    page: Number,
    section: String,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('DocumentChunk', documentChunkSchema);
