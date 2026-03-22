const Lecture = require('../models/Lecture');
const { summarizeLecture, generateEmbedding } = require('../ai/aiService');

/**
 * POST /api/lecture/upload
 * Upload a new lecture (video metadata + transcript)
 */
exports.uploadLecture = async (req, res) => {
  try {
    const { title, module, description, instructor, transcript, duration } = req.body;

    const lecture = await Lecture.create({
      title,
      module: module || '',
      description: description || '',
      instructor: instructor || 'Dr. Aris Thorne',
      transcript: transcript || '',
      duration: duration || 0,
      videoUrl: req.file ? `/uploads/${req.file.filename}` : '',
    });

    // ─── If transcript provided, generate AI content ───
    if (transcript && transcript.length > 100) {
      try {
        // Generate summary
        const summary = await summarizeLecture(transcript);
        lecture.summary = summary;

        // ─── Chunk transcript for RAG ───
        const chunks = chunkText(transcript, 500);
        const embeddedChunks = [];
        for (let i = 0; i < chunks.length; i++) {
          const embedding = await generateEmbedding(chunks[i]);
          embeddedChunks.push({
            text: chunks[i],
            embedding,
            startTime: Math.round((i / chunks.length) * (duration || 2700)),
          });
        }
        lecture.chunks = embeddedChunks;
        await lecture.save();
      } catch (aiError) {
        console.error('AI processing error:', aiError.message);
        // Save without AI content — non-blocking
        await lecture.save();
      }
    }

    res.status(201).json({ message: 'Lecture uploaded.', lecture });
  } catch (error) {
    console.error('Lecture upload error:', error);
    res.status(500).json({ error: 'Failed to upload lecture.' });
  }
};

/**
 * GET /api/lectures
 * Get all lectures
 */
exports.getLectures = async (req, res) => {
  try {
    const lectures = await Lecture.find()
      .select('-chunks -transcript')
      .sort({ createdAt: -1 });
    res.json({ lectures });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch lectures.' });
  }
};

/**
 * GET /api/lecture/:id
 * Get a single lecture with full details
 */
exports.getLecture = async (req, res) => {
  try {
    const lecture = await Lecture.findById(req.params.id);
    if (!lecture) {
      return res.status(404).json({ error: 'Lecture not found.' });
    }

    // Increment view count
    lecture.viewCount += 1;
    await lecture.save();

    res.json({ lecture });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch lecture.' });
  }
};

/**
 * Utility: Split text into chunks of ~tokenCount words
 */
function chunkText(text, tokenCount = 500) {
  const words = text.split(/\s+/);
  const chunks = [];
  for (let i = 0; i < words.length; i += tokenCount) {
    chunks.push(words.slice(i, i + tokenCount).join(' '));
  }
  return chunks;
}
