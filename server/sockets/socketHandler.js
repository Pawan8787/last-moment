const { callGPT } = require('../ai/aiService');

/**
 * Socket.io handler for live class system
 * Manages rooms, real-time chat, raise-hand, and AI auto-response
 */
module.exports = function setupSockets(io) {
  // ─── Track rooms and participants ───
  const rooms = new Map(); // classId -> { participants: Set, unansweredQuestions: [] }

  io.on('connection', (socket) => {
    console.log(`🔌 Socket connected: ${socket.id}`);

    // ─── Join Room ───
    socket.on('join-room', ({ classId, userName }) => {
      socket.join(classId);

      if (!rooms.has(classId)) {
        rooms.set(classId, { participants: new Set(), unansweredQuestions: [] });
      }
      const room = rooms.get(classId);
      room.participants.add({ socketId: socket.id, userName });

      // Notify room
      io.to(classId).emit('user-joined', {
        userName,
        participantCount: room.participants.size,
      });

      console.log(`👤 ${userName} joined room ${classId} (${room.participants.size} users)`);
    });

    // ─── Leave Room ───
    socket.on('leave-room', ({ classId, userName }) => {
      socket.leave(classId);

      const room = rooms.get(classId);
      if (room) {
        room.participants.forEach(p => {
          if (p.socketId === socket.id) room.participants.delete(p);
        });

        io.to(classId).emit('user-left', {
          userName,
          participantCount: room.participants.size,
        });
      }
    });

    // ─── Send Message ───
    socket.on('send-message', async ({ classId, userName, message, isQuestion }) => {
      const msgData = {
        id: Date.now().toString(),
        userName,
        message,
        isQuestion: isQuestion || false,
        timestamp: new Date().toISOString(),
        type: 'user',
      };

      // Broadcast to room
      io.to(classId).emit('receive-message', msgData);

      // ─── Track unanswered questions for AI auto-response ───
      if (isQuestion) {
        const room = rooms.get(classId);
        if (room) {
          const questionEntry = {
            ...msgData,
            answeredByTeacher: false,
            timer: null,
          };

          // Set a 30-second timer for AI auto-response
          questionEntry.timer = setTimeout(async () => {
            if (!questionEntry.answeredByTeacher) {
              try {
                const aiResponse = await callGPT([
                  {
                    role: 'system',
                    content: 'You are NeuroLearn AI Assistant in a live class. Give a brief, helpful answer to the student\'s question. Keep it under 100 words.',
                  },
                  { role: 'user', content: message },
                ], { model: 'gemini-1.5-flash', maxTokens: 200 });

                io.to(classId).emit('receive-message', {
                  id: Date.now().toString(),
                  userName: 'Neuro Assistant',
                  message: aiResponse,
                  timestamp: new Date().toISOString(),
                  type: 'ai',
                  isAI: true,
                });
              } catch (err) {
                console.error('AI auto-response error:', err.message);
              }
            }
          }, 30000); // 30 seconds

          room.unansweredQuestions.push(questionEntry);
        }
      }
    });

    // ─── Teacher answers (marks question as answered) ───
    socket.on('teacher-answer', ({ classId, questionId }) => {
      const room = rooms.get(classId);
      if (room) {
        const q = room.unansweredQuestions.find(qa => qa.id === questionId);
        if (q) {
          q.answeredByTeacher = true;
          if (q.timer) clearTimeout(q.timer);
        }
      }
    });

    // ─── Raise Hand ───
    socket.on('raise-hand', ({ classId, userName }) => {
      io.to(classId).emit('hand-raised', {
        userName,
        timestamp: new Date().toISOString(),
      });
    });

    // ─── Poll ───
    socket.on('create-poll', ({ classId, question, options }) => {
      io.to(classId).emit('new-poll', {
        id: Date.now().toString(),
        question,
        options,
        votes: {},
      });
    });

    socket.on('vote-poll', ({ classId, pollId, option, userName }) => {
      io.to(classId).emit('poll-vote', { pollId, option, userName });
    });

    // ─── Disconnect ───
    socket.on('disconnect', () => {
      // Clean up from all rooms
      rooms.forEach((room, classId) => {
        room.participants.forEach(p => {
          if (p.socketId === socket.id) {
            room.participants.delete(p);
            io.to(classId).emit('user-left', {
              userName: p.userName,
              participantCount: room.participants.size,
            });
          }
        });
      });
      console.log(`🔌 Socket disconnected: ${socket.id}`);
    });
  });
};
