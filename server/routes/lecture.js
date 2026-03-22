const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { uploadLecture, getLectures, getLecture } = require('../controllers/lectureController');
const auth = require('../middleware/auth');

// ─── Multer config for video uploads ───
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '..', 'uploads')),
  filename: (req, file, cb) => cb(null, `lecture_${Date.now()}${path.extname(file.originalname)}`),
});
const upload = multer({
  storage,
  limits: { fileSize: 500 * 1024 * 1024 }, // 500MB
  fileFilter: (req, file, cb) => {
    const allowed = /mp4|mkv|webm|avi|mov/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    cb(ext ? null : new Error('Only video files are allowed.'), ext);
  },
});

router.post('/upload', auth, upload.single('video'), uploadLecture);
router.get('/', auth, getLectures);
router.get('/:id', auth, getLecture);

module.exports = router;
