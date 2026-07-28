require('dotenv').config();
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');
const MenuItem = require('./models/MenuItem');
const CallLog = require('./models/CallLog');
const Order = require('./models/Order');
const Customer = require('./models/Customer');

async function seed() {
  await connectDB();

  await Promise.all([
    User.deleteMany({}),
    MenuItem.deleteMany({}),
    CallLog.deleteMany({}),
    Order.deleteMany({}),
    Customer.deleteMany({}),
  ]);

  const passwordHash = await bcrypt.hash('password123', 10);
  const owner = await User.create({
    name: 'Amara Torres',
    email: 'owner@bellafiamma.com',
    passwordHash,
    restaurantName: 'Bella Fiamma Pizzeria',
    phone: '+1 (415) 555-0134',
    twilioForwardingNumber: '+1 (415) 555-0100',
    fallbackHumanPhone: '+1 (415) 555-0199',
    aiPromptSettings: {
      systemPrompt:
        'You are the VOZ AI voice agent for Bella Fiamma Pizzeria. Always ask if they want to add a beverage for $2. Confirm the full order before ending the call.',
      upsellEnabled: true,
      confidenceThreshold: 0.6,
    },
  });

  const menuItems = await MenuItem.insertMany([
    {
      restaurantId: owner._id,
      name: 'Garlic Knots',
      description: 'Warm knots tossed in garlic butter and parmesan.',
      price: 6.5,
      category: 'Appetizers',
      isAvailable: true,
      modifiers: [{ name: 'Extra Marinara', priceDelta: 1.0 }],
    },
    {
      restaurantId: owner._id,
      name: 'Bruschetta',
      description: 'Toasted baguette, tomato, basil, olive oil.',
      price: 7.0,
      category: 'Appetizers',
      isAvailable: false,
      modifiers: [],
    },
    {
      restaurantId: owner._id,
      name: 'Margherita Pizza',
      description: 'San Marzano tomato, fresh mozzarella, basil.',
      price: 14.0,
      category: 'Mains',
      isAvailable: true,
      modifiers: [
        { name: 'Extra Cheese', priceDelta: 1.5 },
        { name: 'Gluten-Free Crust', priceDelta: 2.5 },
      ],
    },
    {
      restaurantId: owner._id,
      name: 'Chicken Alfredo Pasta',
      description: 'Fettuccine, grilled chicken, creamy alfredo sauce.',
      price: 16.75,
      category: 'Mains',
      isAvailable: true,
      modifiers: [],
    },
    {
      restaurantId: owner._id,
      name: 'Truffle Fries',
      description: 'Hand-cut fries, truffle oil, parmesan, herbs.',
      price: 8.0,
      category: 'Sides',
      isAvailable: true,
      modifiers: [],
    },
    {
      restaurantId: owner._id,
      name: 'Caesar Salad',
      description: 'Romaine, parmesan, croutons, house caesar dressing.',
      price: 9.0,
      category: 'Sides',
      isAvailable: true,
      modifiers: [{ name: 'Add Grilled Chicken', priceDelta: 3.0 }],
    },
    {
      restaurantId: owner._id,
      name: 'San Pellegrino',
      description: 'Sparkling mineral water, 500ml.',
      price: 3.5,
      category: 'Beverages',
      isAvailable: true,
      modifiers: [],
    },
    {
      restaurantId: owner._id,
      name: 'House Red Wine (Glass)',
      description: 'Chianti, glass pour.',
      price: 9.0,
      category: 'Beverages',
      isAvailable: false,
      modifiers: [],
    },
    {
      restaurantId: owner._id,
      name: 'Tiramisu',
      description: 'Espresso-soaked ladyfingers, mascarpone, cocoa.',
      price: 8.5,
      category: 'Desserts',
      isAvailable: true,
      modifiers: [],
    },
    {
      restaurantId: owner._id,
      name: 'Cannoli',
      description: 'Crisp shell, sweet ricotta filling, pistachio.',
      price: 6.0,
      category: 'Desserts',
      isAvailable: true,
      modifiers: [],
    },
    // Flavor/size variants (see MenuItem.js's variantGroup/size fields) --
    // three sizes of the same flavor, matching how the voice agent's
    // menu_logic.resolve_menu_item disambiguates "pepperoni pizza" (no size)
    // vs. "small pepperoni pizza" (fully specified).
    {
      restaurantId: owner._id,
      name: 'Small Pepperoni Pizza',
      description: 'Classic pepperoni, mozzarella, house tomato sauce.',
      price: 10.99,
      category: 'Mains',
      isAvailable: true,
      modifiers: [{ name: 'Extra Cheese', priceDelta: 1.5 }],
      variantGroup: 'Pepperoni Pizza',
      size: 'Small',
    },
    {
      restaurantId: owner._id,
      name: 'Medium Pepperoni Pizza',
      description: 'Classic pepperoni, mozzarella, house tomato sauce.',
      price: 12.99,
      category: 'Mains',
      isAvailable: true,
      modifiers: [{ name: 'Extra Cheese', priceDelta: 1.5 }],
      variantGroup: 'Pepperoni Pizza',
      size: 'Medium',
    },
    {
      restaurantId: owner._id,
      name: 'Large Pepperoni Pizza',
      description: 'Classic pepperoni, mozzarella, house tomato sauce.',
      price: 14.99,
      category: 'Mains',
      isAvailable: true,
      modifiers: [{ name: 'Extra Cheese', priceDelta: 1.5 }],
      variantGroup: 'Pepperoni Pizza',
      size: 'Large',
    },
  ]);

  const marherita = menuItems.find((m) => m.name === 'Margherita Pizza');
  // The seeded demo call/order below is for a LARGE pepperoni pizza
  // specifically (matches the transcript text) -- there's no bare
  // "Pepperoni Pizza" item anymore now that it's a Small/Medium/Large
  // variant group (see above); using the flat name would collide with the
  // variant group and confuse menu_logic.resolve_menu_item's exact-name-match
  // check, which runs before size-based disambiguation.
  const pepperoni = menuItems.find((m) => m.name === 'Large Pepperoni Pizza');
  const fries = menuItems.find((m) => m.name === 'Truffle Fries');
  const pellegrino = menuItems.find((m) => m.name === 'San Pellegrino');

  const call1 = await CallLog.create({
    restaurantId: owner._id,
    customerPhone: '+1 (628) 555-0192',
    durationSeconds: 132,
    status: 'completed',
    recordingUrl: '',
    transcript: [
      { role: 'agent', text: "Thanks for calling Bella Fiamma, this is VOZ AI, how can I help?", timestampSeconds: 0 },
      { role: 'customer', text: "Hi, can I get a large pepperoni pizza and truffle fries?", timestampSeconds: 4 },
      { role: 'agent', text: "Absolutely — one pepperoni pizza and truffle fries. Want to add a beverage for $2?", timestampSeconds: 9 },
      { role: 'customer', text: "Sure, add a San Pellegrino. No onions on the pizza please.", timestampSeconds: 14 },
      { role: 'agent', text: "Got it, no onions, extra sauce on the side. Your total is $26.49, ready in about 20 minutes.", timestampSeconds: 20 },
    ],
  });

  const call2 = await CallLog.create({
    restaurantId: owner._id,
    customerPhone: '+1 (510) 555-0147',
    durationSeconds: 58,
    status: 'transferred',
    recordingUrl: '',
    transcript: [
      { role: 'agent', text: "Thanks for calling Bella Fiamma, this is VOZ AI.", timestampSeconds: 0 },
      { role: 'customer', text: "I need to speak to a manager about a catering order.", timestampSeconds: 3 },
      { role: 'agent', text: "Of course, transferring you now.", timestampSeconds: 7 },
    ],
  });

  await CallLog.create({
    restaurantId: owner._id,
    customerPhone: '+1 (415) 555-0177',
    durationSeconds: 12,
    status: 'failed',
    recordingUrl: '',
    transcript: [
      { role: 'agent', text: "Thanks for calling Bella Fiamma, this is VOZ AI.", timestampSeconds: 0 },
    ],
  });

  await Customer.create({
    restaurantId: owner._id,
    phone: '+1 (628) 555-0192',
    name: 'Jordan Lee',
    address: '482 Valencia St, San Francisco',
  });

  await Order.create({
    restaurantId: owner._id,
    customerPhone: '+1 (628) 555-0192',
    callLogId: call1._id,
    items: [
      {
        menuItemId: pepperoni._id,
        name: 'Large Pepperoni Pizza',
        quantity: 1,
        unitPrice: 14.99,
        modifiers: [],
        specialInstructions: 'No onions, extra sauce on side',
      },
      {
        menuItemId: fries._id,
        name: 'Truffle Fries',
        quantity: 1,
        unitPrice: 8.0,
        modifiers: [],
        specialInstructions: '',
      },
      {
        menuItemId: pellegrino._id,
        name: 'San Pellegrino',
        quantity: 1,
        unitPrice: 3.5,
        modifiers: [],
        specialInstructions: '',
      },
    ],
    totalAmount: 26.49,
    status: 'preparing',
  });

  await Order.create({
    restaurantId: owner._id,
    customerPhone: '+1 (510) 555-0147',
    items: [
      {
        menuItemId: marherita._id,
        name: 'Margherita Pizza',
        quantity: 2,
        unitPrice: 14.0,
        modifiers: [{ name: 'Extra Cheese', priceDelta: 1.5 }],
        specialInstructions: 'Extra crispy crust',
      },
    ],
    totalAmount: 29.5,
    status: 'new',
  });

  await Order.create({
    restaurantId: owner._id,
    customerPhone: '+1 (415) 555-0177',
    items: [
      {
        menuItemId: fries._id,
        name: 'Truffle Fries',
        quantity: 3,
        unitPrice: 8.0,
        modifiers: [],
        specialInstructions: '',
      },
    ],
    totalAmount: 24.0,
    status: 'completed',
  });

  console.log('Seed complete.');
  console.log(`Login with: ${owner.email} / password123`);
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
