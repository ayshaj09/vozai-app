const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema(
  {
    restaurantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    name: {
      type: String,
      trim: true,
      default: '',
    },
    address: {
      type: String,
      trim: true,
      default: '',
    },
    addressLat: {
      type: Number,
      default: null,
    },
    addressLng: {
      type: Number,
      default: null,
    },
  },
  { timestamps: true }
);

// One profile per (restaurant, phone) pair -- this is the tenant-scoped
// equivalent of the voice agent's old SQLite `customers` table, which used
// phone_number as its primary key for a single restaurant.
customerSchema.index({ restaurantId: 1, phone: 1 }, { unique: true });

module.exports = mongoose.model('Customer', customerSchema);
