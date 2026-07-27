const asyncHandler = require('../middleware/asyncHandler');
const MenuItem = require('../models/MenuItem');

// @desc    Get all menu items for the logged-in restaurant
// @route   GET /api/menu
// @access  Private
const getMenuItems = asyncHandler(async (req, res) => {
  const { category } = req.query;
  const filter = { restaurantId: req.user._id };
  if (category) filter.category = category;

  const items = await MenuItem.find(filter).sort({ category: 1, name: 1 });
  res.json(items);
});

// @desc    Create a menu item
// @route   POST /api/menu
// @access  Private
const createMenuItem = asyncHandler(async (req, res) => {
  const { name, description, price, category, modifiers, isAvailable } = req.body;

  const item = await MenuItem.create({
    restaurantId: req.user._id,
    name,
    description,
    price,
    category,
    modifiers,
    isAvailable,
  });

  res.status(201).json(item);
});

// @desc    Update a menu item
// @route   PUT /api/menu/:id
// @access  Private
const updateMenuItem = asyncHandler(async (req, res) => {
  const item = await MenuItem.findOne({ _id: req.params.id, restaurantId: req.user._id });
  if (!item) {
    res.status(404);
    throw new Error('Menu item not found');
  }

  Object.assign(item, req.body);
  await item.save();
  res.json(item);
});

// @desc    Toggle in-stock / out-of-stock status
// @route   PUT /api/menu/:id/toggle-stock
// @access  Private
const toggleStock = asyncHandler(async (req, res) => {
  const item = await MenuItem.findOne({ _id: req.params.id, restaurantId: req.user._id });
  if (!item) {
    res.status(404);
    throw new Error('Menu item not found');
  }

  item.isAvailable = !item.isAvailable;
  await item.save();
  res.json(item);
});

// @desc    Delete a menu item
// @route   DELETE /api/menu/:id
// @access  Private
const deleteMenuItem = asyncHandler(async (req, res) => {
  const item = await MenuItem.findOneAndDelete({ _id: req.params.id, restaurantId: req.user._id });
  if (!item) {
    res.status(404);
    throw new Error('Menu item not found');
  }
  res.json({ id: req.params.id });
});

// @desc    JSON payload of in-stock items formatted for the LiveKit voice agent
// @route   GET /api/menu/agent-payload
// @access  Private
const getAgentPayload = asyncHandler(async (req, res) => {
  const items = await MenuItem.find({ restaurantId: req.user._id, isAvailable: true }).sort({
    category: 1,
    name: 1,
  });

  const payload = items.map((item) => ({
    name: item.name,
    category: item.category,
    price: item.price,
    description: item.description,
    modifiers: item.modifiers.map((m) => ({ name: m.name, priceDelta: m.priceDelta })),
  }));

  res.json(payload);
});

module.exports = {
  getMenuItems,
  createMenuItem,
  updateMenuItem,
  toggleStock,
  deleteMenuItem,
  getAgentPayload,
};
