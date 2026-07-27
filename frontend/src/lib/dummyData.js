// Realistic mock data for Bella Fiamma Pizzeria, shaped to match the Mongoose
// schemas so it's a drop-in swap once the live API responses are wired up.

export const restaurant = {
  id: 'demo-user',
  name: 'Amara Torres',
  restaurantName: 'Bella Fiamma Pizzeria',
  email: 'owner@bellafiamma.com',
};

export const kpis = {
  totalCallsHandled: 1284,
  totalCallsHandledDelta: 12.4,
  revenueGenerated: 18420.5,
  revenueGeneratedDelta: 8.1,
  avgCallDurationSeconds: 96,
  avgCallDurationDelta: -4.2,
  escalationRate: 6.3,
  escalationRateDelta: -1.1,
};

export const callVolumeSeries = [
  { date: 'Mon', calls: 142, orders: 98 },
  { date: 'Tue', calls: 168, orders: 121 },
  { date: 'Wed', calls: 155, orders: 110 },
  { date: 'Thu', calls: 189, orders: 143 },
  { date: 'Fri', calls: 241, orders: 198 },
  { date: 'Sat', calls: 268, orders: 224 },
  { date: 'Sun', calls: 203, orders: 165 },
];

export const peakHoursSeries = [
  { hour: '10am', calls: 8 },
  { hour: '11am', calls: 22 },
  { hour: '12pm', calls: 51 },
  { hour: '1pm', calls: 47 },
  { hour: '2pm', calls: 19 },
  { hour: '3pm', calls: 12 },
  { hour: '4pm', calls: 15 },
  { hour: '5pm', calls: 38 },
  { hour: '6pm', calls: 74 },
  { hour: '7pm', calls: 91 },
  { hour: '8pm', calls: 68 },
  { hour: '9pm', calls: 34 },
];

export const menuCategories = ['Appetizers', 'Mains', 'Sides', 'Beverages', 'Desserts'];

export const menuItems = [
  {
    id: 'itm_1',
    name: 'Garlic Knots',
    description: 'Warm knots tossed in garlic butter and parmesan.',
    price: 6.5,
    category: 'Appetizers',
    isAvailable: true,
    modifiers: [{ name: 'Extra Marinara', priceDelta: 1.0 }],
  },
  {
    id: 'itm_2',
    name: 'Bruschetta',
    description: 'Toasted baguette, tomato, basil, olive oil.',
    price: 7.0,
    category: 'Appetizers',
    isAvailable: false,
    modifiers: [],
  },
  {
    id: 'itm_3',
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
    id: 'itm_4',
    name: 'Pepperoni Pizza',
    description: 'Classic pepperoni, mozzarella, house tomato sauce.',
    price: 15.5,
    category: 'Mains',
    isAvailable: true,
    modifiers: [{ name: 'Extra Cheese', priceDelta: 1.5 }],
  },
  {
    id: 'itm_5',
    name: 'Chicken Alfredo Pasta',
    description: 'Fettuccine, grilled chicken, creamy alfredo sauce.',
    price: 16.75,
    category: 'Mains',
    isAvailable: true,
    modifiers: [],
  },
  {
    id: 'itm_6',
    name: 'Truffle Fries',
    description: 'Hand-cut fries, truffle oil, parmesan, herbs.',
    price: 8.0,
    category: 'Sides',
    isAvailable: true,
    modifiers: [],
  },
  {
    id: 'itm_7',
    name: 'Caesar Salad',
    description: 'Romaine, parmesan, croutons, house caesar dressing.',
    price: 9.0,
    category: 'Sides',
    isAvailable: true,
    modifiers: [{ name: 'Add Grilled Chicken', priceDelta: 3.0 }],
  },
  {
    id: 'itm_8',
    name: 'San Pellegrino',
    description: 'Sparkling mineral water, 500ml.',
    price: 3.5,
    category: 'Beverages',
    isAvailable: true,
    modifiers: [],
  },
  {
    id: 'itm_9',
    name: 'House Red Wine (Glass)',
    description: 'Chianti, glass pour.',
    price: 9.0,
    category: 'Beverages',
    isAvailable: false,
    modifiers: [],
  },
  {
    id: 'itm_10',
    name: 'Tiramisu',
    description: 'Espresso-soaked ladyfingers, mascarpone, cocoa.',
    price: 8.5,
    category: 'Desserts',
    isAvailable: true,
    modifiers: [],
  },
  {
    id: 'itm_11',
    name: 'Cannoli',
    description: 'Crisp shell, sweet ricotta filling, pistachio.',
    price: 6.0,
    category: 'Desserts',
    isAvailable: true,
    modifiers: [],
  },
];

export const callLogs = [
  {
    id: 'call_1',
    customerPhone: '+1 (628) 555-0192',
    durationSeconds: 132,
    status: 'completed',
    createdAt: new Date(Date.now() - 6 * 60 * 1000).toISOString(),
    orderTotal: 27.0,
    recordingUrl: '',
    transcript: [
      { role: 'agent', text: 'Thanks for calling Bella Fiamma, this is VOZ AI, how can I help?', timestampSeconds: 0 },
      { role: 'customer', text: 'Hi, can I get a large pepperoni pizza and truffle fries?', timestampSeconds: 4 },
      { role: 'agent', text: 'Absolutely — one pepperoni pizza and truffle fries. Want to add a beverage for $2?', timestampSeconds: 9 },
      { role: 'customer', text: 'Sure, add a San Pellegrino. No onions on the pizza please.', timestampSeconds: 14 },
      { role: 'agent', text: 'Got it — no onions, extra sauce on the side. Your total is $27.00, ready in about 20 minutes.', timestampSeconds: 20 },
      { role: 'customer', text: 'Perfect, thank you!', timestampSeconds: 26 },
    ],
    orderPayload: {
      items: [
        { name: 'Pepperoni Pizza', quantity: 1, unitPrice: 15.5, specialInstructions: 'No onions, extra sauce on side' },
        { name: 'Truffle Fries', quantity: 1, unitPrice: 8.0 },
        { name: 'San Pellegrino', quantity: 1, unitPrice: 3.5 },
      ],
      totalAmount: 27.0,
    },
  },
  {
    id: 'call_2',
    customerPhone: '+1 (510) 555-0147',
    durationSeconds: 58,
    status: 'transferred',
    createdAt: new Date(Date.now() - 22 * 60 * 1000).toISOString(),
    orderTotal: 0,
    recordingUrl: '',
    transcript: [
      { role: 'agent', text: 'Thanks for calling Bella Fiamma, this is VOZ AI.', timestampSeconds: 0 },
      { role: 'customer', text: 'I need to speak to a manager about a catering order.', timestampSeconds: 3 },
      { role: 'agent', text: 'Of course, transferring you to our team now.', timestampSeconds: 7 },
    ],
    orderPayload: null,
  },
  {
    id: 'call_3',
    customerPhone: '+1 (415) 555-0177',
    durationSeconds: 12,
    status: 'failed',
    createdAt: new Date(Date.now() - 41 * 60 * 1000).toISOString(),
    orderTotal: 0,
    recordingUrl: '',
    transcript: [
      { role: 'agent', text: 'Thanks for calling Bella Fiamma, this is VOZ AI.', timestampSeconds: 0 },
    ],
    orderPayload: null,
  },
  {
    id: 'call_4',
    customerPhone: '+1 (650) 555-0121',
    durationSeconds: 174,
    status: 'completed',
    createdAt: new Date(Date.now() - 68 * 60 * 1000).toISOString(),
    orderTotal: 43.25,
    recordingUrl: '',
    transcript: [
      { role: 'agent', text: 'Thanks for calling Bella Fiamma, this is VOZ AI, how can I help?', timestampSeconds: 0 },
      { role: 'customer', text: "I'd like two margherita pizzas with extra cheese, and a tiramisu.", timestampSeconds: 5 },
      { role: 'agent', text: 'Two margherita pizzas with extra cheese, and one tiramisu. Anything to drink?', timestampSeconds: 12 },
      { role: 'customer', text: 'No thanks, that is it.', timestampSeconds: 17 },
      { role: 'agent', text: 'Your total comes to $43.25. See you in 25 minutes!', timestampSeconds: 22 },
    ],
    orderPayload: {
      items: [
        { name: 'Margherita Pizza', quantity: 2, unitPrice: 14.0, modifiers: [{ name: 'Extra Cheese', priceDelta: 1.5 }] },
        { name: 'Tiramisu', quantity: 1, unitPrice: 8.5 },
      ],
      totalAmount: 43.25,
    },
  },
  {
    id: 'call_5',
    customerPhone: '+1 (925) 555-0163',
    durationSeconds: 84,
    status: 'completed',
    createdAt: new Date(Date.now() - 95 * 60 * 1000).toISOString(),
    orderTotal: 19.0,
    recordingUrl: '',
    transcript: [
      { role: 'agent', text: 'Thanks for calling Bella Fiamma, this is VOZ AI.', timestampSeconds: 0 },
      { role: 'customer', text: 'One caesar salad with grilled chicken please.', timestampSeconds: 4 },
      { role: 'agent', text: 'Got it, caesar salad with grilled chicken. Total is $19.00 including tax.', timestampSeconds: 10 },
    ],
    orderPayload: {
      items: [{ name: 'Caesar Salad', quantity: 1, unitPrice: 9.0, modifiers: [{ name: 'Add Grilled Chicken', priceDelta: 3.0 }] }],
      totalAmount: 19.0,
    },
  },
];

export const orders = [
  {
    id: 'ord_1',
    callLogId: 'call_1',
    customerPhone: '+1 (628) 555-0192',
    createdAt: new Date(Date.now() - 6 * 60 * 1000).toISOString(),
    status: 'new',
    totalAmount: 27.0,
    items: [
      { name: 'Pepperoni Pizza', quantity: 1, unitPrice: 15.5, modifiers: [], specialInstructions: 'No onions, extra sauce on side' },
      { name: 'Truffle Fries', quantity: 1, unitPrice: 8.0, modifiers: [], specialInstructions: '' },
      { name: 'San Pellegrino', quantity: 1, unitPrice: 3.5, modifiers: [], specialInstructions: '' },
    ],
  },
  {
    id: 'ord_2',
    callLogId: 'call_4',
    customerPhone: '+1 (650) 555-0121',
    createdAt: new Date(Date.now() - 68 * 60 * 1000).toISOString(),
    status: 'preparing',
    totalAmount: 43.25,
    items: [
      { name: 'Margherita Pizza', quantity: 2, unitPrice: 14.0, modifiers: [{ name: 'Extra Cheese', priceDelta: 1.5 }], specialInstructions: 'Extra crispy crust' },
      { name: 'Tiramisu', quantity: 1, unitPrice: 8.5, modifiers: [], specialInstructions: '' },
    ],
  },
  {
    id: 'ord_3',
    callLogId: 'call_5',
    customerPhone: '+1 (925) 555-0163',
    createdAt: new Date(Date.now() - 95 * 60 * 1000).toISOString(),
    status: 'preparing',
    totalAmount: 19.0,
    items: [
      { name: 'Caesar Salad', quantity: 1, unitPrice: 9.0, modifiers: [{ name: 'Add Grilled Chicken', priceDelta: 3.0 }], specialInstructions: 'Dressing on the side' },
    ],
  },
  {
    id: 'ord_4',
    customerPhone: '+1 (415) 555-0188',
    createdAt: new Date(Date.now() - 130 * 60 * 1000).toISOString(),
    status: 'completed',
    totalAmount: 24.0,
    items: [{ name: 'Truffle Fries', quantity: 3, unitPrice: 8.0, modifiers: [], specialInstructions: '' }],
  },
  {
    id: 'ord_5',
    customerPhone: '+1 (669) 555-0155',
    createdAt: new Date(Date.now() - 150 * 60 * 1000).toISOString(),
    status: 'completed',
    totalAmount: 31.5,
    items: [
      { name: 'Chicken Alfredo Pasta', quantity: 1, unitPrice: 16.75, modifiers: [], specialInstructions: '' },
      { name: 'Garlic Knots', quantity: 2, unitPrice: 6.5, modifiers: [{ name: 'Extra Marinara', priceDelta: 1.0 }], specialInstructions: '' },
    ],
  },
];

export const defaultAiPromptSettings = {
  systemPrompt:
    'You are the VOZ AI voice agent for Bella Fiamma Pizzeria. Always ask if they want to add a beverage for $2. Confirm the full order before ending the call. If the customer sounds frustrated or asks for a manager, transfer immediately.',
  fallbackHumanPhone: '+1 (415) 555-0199',
  upsellEnabled: true,
  confidenceThreshold: 0.6,
};
