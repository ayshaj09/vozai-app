const express = require('express');
const { handleLiveKitCallEnd } = require('../controllers/webhookController');
const { requireAgentSecret } = require('../middleware/agentAuthMiddleware');

const router = express.Router();

router.post('/livekit-call-end', requireAgentSecret, handleLiveKitCallEnd);

module.exports = router;
