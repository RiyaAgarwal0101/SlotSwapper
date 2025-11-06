const Event = require('../models/Event');
const SwapRequest = require('../models/SwapRequest');

exports.getSwappableSlots = async (req, res) => {
  try {
    const slots = await Event.find({
      status: 'SWAPPABLE',
      owner: { $ne: req.user }
    }).populate('owner', 'name email');
    res.json(slots);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createSwapRequest = async (req, res) => {
  const { mySlotId, theirSlotId } = req.body;

  try {
    const mySlot = await Event.findOne({ _id: mySlotId, owner: req.user });
    const theirSlot = await Event.findById(theirSlotId);

    if(!mySlot || !theirSlot) {
      return res.status(404).json({ message: 'One or both slots not found' });
    }
    if(mySlot.status !== 'SWAPPABLE' || theirSlot.status !== 'SWAPPABLE') {
      return res.status(400).json({ message: 'Both slots must be SWAPPABLE' });
    }
    if(String(mySlot.owner) === String(theirSlot.owner)) {
      return res.status(400).json({ message: 'Cannot swap slots with yourself' });
    }

    const swapRequest = new SwapRequest({
      mySlot: mySlot._id,
      theirSlot: theirSlot._id,
      requester: req.user,
      responder: theirSlot.owner,
      status: 'PENDING'
    });

    await swapRequest.save();
    mySlot.status = 'SWAP_PENDING';
    theirSlot.status = 'SWAP_PENDING';

    await mySlot.save();
    await theirSlot.save();

    res.json(swapRequest);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.respondSwapRequest = async (req, res) => {
  const { requestId } = req.params;
  const { accept } = req.body;

  try {
    const swapRequest = await SwapRequest.findById(requestId)
      .populate('mySlot')
      .populate('theirSlot');

    if(!swapRequest) {
      return res.status(404).json({ message: 'Swap request not found' });
    }

    if(String(swapRequest.responder) !== req.user) {
      return res.status(403).json({ message: 'Not authorized for this request' });
    }

    if(swapRequest.status !== 'PENDING') {
      return res.status(400).json({ message: 'Request already processed' });
    }

    if(!accept) {
      swapRequest.status = 'REJECTED';
      swapRequest.mySlot.status = 'SWAPPABLE';
      swapRequest.theirSlot.status = 'SWAPPABLE';

      await swapRequest.mySlot.save();
      await swapRequest.theirSlot.save();
      await swapRequest.save();

      return res.json({ message: 'Swap request rejected' });
    }
    const mySlotOwner = swapRequest.mySlot.owner;
    swapRequest.mySlot.owner = swapRequest.theirSlot.owner;
    swapRequest.theirSlot.owner = mySlotOwner;

    swapRequest.mySlot.status = 'BUSY';
    swapRequest.theirSlot.status = 'BUSY';

    swapRequest.status = 'ACCEPTED';

    await swapRequest.mySlot.save();
    await swapRequest.theirSlot.save();
    await swapRequest.save();

    res.json({ message: 'Swap accepted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getIncomingRequests = async (req, res) => {
  try {
    const requests = await SwapRequest.find({ responder: req.user, status: 'PENDING' })
      .populate('mySlot theirSlot requester responder');
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getOutgoingRequests = async (req, res) => {
  try {
    const requests = await SwapRequest.find({ requester: req.user })
      .populate('mySlot theirSlot requester responder');
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

