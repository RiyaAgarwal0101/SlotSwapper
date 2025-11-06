const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  getSwappableSlots,
  createSwapRequest,
  respondSwapRequest,
  getIncomingRequests,
  getOutgoingRequests
} = require('../controllers/swapController');

router.use(authMiddleware);

router.get('/swappable-slots', getSwappableSlots);
router.post('/swap-request', createSwapRequest);
router.post('/swap-response/:requestId', respondSwapRequest);
router.get('/requests/incoming', getIncomingRequests);
router.get('/requests/outgoing', getOutgoingRequests);

module.exports = router;
