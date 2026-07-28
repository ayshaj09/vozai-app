const mongoose = require('mongoose');
const asyncHandler = require('../middleware/asyncHandler');
const MenuItem = require('../models/MenuItem');
const Customer = require('../models/Customer');
const Order = require('../models/Order');

// Routes in this controller are called by the Python voice agent as a
// service client (no logged-in admin session, so no req.user) -- every
// route therefore takes restaurantId explicitly and sits behind
// requireAgentSecret (see agentRoutes.js), not `protect`.

function requireRestaurantId(req, res) {
  const restaurantId = req.query.restaurantId || (req.body && req.body.restaurantId);
  if (!restaurantId) {
    res.status(400);
    throw new Error('restaurantId is required');
  }
  return restaurantId;
}

// @desc    In-stock menu, including flavor/size variants, for the voice agent
// @route   GET /api/agent/menu?restaurantId=
// @access  Private (requireAgentSecret)
const getMenuForAgent = asyncHandler(async (req, res) => {
  const restaurantId = requireRestaurantId(req, res);

  const items = await MenuItem.find({ restaurantId, isAvailable: true }).sort({
    category: 1,
    name: 1,
  });

  const payload = items.map((item) => ({
    name: item.name,
    category: item.category,
    price: item.price,
    description: item.description,
    variantGroup: item.variantGroup,
    size: item.size,
    modifiers: item.modifiers.map((m) => ({ name: m.name, priceDelta: m.priceDelta })),
  }));

  res.json(payload);
});

// @desc    Look up a customer's saved profile by phone, for this restaurant
// @route   GET /api/agent/customer?restaurantId=&phone=
// @access  Private (requireAgentSecret)
const getCustomerForAgent = asyncHandler(async (req, res) => {
  const restaurantId = requireRestaurantId(req, res);
  const { phone } = req.query;
  if (!phone) {
    res.status(400);
    throw new Error('phone is required');
  }

  const customer = await Customer.findOne({ restaurantId, phone });
  res.json(customer || null);
});

// @desc    Create or update a customer's profile (name/address), scoped to
//          this restaurant. Only the provided fields are changed -- matches
//          the voice agent's old SQLite COALESCE upsert semantics.
// @route   POST /api/agent/customer
// @access  Private (requireAgentSecret)
const upsertCustomerForAgent = asyncHandler(async (req, res) => {
  const restaurantId = requireRestaurantId(req, res);
  const { phone, name, address, addressLat, addressLng } = req.body;
  if (!phone) {
    res.status(400);
    throw new Error('phone is required');
  }

  const updates = {};
  if (name !== undefined) updates.name = name;
  if (address !== undefined) updates.address = address;
  if (addressLat !== undefined) updates.addressLat = addressLat;
  if (addressLng !== undefined) updates.addressLng = addressLng;

  const customer = await Customer.findOneAndUpdate(
    { restaurantId, phone },
    { $set: updates },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  res.json(customer);
});

// @desc    This customer's most recent order for this restaurant
// @route   GET /api/agent/last-order?restaurantId=&phone=
// @access  Private (requireAgentSecret)
const getLastOrderForAgent = asyncHandler(async (req, res) => {
  const restaurantId = requireRestaurantId(req, res);
  const { phone } = req.query;
  if (!phone) {
    res.status(400);
    throw new Error('phone is required');
  }

  const order = await Order.findOne({ restaurantId, customerPhone: phone }).sort({
    createdAt: -1,
  });
  res.json(order || null);
});

// @desc    This customer's most-frequently-ordered item for this restaurant
//          (by distinct-order count, mirroring the old SQLite frequency logic)
// @route   GET /api/agent/favorite-item?restaurantId=&phone=
// @access  Private (requireAgentSecret)
const getFavoriteItemForAgent = asyncHandler(async (req, res) => {
  const restaurantId = requireRestaurantId(req, res);
  const { phone } = req.query;
  if (!phone) {
    res.status(400);
    throw new Error('phone is required');
  }

  const [favorite] = await Order.aggregate([
    {
      $match: {
        restaurantId: new mongoose.Types.ObjectId(restaurantId),
        customerPhone: phone,
      },
    },
    { $unwind: '$items' },
    {
      $group: {
        _id: { $toLower: '$items.name' },
        orderIds: { $addToSet: '$_id' },
        totalQuantity: { $sum: '$items.quantity' },
      },
    },
    {
      $project: {
        _id: 0,
        name: '$_id',
        orderCount: { $size: '$orderIds' },
        totalQuantity: 1,
      },
    },
    { $sort: { orderCount: -1, totalQuantity: -1 } },
    { $limit: 1 },
  ]);

  res.json(favorite || null);
});

// @desc    Status + items + total for this customer's most recent order
// @route   GET /api/agent/order-status?restaurantId=&phone=
// @access  Private (requireAgentSecret)
const getOrderStatusForAgent = asyncHandler(async (req, res) => {
  const restaurantId = requireRestaurantId(req, res);
  const { phone } = req.query;
  if (!phone) {
    res.status(400);
    throw new Error('phone is required');
  }

  const order = await Order.findOne({ restaurantId, customerPhone: phone }).sort({
    createdAt: -1,
  });
  res.json(order || null);
});

module.exports = {
  getMenuForAgent,
  getCustomerForAgent,
  upsertCustomerForAgent,
  getLastOrderForAgent,
  getFavoriteItemForAgent,
  getOrderStatusForAgent,
};
