const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  deviceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Device'
  },
  plan: {
    type: String,
    enum: ['1year', '3year'],
    required: true
  },
  language: {
    type: String,
    required: true
  },
  startDate: {
    type: Date,
    default: Date.now
  },
  endDate: {
    type: Date,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  autoRenew: {
    type: Boolean,
    default: false
  },
  paymentId: String
}, { timestamps: true });

subscriptionSchema.index({ userId: 1 });
subscriptionSchema.index({ deviceId: 1 });

module.exports = mongoose.model('Subscription', subscriptionSchema);
