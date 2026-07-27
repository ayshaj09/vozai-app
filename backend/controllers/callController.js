const asyncHandler = require('../middleware/asyncHandler');
const CallLog = require('../models/CallLog');

// @desc    Get all call logs for the restaurant (search + filter)
// @route   GET /api/calls
// @access  Private
const getCalls = asyncHandler(async (req, res) => {
  const { search, status } = req.query;
  const filter = { restaurantId: req.user._id };

  if (status) filter.status = status;
  if (search) filter.customerPhone = { $regex: search, $options: 'i' };

  const calls = await CallLog.find(filter).sort({ createdAt: -1 });
  res.json(calls);
});

// @desc    Get a single call log with full transcript
// @route   GET /api/calls/:id
// @access  Private
const getCallById = asyncHandler(async (req, res) => {
  const call = await CallLog.findOne({ _id: req.params.id, restaurantId: req.user._id });
  if (!call) {
    res.status(404);
    throw new Error('Call log not found');
  }
  res.json(call);
});

module.exports = { getCalls, getCallById };
