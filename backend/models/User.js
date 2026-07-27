const mongoose = require('mongoose');

const aiPromptSettingsSchema = new mongoose.Schema(
  {
    systemPrompt: {
      type: String,
      default:
        'You are the VOZ AI voice agent for this restaurant. Be warm, concise, and accurate about the menu.',
    },
    upsellEnabled: { type: Boolean, default: true },
    confidenceThreshold: { type: Number, min: 0, max: 1, default: 0.6 },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    passwordHash: {
      type: String,
      required: [true, 'Password is required'],
    },
    restaurantName: {
      type: String,
      required: [true, 'Restaurant name is required'],
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    twilioForwardingNumber: {
      type: String,
      trim: true,
    },
    fallbackHumanPhone: {
      type: String,
      trim: true,
    },
    aiPromptSettings: {
      type: aiPromptSettingsSchema,
      default: () => ({}),
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
