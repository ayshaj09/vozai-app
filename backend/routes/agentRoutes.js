const express = require('express');
const {
  getMenuForAgent,
  getCustomerForAgent,
  upsertCustomerForAgent,
  getLastOrderForAgent,
  getFavoriteItemForAgent,
  getOrderStatusForAgent,
} = require('../controllers/agentController');
const { requireAgentSecret } = require('../middleware/agentAuthMiddleware');

const router = express.Router();

router.use(requireAgentSecret);

router.get('/menu', getMenuForAgent);
router.get('/customer', getCustomerForAgent);
router.post('/customer', upsertCustomerForAgent);
router.get('/last-order', getLastOrderForAgent);
router.get('/favorite-item', getFavoriteItemForAgent);
router.get('/order-status', getOrderStatusForAgent);

module.exports = router;
