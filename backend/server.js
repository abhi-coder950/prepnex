const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const connectDB = require('./config/db');

// Load environment variables (supports running from root or backend dir)
dotenv.config({ path: path.join(__dirname, '.env') });
dotenv.config(); // fallback to current working directory

// Initialize DB (non-blocking — server stays up for mock mode if MongoDB is unavailable)
connectDB().catch(() => {});

// Ensure upload directories exist
const uploadsDir = path.join(__dirname, 'uploads');
const profilePhotosDir = path.join(uploadsDir, 'profile-photos');
const resumesDir = path.join(uploadsDir, 'resumes');
[uploadsDir, profilePhotosDir, resumesDir].forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

const app = express();

// Middlewares
app.use(cors({
  origin: true,
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve profile photos publicly so user avatars render across the UI
app.use('/uploads/profile-photos', express.static(path.join(__dirname, 'uploads/profile-photos')));

// Protect resumes: require authenticated token
app.use('/uploads/resumes', (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = (authHeader && authHeader.startsWith('Bearer ')) ? authHeader.split(' ')[1] : req.query.token;
  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized to access resume documents' });
  }
  try {
    jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid or expired token for resume access' });
  }
}, express.static(path.join(__dirname, 'uploads/resumes')));

// ─── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/auth', require('./routes/auth'));
app.use('/api/aptitude', require('./routes/aptitude'));
app.use('/api/coding', require('./routes/coding'));
app.use('/api/interview', require('./routes/interview'));
app.use('/api/resume', require('./routes/resume'));
app.use('/api/ai', require('./routes/ai'));
app.use('/api/bookmarks', require('./routes/bookmarks'));
app.use('/api/admin', require('./routes/admin'));

// Health check routes (UptimeRobot & Render)
app.get('/', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'PrepNex Backend is running!' });
});

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', success: true, message: 'PrepNex Server is running', timestamp: new Date() });
});

// API catch-all: return JSON for any unmatched /api/* route (GET, POST, PUT, DELETE, etc.)
app.all('/api/*', (req, res) => {
  res.status(404).json({ success: false, message: `API endpoint not found: ${req.method} ${req.originalUrl}` });
});

// ─── Serve Frontend (Production) ───────────────────────────────────────────────
const publicDir = path.join(__dirname, 'public');
app.use(express.static(publicDir));

// SPA fallback — serve index.html for any non-API route
app.get('*', (req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 PrepNex Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
