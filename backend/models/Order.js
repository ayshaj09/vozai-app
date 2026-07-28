const mongoose = require('mongoose');

const orderedModifierSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    priceDelta: { type: Number, required: true, default: 0 },
  },
  { _id: false }
);

const orderedItemSchema = new mongoose.Schema(
  {
    menuItemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'MenuItem',
    },
    name: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1, default: 1 },
    unitPrice: { type: Number, required: true, min: 0 },
    modifiers: {
      type: [orderedModifierSchema],
      default: [],
    },
    specialInstructions: {
      type: String,
      default: '',
    },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    restaurantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    // Denormalized from CallLog so favorite-item/last-order/order-status
    // lookups (used by the voice agent's recall hooks) don't need to join
    // through callLogId on every request -- mirrors the old SQLite
    // order_history.phone_number column.
    customerPhone: {
      type: String,
      trim: true,
      index: true,
    },
    callLogId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CallLog',
    },
    items: {
      type: [orderedItemSchema],
      default: [],
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    status: {
      type: String,
      enum: ['new', 'preparing', 'completed'],
      default: 'new',
    },
  },
  { timestamps: true }
);

// Query shape every recall-hook / agent-facing read needs: "this
// restaurant's most recent orders for this phone number".
orderSchema.index({ restaurantId: 1, customerPhone: 1, createdAt: -1 });

module.exports = mongoose.model('Order', orderSchema);
