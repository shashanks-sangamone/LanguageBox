const mongoose = require('mongoose');

const wordSchema = new mongoose.Schema({
  word: {
    type: String,
    required: true,
    trim: true
  },
  translation: String,
  example: String
});

const wordListSchema = new mongoose.Schema({
  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  deviceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Device'
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: String,
  language: {
    type: String,
    default: 'en'
  },
  words: [wordSchema],
  isPublic: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

wordListSchema.index({ teacherId: 1 });
wordListSchema.index({ deviceId: 1 });

module.exports = mongoose.model('WordList', wordListSchema);
