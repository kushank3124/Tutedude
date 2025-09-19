const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: [
        "'self'",
        "'unsafe-inline'",
        "'unsafe-eval'",
        "'wasm-unsafe-eval'",
        "https://cdn.jsdelivr.net",
        "https://cdnjs.cloudflare.com"
      ],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: [
        "'self'",
        "ws:",
        "wss:",
        "https://cdn.jsdelivr.net",
        "https://storage.googleapis.com",
        "https://tfhub.dev"
      ],
      fontSrc: ["'self'", "https:", "data:"],
      objectSrc: ["'none'"],
      mediaSrc: ["'self'", "blob:"],
      workerSrc: ["'self'", "blob:"],
      frameSrc: ["'none'"]
    }
  }
}));
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/proctoring', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Import models and utilities
const Session = require('./server/models/Session');
const Event = require('./server/models/Event');
const ReportGenerator = require('./server/utils/reportGenerator');

const reportGenerator = new ReportGenerator();

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Silence favicon 404s
app.get('/favicon.ico', (req, res) => res.status(204).end());

app.get('/test', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'test.html'));
});

app.get('/api/sessions', async (req, res) => {
  try {
    const sessions = await Session.find().sort({ createdAt: -1 });
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/sessions', async (req, res) => {
  try {
    const { candidateName, interviewerName } = req.body;
    const session = new Session({
      candidateName,
      interviewerName,
      startTime: new Date(),
      status: 'active'
    });
    await session.save();
    res.json(session);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/sessions/:id', async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);
    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }
    res.json(session);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/sessions/:id/events', async (req, res) => {
  try {
    const events = await Event.find({ sessionId: req.params.id }).sort({ timestamp: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/reports/:id', async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);
    const events = await Event.find({ sessionId: req.params.id });
    
    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }

    const report = generateProctoringReport(session, events);
    res.json(report);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/reports/:id/download/:format', async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);
    const events = await Event.find({ sessionId: req.params.id });
    
    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }

    const format = req.params.format.toLowerCase();
    let result;

    if (format === 'pdf') {
      result = await reportGenerator.generatePDFReport(session, events);
    } else if (format === 'csv') {
      result = reportGenerator.generateCSVReport(session, events);
    } else {
      return res.status(400).json({ error: 'Invalid format. Use pdf or csv' });
    }

    res.download(result.filepath, result.filename);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Socket.io for real-time communication
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join-session', (sessionId) => {
    socket.join(sessionId);
    console.log(`User ${socket.id} joined session ${sessionId}`);
  });

  socket.on('detection-event', async (data) => {
    try {
      const event = new Event({
        sessionId: data.sessionId,
        type: data.type,
        severity: data.severity,
        description: data.description,
        timestamp: new Date(),
        metadata: data.metadata
      });
      await event.save();
      
      // Broadcast to other clients in the session (avoid echoing back to sender)
      socket.to(data.sessionId).emit('new-event', event);
    } catch (error) {
      console.error('Error saving event:', error);
    }
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Helper function to generate proctoring report
function generateProctoringReport(session, events) {
  const focusLossEvents = events.filter(e => e.type === 'focus_loss');
  const objectDetectionEvents = events.filter(e => e.type === 'object_detection');
  const multipleFacesEvents = events.filter(e => e.type === 'multiple_faces');
  const absenceEvents = events.filter(e => e.type === 'absence');

  const totalDuration = session.endTime ? 
    (session.endTime - session.startTime) / 1000 / 60 : 
    (new Date() - session.startTime) / 1000 / 60;

  // Calculate integrity score with breakdown
  const deductionsBreakdown = {
    focusLoss: focusLossEvents.length * 2,
    objectDetection: objectDetectionEvents.length * 5,
    multipleFaces: multipleFacesEvents.length * 10,
    absence: absenceEvents.length * 15
  };
  const totalDeductions = Object.values(deductionsBreakdown).reduce((a, b) => a + b, 0);
  const integrityScore = Math.max(0, 100 - totalDeductions);

  // Suspicious events summary
  const suspiciousEvents = [
    ...multipleFacesEvents.map(e => ({ type: e.type, description: e.description, timestamp: e.timestamp, metadata: e.metadata })),
    ...absenceEvents.map(e => ({ type: e.type, description: e.description, timestamp: e.timestamp, metadata: e.metadata })),
    ...objectDetectionEvents.map(e => ({ type: e.type, description: e.description, timestamp: e.timestamp, metadata: e.metadata }))
  ].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

  return {
    sessionId: session._id,
    candidateName: session.candidateName,
    interviewerName: session.interviewerName,
    startTime: session.startTime,
    endTime: session.endTime,
    duration: totalDuration,
    totalEvents: events.length,
    focusLossCount: focusLossEvents.length,
    objectDetectionCount: objectDetectionEvents.length,
    multipleFacesCount: multipleFacesEvents.length,
    absenceCount: absenceEvents.length,
    integrityScore,
    totalDeductions,
    deductions: deductionsBreakdown,
    suspiciousEvents,
    events: events,
    reportGeneratedAt: new Date()
  };
}

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
