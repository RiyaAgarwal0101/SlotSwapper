const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  createEvent,
  getMyEvents,
  updateEventStatus,
  deleteEvent
} = require('../controllers/eventController');

router.use(authMiddleware);

router.post('/', createEvent);
router.get('/', getMyEvents);
router.patch('/:eventId/status', updateEventStatus);
router.delete('/:eventId', deleteEvent);

module.exports = router;
