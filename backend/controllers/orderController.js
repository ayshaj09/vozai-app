const asyncHandler = require('../middleware/asyncHandler');
const Order = require('../models/Order');

// @desc    Get all orders for the restaurant (used by KDS board)
// @route   GET /api/orders
// @access  Private
const getOrders = asyncHandler(async (req, res) => {
  const { status } = req.query;
  const filter = { restaurantId: req.user._id };
  if (status) filter.status = status;

  const orders = await Order.find(filter).sort({ createdAt: -1 });
  res.json(orders);
});

// @desc    Get a single order
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findOne({ _id: req.params.id, restaurantId: req.user._id });
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  res.json(order);
});

// @desc    Update order status (new -> preparing -> completed)
// @route   PATCH /api/orders/:id/status
// @access  Private
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (!['new', 'preparing', 'completed'].includes(status)) {
    res.status(400);
    throw new Error('Invalid status value');
  }

  const order = await Order.findOne({ _id: req.params.id, restaurantId: req.user._id });
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  order.status = status;
  await order.save();
  res.json(order);
});

module.exports = { getOrders, getOrderById, updateOrderStatus };
