const asyncHandler = require('./asyncHandler');

// Shared-secret auth for machine callers that aren't a logged-in admin (the
// Python voice agent). Formalizes what webhookController.js used to check
// inline for the LiveKit webhook alone -- and closes a real gap in that
// check: AGENT_SERVICE_SECRET is now REQUIRED and always enforced, not
// "enforced only if the env var happens to be set."
const requireAgentSecret = asyncHandler(async (req, res, next) => {
  const expected = process.env.AGENT_SERVICE_SECRET;
  if (!expected) {
    res.status(500);
    throw new Error('AGENT_SERVICE_SECRET is not configured on the server');
  }

  const provided = req.headers['x-agent-secret'];
  if (provided !== expected) {
    res.status(401);
    throw new Error('Invalid or missing agent secret');
  }

  next();
});

module.exports = { requireAgentSecret };
