const express = require('express');
const {
  listRestaurantsForAgent,
  getRestaurantForAgent,
  getMenuForAgent,
  getCustomerForAgent,
  upsertCustomerForAgent,
  getLastOrderForAgent,
  getFavoriteItemForAgent,
  getOrderStatusForAgent,
  updateCallLogForAgent,
} = require('../controllers/agentController');
const { requireAgentSecret } = require('../middleware/agentAuthMiddleware');

const router = express.Router();

router.use(requireAgentSecret);

router.get('/restaurants', listRestaurantsForAgent);
router.get('/restaurant', getRestaurantForAgent);
router.get('/menu', getMenuForAgent);
router.get('/customer', getCustomerForAgent);
router.post('/customer', upsertCustomerForAgent);
router.get('/last-order', getLastOrderForAgent);
router.get('/favorite-item', getFavoriteItemForAgent);
router.get('/order-status', getOrderStatusForAgent);
router.patch('/call/:id', updateCallLogForAgent);

module.exports = router;
