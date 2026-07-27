const bcrypt = require('bcryptjs');
const asyncHandler = require('../middleware/asyncHandler');
const User = require('../models/User');
const { generateToken, setTokenCookie } = require('../utils/generateToken');

// @desc    Register a new restaurant owner
// @route   POST /api/auth/register
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, restaurantName, phone } = req.body;

  if (!name || !email || !password || !restaurantName) {
    res.status(400);
    throw new Error('Name, email, password, and restaurant name are required');
  }

  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    res.status(409);
    throw new Error('An account with this email already exists');
  }

  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(password, salt);

  const user = await User.create({
    name,
    email,
    passwordHash,
    restaurantName,
    phone,
  });

  const token = generateToken(user._id);
  setTokenCookie(res, token);

  res.status(201).json({
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      restaurantName: user.restaurantName,
      phone: user.phone,
      fallbackHumanPhone: user.fallbackHumanPhone,
      twilioForwardingNumber: user.twilioForwardingNumber,
      aiPromptSettings: user.aiPromptSettings,
    },
  });
});

// @desc    Login restaurant owner
// @route   POST /api/auth/login
// @access  Public
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error('Email and password are required');
  }

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    res.status(401);
    throw new Error('Invalid email or password');
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    res.status(401);
    throw new Error('Invalid email or password');
  }

  const token = generateToken(user._id);
  setTokenCookie(res, token);

  res.json({
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      restaurantName: user.restaurantName,
      phone: user.phone,
      fallbackHumanPhone: user.fallbackHumanPhone,
      twilioForwardingNumber: user.twilioForwardingNumber,
      aiPromptSettings: user.aiPromptSettings,
    },
  });
});

// @desc    Get current logged-in user
// @route   GET /api/auth/me
// @access  Private
const getMe = asyncHandler(async (req, res) => {
  res.json(req.user);
});

// @desc    Update restaurant AI settings / fallback routing
// @route   PUT /api/auth/settings
// @access  Private
const updateSettings = asyncHandler(async (req, res) => {
  const { fallbackHumanPhone, twilioForwardingNumber, aiPromptSettings } = req.body;

  const user = await User.findById(req.user._id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  if (fallbackHumanPhone !== undefined) user.fallbackHumanPhone = fallbackHumanPhone;
  if (twilioForwardingNumber !== undefined) user.twilioForwardingNumber = twilioForwardingNumber;
  if (aiPromptSettings !== undefined) {
    user.aiPromptSettings = { ...user.aiPromptSettings.toObject(), ...aiPromptSettings };
  }

  await user.save();
  res.json(user);
});

module.exports = { registerUser, loginUser, getMe, updateSettings };
