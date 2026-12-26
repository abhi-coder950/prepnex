const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  generateInterviewQuestions,
  generateQuestions,
  evaluateInterviewAnswer,
  generateCodingHint,
  explainAptitudeQuestion,
  chatWithDoubtSolver
} = require('../services/aiService');

function handleAiError(res, error, fallbackMessage) {
  console.error(fallbackMessage, error.message);
  const status = error.status || 500;
  return res.status(status).json({
    success: false,
    message: error.status ? error.message : fallbackMessage
  });
}

// @route   POST /api/ai/questions/generate
// @desc    Generate fresh practice, important, aptitude/mcq, interview, coding, or mock questions
// @access  Private
router.post('/questions/generate', protect, async (req, res) => {
  const {
    type = 'aptitude',
    topic = 'General',
    difficulty = 'medium',
    count = 5,
    excludeQuestions = []
  } = req.body || {};
  const allowedTypes = ['aptitude', 'mcq', 'practice', 'important', 'interview', 'coding', 'mock'];
  const normalizedType = String(type).toLowerCase();

  if (!allowedTypes.includes(normalizedType)) {
    return res.status(400).json({
      success: false,
      message: `Invalid question type "${type}". Allowed types: ${allowedTypes.join(', ')}.`
    });
  }

  try {
    const questions = await generateQuestions({
      type: normalizedType,
      topic,
      difficulty,
      count,
      excludeQuestions
    });
    res.json({
      success: true,
      type: normalizedType,
      topic,
      difficulty,
      questions
    });
  } catch (error) {
    return handleAiError(res, error, 'Failed to generate AI questions');
  }
});

// @route   POST /api/ai/interview/generate
// @desc    Generate personalized interview questions based on category, role & difficulty
// @access  Private
router.post('/interview/generate', protect, async (req, res) => {
  const { category, role, difficulty, count } = req.body || {};
  try {
    const questions = await generateInterviewQuestions(category, role, difficulty, count);
    res.json({ success: true, questions });
  } catch (error) {
    return handleAiError(res, error, 'Failed to generate interview questions');
  }
});

// @route   POST /api/ai/interview/evaluate
// @desc    Evaluate student answer using STAR framework
// @access  Private
router.post('/interview/evaluate', protect, async (req, res) => {
  const { question, answer, category } = req.body || {};
  try {
    const evaluation = await evaluateInterviewAnswer(question, answer, category);
    res.json({ success: true, evaluation });
  } catch (error) {
    return handleAiError(res, error, 'Failed to evaluate answer');
  }
});

// @route   POST /api/ai/coding/hint
// @desc    Get Socratic hint and complexity analysis for coding problem
// @access  Private
router.post('/coding/hint', protect, async (req, res) => {
  const { title, description, code, errorLog } = req.body || {};
  try {
    const hintData = await generateCodingHint(title, description, code, errorLog);
    res.json({ success: true, hintData });
  } catch (error) {
    return handleAiError(res, error, 'Failed to generate hint');
  }
});

// @route   POST /api/ai/aptitude/explain
// @desc    Get step-by-step math solver and 30s shortcut trick
// @access  Private
router.post('/aptitude/explain', protect, async (req, res) => {
  const { question, options, studentAnswer, correctAnswer } = req.body || {};
  try {
    const explanation = await explainAptitudeQuestion(question, options, studentAnswer, correctAnswer);
    res.json({ success: true, explanation });
  } catch (error) {
    return handleAiError(res, error, 'Failed to generate explanation');
  }
});

// @route   POST /api/ai/chat
// @desc    AI Doubt Solver chatbot for PrepNex students
// @access  Private
router.post('/chat', protect, async (req, res) => {
  const { message, history } = req.body || {};
  try {
    const reply = await chatWithDoubtSolver(message, history);
    res.json({ success: true, reply });
  } catch (error) {
    return handleAiError(res, error, 'Failed to get AI response');
  }
});

module.exports = router;
