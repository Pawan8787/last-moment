require('dotenv').config();
const express = require('express');
const http = require('http');
const mongoose = require('mongoose');
const cors = require('cors');
const { Server } = require('socket.io');
const path = require('path');
const fs = require('fs');

// Routes
const authRoutes = require('./routes/auth');
const dashboardRoutes = require('./routes/dashboard');
const lectureRoutes = require('./routes/lecture');
const practiceRoutes = require('./routes/practice');
const chatRoutes = require('./routes/chat');
const ragRoutes = require('./routes/rag');

// Socket
const setupSockets = require('./sockets/socketHandler');

const app = express();
const server = http.createServer(app);

// ✅ FIXED CORS (IMPORTANT)
const CLIENT_URLS = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175'
];

// Socket.io
const io = new Server(server, {
  cors: {
    origin: CLIENT_URLS,
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

// Middleware
app.use(cors({
  origin: CLIENT_URLS,
  credentials: true,
}));

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Uploads folder
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
app.use('/uploads', express.static(uploadsDir));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/lecture', lectureRoutes);
app.use('/api/lectures', lectureRoutes);
app.use('/api/practice', practiceRoutes);
app.use('/api/questions', practiceRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api', ragRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('🔥 Server error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
  });
});

// 404
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.path} not found` });
});

// Socket setup
setupSockets(io);

// Mongo + Server
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/neurolearn';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('📦 MongoDB connected');

    server.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB error:', err.message);
    process.exit(1);
  });

module.exports = { app, server, io };