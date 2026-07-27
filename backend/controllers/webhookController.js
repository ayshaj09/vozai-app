const asyncHandler = require('../middleware/asyncHandler');
const CallLog = require('../models/CallLog');
const Order = require('../models/Order');

// @desc    Ingest a completed call from the Python LiveKit voice agent:
//          saves the call transcript and, if an order was placed, the order too.
// @route   POST /api/webhooks/livekit-call-end
// @access  Public (should be secured with a shared secret in production)
const handleLiveKitCallEnd = asyncHandler(async (req, res) => {
  const webhookSecret = req.headers['x-webhook-secret'];
  if (process.env.LIVEKIT_WEBHOOK_SECRET && webhookSecret !== process.env.LIVEKIT_WEBHOOK_SECRET) {
    res.status(401);
    throw new Error('Invalid webhook secret');
  }

  const {
    restaurantId,
    customerPhone,
    durationSeconds,
    status,
    transcript,
    recordingUrl,
    order,
  } = req.body;

  if (!restaurantId || !customerPhone) {
    res.status(400);
    throw new Error('restaurantId and customerPhone are required');
  }

  const callLog = await CallLog.create({
    restaurantId,
    customerPhone,
    durationSeconds,
    status,
    transcript,
    recordingUrl,
  });

  let createdOrder = null;
  if (order && Array.isArray(order.items) && order.items.length > 0) {
    createdOrder = await Order.create({
      restaurantId,
      callLogId: callLog._id,
      items: order.items,
      totalAmount: order.totalAmount,
      status: 'new',
    });
  }

  res.status(201).json({ callLog, order: createdOrder });
});

module.exports = { handleLiveKitCallEnd };
