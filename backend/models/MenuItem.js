const mongoose = require('mongoose');

const modifierSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    priceDelta: { type: Number, required: true, default: 0 },
  },
  { _id: false }
);

const menuItemSchema = new mongoose.Schema(
  {
    restaurantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    // Free-text, per-restaurant category -- was previously a fixed 5-value
    // enum, which fit one demo pizzeria but doesn't fit a platform serving
    // arbitrary restaurant types (a pizzeria wants "Pizza" as its own
    // category; a sushi restaurant shouldn't be forced into "Mains"). The
    // dashboard now derives its category tabs/select from whatever values
    // actually exist on a given restaurant's menu items instead of a
    // hardcoded list.
    category: {
      type: String,
      required: true,
      trim: true,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    modifiers: {
      type: [modifierSchema],
      default: [],
    },
    // Flavor/size variant support (e.g. "Pepperoni Pizza" in Small/Medium/
    // Large). Both optional/additive -- existing flat, single-size items
    // (and existing seed data) leave these blank and behave exactly as
    // before. Items sharing the same variantGroup + category represent
    // size options of the same flavor.
    variantGroup: {
      type: String,
      trim: true,
      default: '',
    },
    size: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('MenuItem', menuItemSchema);
