const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const { protect } = require('../middleware/auth');
const Bookmark = require('../models/Bookmark');

// In-memory fallback only if MongoDB is temporarily offline
const mockBookmarks = [];
const isDbOffline = () => mongoose.connection.readyState !== 1;

// @route   GET /api/bookmarks
// @desc    Get all bookmarked questions for the logged-in user
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { type } = req.query;
    const validTypes = ['mcq', 'practice', 'coding', 'interview'];

    if (isDbOffline()) {
      let list = mockBookmarks.filter(b => b.user === req.user.id);
      if (type && validTypes.includes(type)) list = list.filter(b => b.type === type);
      list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      return res.json({ success: true, bookmarks: list });
    }

    const query = { user: req.user.id };
    if (type && validTypes.includes(type)) query.type = type;

    const bookmarks = await Bookmark.find(query).sort({ createdAt: -1 });
    return res.json({ success: true, bookmarks });
  } catch (error) {
    console.error('Get bookmarks error:', error.message);
    return res.status(500).json({ success: false, message: 'Failed to load saved questions.' });
  }
});

// @route   POST /api/bookmarks/toggle
// @desc    Toggle a bookmark (save if absent, remove if already saved)
// @access  Private
router.post('/toggle', protect, async (req, res) => {
  try {
    const {
      itemKey,
      type = 'practice',
      title = '',
      question = '',
      answer = '',
      options = [],
      correctIndex = -1,
      explanation = '',
      difficulty = 'medium',
      source = ''
    } = req.body || {};

    if (!itemKey || !question) {
      return res.status(400).json({
        success: false,
        message: 'itemKey and question are required to bookmark an item.'
      });
    }

    const safeType = ['mcq', 'practice', 'coding', 'interview'].includes(type) ? type : 'practice';

    if (isDbOffline()) {
      const idx = mockBookmarks.findIndex(b => b.user === req.user.id && b.itemKey === itemKey);
      if (idx >= 0) {
        mockBookmarks.splice(idx, 1);
        return res.json({ success: true, bookmarked: false });
      }
      const created = {
        _id: `mock-bm-${Date.now()}`,
        user: req.user.id,
        itemKey,
        type: safeType,
        title,
        question,
        answer,
        options: Array.isArray(options) ? options : [],
        correctIndex: typeof correctIndex === 'number' ? correctIndex : -1,
        explanation,
        difficulty,
        source,
        createdAt: new Date()
      };
      mockBookmarks.push(created);
      return res.status(201).json({ success: true, bookmarked: true, bookmark: created });
    }

    const existing = await Bookmark.findOne({ user: req.user.id, itemKey });
    if (existing) {
      await Bookmark.deleteOne({ _id: existing._id });
      return res.json({ success: true, bookmarked: false });
    }

    const bookmark = await Bookmark.create({
      user: req.user.id,
      itemKey,
      type: safeType,
      title,
      question,
      answer,
      options: Array.isArray(options) ? options : [],
      correctIndex: typeof correctIndex === 'number' ? correctIndex : -1,
      explanation,
      difficulty,
      source
    });

    return res.status(201).json({ success: true, bookmarked: true, bookmark });
  } catch (error) {
    console.error('Toggle bookmark error:', error.message);
    return res.status(500).json({ success: false, message: 'Failed to update bookmark.' });
  }
});

// @route   DELETE /api/bookmarks/:id
// @desc    Delete a bookmark by ID
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    if (isDbOffline()) {
      const idx = mockBookmarks.findIndex(b => b._id === req.params.id && b.user === req.user.id);
      if (idx >= 0) mockBookmarks.splice(idx, 1);
      return res.json({ success: true });
    }

    await Bookmark.deleteOne({ _id: req.params.id, user: req.user.id });
    return res.json({ success: true });
  } catch (error) {
    console.error('Delete bookmark error:', error.message);
    return res.status(500).json({ success: false, message: 'Failed to remove bookmark.' });
  }
});

module.exports = router;
