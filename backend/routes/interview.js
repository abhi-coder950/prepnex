const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const InterviewQuestion = require('../models/InterviewQuestion');
const ResumeAnalysis = require('../models/ResumeAnalysis');
const mockDb = require('../config/mockDb');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');
const { extractResumeText, cleanupUploadedFile } = require('../utils/extractResumeText');
const { generateQuestionsFromResume } = require('../services/aiService');

const isDbOffline = () => mongoose.connection.readyState !== 1;

// @route   GET /api/interview/questions
// @desc    Get interview questions by type and category
// @access  Private
router.get('/questions', protect, async (req, res) => {
  const { type, category } = req.query;

  try {
    if (isDbOffline()) {
      let filtered = mockDb.interviewQuestions;
      if (type && ['hr', 'technical'].includes(type)) {
        filtered = filtered.filter(q => q.type === type);
      }
      if (category) {
        filtered = filtered.filter(q => q.category.toLowerCase() === category.toLowerCase());
      }

      // Unique categories
      const targetList = type ? mockDb.interviewQuestions.filter(q => q.type === type) : mockDb.interviewQuestions;
      const categories = [...new Set(targetList.map(q => q.category))];

      return res.json({
        success: true,
        categories,
        questions: filtered
      });
    }

    const filter = {};
    if (type && ['hr', 'technical'].includes(type)) {
      filter.type = type;
    }
    if (category) {
      filter.category = category;
    }

    const questions = await InterviewQuestion.find(filter);
    const categories = await InterviewQuestion.find(type ? { type } : {}).distinct('category');

    res.json({
      success: true,
      categories,
      questions
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   POST /api/interview/generate-from-resume
// @desc    Generate 8-10 personalized interview questions from uploaded or latest analyzed resume
// @access  Private
router.post('/generate-from-resume', protect, upload.single('resume'), async (req, res) => {
  const filePath = req.file ? req.file.path : null;

  try {
    let resumeText = '';
    let sourceName = '';

    if (req.file) {
      sourceName = req.file.originalname;
      resumeText = await extractResumeText(filePath, req.file.originalname);
      cleanupUploadedFile(filePath);
    } else if (req.body && String(req.body.useLatest) === 'true') {
      let latest = null;
      if (isDbOffline()) {
        latest = mockDb.resumeAnalyses
          .filter(r => r.user === req.user.id)
          .sort((a, b) => new Date(b.analyzedAt) - new Date(a.analyzedAt))[0] || null;
      } else {
        latest = await ResumeAnalysis.findOne({ user: req.user.id }).sort({ analyzedAt: -1 });
      }

      if (!latest) {
        return res.status(404).json({
          success: false,
          message: 'No analyzed resume found yet. Please upload a resume file directly.'
        });
      }

      sourceName = latest.fileName || 'Latest Analyzed Resume';
      resumeText = [
        `Candidate Resume File: ${sourceName}`,
        `Overall Score: ${latest.score}/100`,
        latest.keyStrengths?.length ? `Key Strengths & Skills: ${latest.keyStrengths.join('; ')}` : '',
        latest.missingSkills?.length ? `Skill Gaps: ${latest.missingSkills.join('; ')}` : '',
        latest.improvements?.length ? `Areas to Improve: ${latest.improvements.join('; ')}` : '',
        latest.rawFeedback ? `Summary Feedback: ${latest.rawFeedback}` : ''
      ].filter(Boolean).join('\n');
    } else {
      return res.status(400).json({
        success: false,
        message: 'Please upload a resume (.pdf, .docx, .txt) or choose your latest analyzed resume.'
      });
    }

    if (!resumeText || resumeText.trim().length < 15) {
      return res.status(400).json({
        success: false,
        message: 'Could not extract readable text from this resume file. Please upload a text-based PDF, DOCX, or TXT file.'
      });
    }

    const questions = await generateQuestionsFromResume(resumeText, sourceName);
    return res.json({
      success: true,
      sourceName,
      questions
    });
  } catch (error) {
    cleanupUploadedFile(filePath);
    console.error('Resume interview generation error:', error.message);
    const status = error.status || 500;
    return res.status(status).json({
      success: false,
      message: error.status
        ? error.message
        : 'Failed to generate personalized interview questions from resume.'
    });
  }
});

module.exports = router;
