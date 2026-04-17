const mongoose = require('mongoose');

const classHistorySchema = new mongoose.Schema({
  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  deviceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Device'
  },
  listId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'WordList'
  },
  listName: {
    type: String,
    required: true
  },
  words: [String],
  duration: {
    type: Number,
    default: 0
  },
  startedAt: {
    type: Date,
    default: Date.now
  },
  endedAt: Date,
  ttsEnabled: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

classHistorySchema.index({ teacherId: 1, createdAt: -1 });
classHistorySchema.index({ deviceId: 1, createdAt: -1 });

module.exports = mongoose.model('ClassHistory', classHistorySchema);
