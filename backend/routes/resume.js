const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const pdfParse = require('pdf-parse');
const upload = require('../middleware/upload');
const { protect } = require('../middleware/auth');
const ResumeAnalysis = require('../models/ResumeAnalysis');
const mockDb = require('../config/mockDb');
const { analyzeResumeWithAI } = require('../services/aiService');

// Safe import of mammoth for DOCX parsing
let mammoth = null;
try {
  mammoth = require('mammoth');
} catch (e) {
  console.warn('WARNING: mammoth package not available. DOCX text extraction will use limited fallback.');
}

const isDbOffline = () => mongoose.connection.readyState !== 1;

// ──────────────────────────────────────────────
// Helper: parse PDF with a timeout so it never hangs forever
// ──────────────────────────────────────────────
const parsePdfWithTimeout = (buffer, timeoutMs = 20000) => {
  return Promise.race([
    pdfParse(buffer).catch(err => {
      console.error('pdf-parse internal error:', err.message);
      return { text: '' };
    }),
    new Promise((resolve) =>
      setTimeout(() => {
        console.warn('PDF parsing timed out after ' + (timeoutMs / 1000) + 's');
        resolve({ text: '' });
      }, timeoutMs)
    )
  ]);
};

// ──────────────────────────────────────────────
// Helper: extract text from DOCX using mammoth if available, else fallback
// ──────────────────────────────────────────────
const extractTextFromDocx = async (filePath) => {
  if (mammoth) {
    try {
      const result = await mammoth.extractRawText({ path: filePath });
      if (result.value && result.value.trim().length > 0) {
        return result.value.trim();
      }
    } catch (e) {
      console.warn('mammoth DOCX extraction failed:', e.message);
    }
  }

  try {
    const content = fs.readFileSync(filePath);
    const contentStr = content.toString('latin1');
    const tagMatches = contentStr.match(/<w:t[^>]*>([^<]+)<\/w:t>/g);
    if (tagMatches && tagMatches.length > 0) {
      const text = tagMatches
        .map(tag => tag.replace(/<[^>]+>/g, ''))
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();
      if (text.length > 10) return text;
    }
  } catch (e) {
    console.warn('Raw DOCX text extraction failed:', e.message);
  }

  return '';
};

const cleanupFile = (filePath) => {
  if (filePath) {
    try { fs.unlinkSync(filePath); } catch (e) { /* ignore cleanup errors */ }
  }
};

// ──────────────────────────────────────────────
// POST /api/resume/analyze
// ──────────────────────────────────────────────
router.post('/analyze', protect, upload.single('resume'), async (req, res) => {
  const filePath = req.file ? req.file.path : null;

  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload a resume file.' });
    }

    const fileExt = path.extname(req.file.originalname).toLowerCase();
    let resumeText = '';

    if (fileExt === '.pdf') {
      const dataBuffer = fs.readFileSync(filePath);
      const parsedData = await parsePdfWithTimeout(dataBuffer, 20000);
      resumeText = (parsedData.text || '').trim();
    } else if (fileExt === '.txt') {
      resumeText = fs.readFileSync(filePath, 'utf8').trim();
    } else if (fileExt === '.docx' || fileExt === '.doc') {
      resumeText = await extractTextFromDocx(filePath);
    }

    if (!resumeText || resumeText.length < 10) {
      cleanupFile(filePath);
      return res.status(400).json({
        success: false,
        message: 'Could not extract readable text from this resume file. Please upload a text-based PDF, DOCX, or TXT file.'
      });
    }

    // Real Gemini AI ATS Analysis
    const analysisResults = await analyzeResumeWithAI(resumeText, req.file.originalname);

    // Save result
    let savedAnalysis;
    if (isDbOffline()) {
      savedAnalysis = {
        _id: `mock-resume-${Date.now()}`,
        user: req.user.id,
        fileName: req.file.originalname,
        score: analysisResults.score,
        keyStrengths: analysisResults.keyStrengths,
        improvements: analysisResults.improvements,
        missingSkills: analysisResults.missingSkills,
        rawFeedback: analysisResults.rawFeedback,
        analyzedAt: new Date()
      };
      mockDb.resumeAnalyses.push(savedAnalysis);
    } else {
      savedAnalysis = await ResumeAnalysis.create({
        user: req.user.id,
        fileName: req.file.originalname,
        score: analysisResults.score,
        keyStrengths: analysisResults.keyStrengths,
        improvements: analysisResults.improvements,
        missingSkills: analysisResults.missingSkills,
        rawFeedback: analysisResults.rawFeedback
      });
    }

    cleanupFile(filePath);

    return res.status(201).json({
      success: true,
      analysis: savedAnalysis
    });
  } catch (error) {
    console.error('Resume analysis error:', error.message);
    cleanupFile(filePath);

    const status = error.status || 500;
    return res.status(status).json({
      success: false,
      message: error.status
        ? error.message
        : 'Resume analysis failed. Please try again with a different file.'
    });
  }
});

// ──────────────────────────────────────────────
// GET /api/resume/history
// ──────────────────────────────────────────────
router.get('/history', protect, async (req, res) => {
  try {
    if (isDbOffline()) {
      const history = mockDb.resumeAnalyses
        .filter(r => r.user === req.user.id)
        .sort((a, b) => new Date(b.analyzedAt) - new Date(a.analyzedAt));
      return res.json({ success: true, history });
    }

    const history = await ResumeAnalysis.find({ user: req.user.id }).sort({ analyzedAt: -1 });
    res.json({ success: true, history });
  } catch (error) {
    console.error('History fetch error:', error);
    res.status(500).json({ success: false, message: 'Failed to load history.' });
  }
});

module.exports = router;
