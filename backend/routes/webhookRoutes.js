const express = require('express');
const { handleLiveKitCallEnd } = require('../controllers/webhookController');

const router = express.Router();

router.post('/livekit-call-end', handleLiveKitCallEnd);

module.exports = router;
