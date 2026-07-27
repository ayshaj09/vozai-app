const express = require('express');
const {
  getMenuItems,
  createMenuItem,
  updateMenuItem,
  toggleStock,
  deleteMenuItem,
  getAgentPayload,
} = require('../controllers/menuController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.get('/agent-payload', getAgentPayload);
router.get('/', getMenuItems);
router.post('/', createMenuItem);
router.put('/:id', updateMenuItem);
router.put('/:id/toggle-stock', toggleStock);
router.delete('/:id', deleteMenuItem);

module.exports = router;
