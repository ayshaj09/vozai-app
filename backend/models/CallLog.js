const mongoose = require('mongoose');

const transcriptLineSchema = new mongoose.Schema(
  {
    role: { type: String, enum: ['customer', 'agent'], required: true },
    text: { type: String, required: true },
    timestampSeconds: { type: Number, required: true, default: 0 },
  },
  { _id: false }
);

const callLogSchema = new mongoose.Schema(
  {
    restaurantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    customerPhone: {
      type: String,
      required: true,
      trim: true,
    },
    durationSeconds: {
      type: Number,
      required: true,
      default: 0,
    },
    status: {
      type: String,
      enum: ['completed', 'transferred', 'failed'],
      default: 'completed',
    },
    transcript: {
      type: [transcriptLineSchema],
      default: [],
    },
    recordingUrl: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CallLog', callLogSchema);
