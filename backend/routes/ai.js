const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  generateInterviewQuestions,
  evaluateInterviewAnswer,
  generateCodingHint,
  explainAptitudeQuestion
} = require('../services/aiService');

// @route   POST /api/ai/interview/generate
// @desc    Generate personalized interview questions based on category & role
// @access  Private
router.post('/interview/generate', protect, async (req, res) => {
  const { category, role } = req.body;
  try {
    const questions = await generateInterviewQuestions(category, role);
    res.json({ success: true, questions });
  } catch (error) {
    console.error('AI Interview Generate Error:', error);
    res.status(500).json({ success: false, message: 'Failed to generate interview questions' });
  }
});

// @route   POST /api/ai/interview/evaluate
// @desc    Evaluate student answer using STAR framework
// @access  Private
router.post('/interview/evaluate', protect, async (req, res) => {
  const { question, answer, category } = req.body;
  try {
    const evaluation = await evaluateInterviewAnswer(question, answer, category);
    res.json({ success: true, evaluation });
  } catch (error) {
    console.error('AI Interview Evaluate Error:', error);
    res.status(500).json({ success: false, message: 'Failed to evaluate answer' });
  }
});

// @route   POST /api/ai/coding/hint
// @desc    Get Socratic hint and complexity analysis for coding problem
// @access  Private
router.post('/coding/hint', protect, async (req, res) => {
  const { title, description, code, errorLog } = req.body;
  try {
    const hintData = await generateCodingHint(title, description, code, errorLog);
    res.json({ success: true, hintData });
  } catch (error) {
    console.error('AI Coding Hint Error:', error);
    res.status(500).json({ success: false, message: 'Failed to generate hint' });
  }
});

// @route   POST /api/ai/aptitude/explain
// @desc    Get step-by-step math solver and 30s shortcut trick
// @access  Private
router.post('/aptitude/explain', protect, async (req, res) => {
  const { question, options, studentAnswer, correctAnswer } = req.body;
  try {
    const explanation = await explainAptitudeQuestion(question, options, studentAnswer, correctAnswer);
    res.json({ success: true, explanation });
  } catch (error) {
    console.error('AI Aptitude Explain Error:', error);
    res.status(500).json({ success: false, message: 'Failed to generate explanation' });
  }
});

module.exports = router;
