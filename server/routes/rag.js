const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { uploadPDF, ragQueryEndpoint } = require('../controllers/ragController');
const auth = require('../middleware/auth');

// ─── Multer config for PDF uploads ───
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '..', 'uploads')),
  filename: (req, file, cb) => cb(null, `pdf_${Date.now()}${path.extname(file.originalname)}`),
});
const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
  fileFilter: (req, file, cb) => {
    cb(file.mimetype === 'application/pdf' ? null : new Error('Only PDFs allowed.'), file.mimetype === 'application/pdf');
  },
});

router.post('/upload/pdf', auth, upload.single('pdf'), uploadPDF);
router.post('/rag/query', auth, ragQueryEndpoint);

module.exports = router;
