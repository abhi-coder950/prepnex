const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const CodingQuestion = require('../models/CodingQuestion');
const Result = require('../models/Result');
const mockDb = require('../config/mockDb');
const { protect } = require('../middleware/auth');
const { evaluateSolution } = require('../services/codeRunner');

const isDbOffline = () => mongoose.connection.readyState !== 1;

// @route   GET /api/coding/questions
// @desc    Get all coding questions
// @access  Private
router.get('/questions', protect, async (req, res) => {
  try {
    if (isDbOffline()) {
      const questions = mockDb.codingQuestions.map(q => ({
        _id: q._id,
        title: q.title,
        difficulty: q.difficulty,
        category: q.category,
        description: q.description
      }));
      return res.json({ success: true, questions });
    }

    const questions = await CodingQuestion.find({}).select('title difficulty category description');
    res.json({ success: true, questions });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/coding/questions/:id
// @desc    Get a single coding question details
// @access  Private
router.get('/questions/:id', protect, async (req, res) => {
  try {
    if (isDbOffline()) {
      const question = mockDb.codingQuestions.find(q => q._id === req.params.id);
      if (!question) {
        return res.status(404).json({ success: false, message: 'Question not found (Mock)' });
      }
      return res.json({ success: true, question });
    }

    const question = await CodingQuestion.findById(req.params.id);
    if (!question) {
      return res.status(404).json({ success: false, message: 'Question not found' });
    }
    res.json({ success: true, question });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   POST /api/coding/run
// @desc    Run code against sample input
// @access  Private
router.post('/run', protect, async (req, res) => {
  const { questionId, code, language, customInput } = req.body;

  try {
    let question = null;
    if (questionId) {
      if (isDbOffline()) {
        question = mockDb.codingQuestions.find(q => q._id === questionId);
      } else if (mongoose.Types.ObjectId.isValid(questionId)) {
        question = await CodingQuestion.findById(questionId);
      } else {
        question = await CodingQuestion.findOne({ title: new RegExp(`^${questionId}$`, 'i') });
      }
    }

    if (!question && customInput === undefined) {
      return res.status(404).json({ success: false, message: 'Question not found' });
    }

    if (!code || code.trim().length === 0) {
      return res.json({
        success: true,
        status: 'Compilation Error',
        compileLog: 'Error: Empty code block. Please write code before running.',
        output: ''
      });
    }

    const runInput = customInput !== undefined ? customInput : (question ? question.sampleInput : '');
    const expectedOut = question ? (question.sampleOutput || '').trim() : '';
    const runnerResult = evaluateSolution(code, language, runInput, expectedOut);

    res.json({
      success: true,
      status: runnerResult.status,
      compileLog: runnerResult.compileLog,
      output: runnerResult.output,
      expectedOutput: expectedOut
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   POST /api/coding/submit
// @desc    Submit code and check all test cases
// @access  Private
router.post('/submit', protect, async (req, res) => {
  const { questionId, code, language } = req.body;

  try {
    let question;
    if (isDbOffline()) {
      question = mockDb.codingQuestions.find(q => q._id === questionId);
    } else {
      if (mongoose.Types.ObjectId.isValid(questionId)) {
        question = await CodingQuestion.findById(questionId);
      }
      if (!question) {
        question = await CodingQuestion.findOne({ title: new RegExp(`^${questionId}$`, 'i') });
      }
    }

    if (!question) {
      return res.status(404).json({ success: false, message: 'Question not found' });
    }

    if (!code || code.trim().length === 0) {
      return res.status(400).json({ success: false, message: 'Code is required' });
    }

    const testCases = question.testCases || [];
    let passedCount = 0;
    const results = [];

    testCases.forEach((tc, idx) => {
      const runnerResult = evaluateSolution(code, language, tc.input, tc.expectedOutput);
      const isPassed = runnerResult.passed;

      if (isPassed) {
        passedCount++;
      }

      results.push({
        testCaseIndex: idx,
        isHidden: tc.isHidden,
        passed: isPassed,
        input: tc.isHidden ? 'Hidden Test Case' : tc.input,
        expectedOutput: tc.isHidden ? 'Hidden Output' : tc.expectedOutput,
        actualOutput: tc.isHidden && !isPassed ? 'Hidden Output (Failed)' : runnerResult.output
      });
    });

    const totalTestCases = testCases.length;
    const score = totalTestCases > 0 ? Math.round((passedCount / totalTestCases) * 100) : 0;

    if (isDbOffline()) {
      const mockResult = {
        _id: `mock-res-${Date.now()}`,
        user: req.user.id,
        type: 'coding',
        score,
        totalQuestions: totalTestCases,
        correctAnswers: passedCount,
        category: question.title,
        date: new Date()
      };
      mockDb.results.push(mockResult);
    } else {
      await Result.create({
        user: req.user.id,
        type: 'coding',
        score,
        totalQuestions: totalTestCases,
        correctAnswers: passedCount,
        category: question.title
      });
    }

    res.json({
      success: true,
      score,
      totalTestCases,
      passedCount,
      results
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/coding/history
// @desc    Get coding submission history
// @access  Private
router.get('/history', protect, async (req, res) => {
  try {
    if (isDbOffline()) {
      const history = mockDb.results
        .filter(r => r.user === req.user.id && r.type === 'coding')
        .sort((a, b) => b.date - a.date);
      return res.json({ success: true, history });
    }

    const history = await Result.find({ user: req.user.id, type: 'coding' }).sort({ date: -1 });
    res.json({ success: true, history });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
