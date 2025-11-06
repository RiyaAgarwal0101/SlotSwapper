const Event = require('../models/Event');

exports.createEvent = async (req, res) => {
  const { title, startTime, endTime } = req.body;
  try {
    const event = new Event({
      title, 
      startTime, 
      endTime,
      owner: req.user,
      status: 'BUSY'
    });
    await event.save();
    res.json(event);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getMyEvents = async (req, res) => {
  try {
    const events = await Event.find({ owner: req.user });
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateEventStatus = async (req, res) => {
  const { eventId } = req.params;
  const { status } = req.body; // Expects BUSY or SWAPPABLE

  if(!['BUSY', 'SWAPPABLE'].includes(status)) {
    return res.status(400).json({ message: 'Invalid status' });
  }

  try {
    const event = await Event.findOne({ _id: eventId, owner: req.user });
    if(!event) return res.status(404).json({ message: 'Event not found' });

    event.status = status;
    await event.save();

    res.json(event);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteEvent = async (req, res) => {
  const { eventId } = req.params;
  try {
    const event = await Event.findOneAndDelete({ _id: eventId, owner: req.user });
    if(!event) return res.status(404).json({ message: 'Event not found' });
    res.json({ message: 'Event deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

