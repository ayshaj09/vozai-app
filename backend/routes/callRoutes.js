const express = require('express');
const { getCalls, getCallById } = require('../controllers/callController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.get('/', getCalls);
router.get('/:id', getCallById);

module.exports = router;
