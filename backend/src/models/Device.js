const mongoose = require('mongoose');

const deviceSchema = new mongoose.Schema({
  deviceId: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true
  },
  countryCode: {
    type: String,
    required: true,
    uppercase: true,
    trim: true
  },
  institutionId: {
    type: String,
    required: true,
    trim: true
  },
  name: {
    type: String,
    trim: true
  },
  language: {
    type: String,
    default: 'en'
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'offline'],
    default: 'offline'
  },
  currentWord: String,
  displayMode: {
    type: String,
    enum: ['static', 'scroll'],
    default: 'static'
  },
  ttsEnabled: {
    type: Boolean,
    default: false
  },
  ttsSpeed: {
    type: Number,
    min: 1,
    max: 10,
    default: 5
  },
  ttsDelay: {
    type: Number,
    min: 0,
    default: 2
  },
  lastHeartbeat: Date,
  ipAddress: String,
  firmwareVersion: String
}, { timestamps: true });

deviceSchema.index({ countryCode: 1, institutionId: 1 });

module.exports = mongoose.model('Device', deviceSchema);
