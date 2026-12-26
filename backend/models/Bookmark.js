const mongoose = require('mongoose');

const bookmarkSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  itemKey: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    enum: ['mcq', 'practice', 'coding', 'interview'],
    required: true
  },
  title: {
    type: String,
    default: ''
  },
  question: {
    type: String,
    required: true
  },
  answer: {
    type: String,
    default: ''
  },
  options: {
    type: [String],
    default: []
  },
  correctIndex: {
    type: Number,
    default: -1
  },
  explanation: {
    type: String,
    default: ''
  },
  difficulty: {
    type: String,
    default: 'medium'
  },
  source: {
    type: String,
    default: ''
  }
}, { timestamps: true });

bookmarkSchema.index({ user: 1, itemKey: 1 }, { unique: true });

module.exports = mongoose.model('Bookmark', bookmarkSchema);
