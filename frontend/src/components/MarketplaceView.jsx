import React, { useEffect, useState } from 'react';
import { getSwappableSlots, createSwapRequest} from '../api/swaps';
import { getMyEvents } from '../api/events';
const MarketplaceView = () => {
  const [slots, setSlots] = useState([]);
  const [mySlots, setMySlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedMySlotId, setSelectedMySlotId] = useState('');

  const fetchSlots = async () => {
    const res = await getSwappableSlots();
    setSlots(res.data);
  };

  const fetchMySlots = async () => {
    const res = await getMyEvents();
    setMySlots(res.data.filter(s => s.status === 'SWAPPABLE'));
  };

  useEffect(() => {
    fetchSlots();
    fetchMySlots();
  }, []);

  const requestSwap = async () => {
    if(!selectedMySlotId){
      alert('Select one of your swappable slots to offer');
      return;
    }
    try {
      await createSwapRequest(selectedMySlotId, selectedSlot._id);
      alert('Swap request sent');
      setSelectedSlot(null);
      fetchSlots();
      fetchMySlots();
    } catch(err) {
      alert(err.response?.data?.message || 'Swap request failed');
    }
  };

  return (
    <div>
      <h2>Marketplace</h2>
      <ul>
        {slots.map(slot => (
          <li key={slot._id}>
            <b>{slot.title}</b> by {slot.owner.name} | 
            {new Date(slot.startTime).toLocaleString()} - {new Date(slot.endTime).toLocaleString()}
            <button onClick={() => setSelectedSlot(slot)}>Request Swap</button>
          </li>
        ))}
      </ul>

      {selectedSlot && (
        <div style={{ border: '1px solid gray', padding: 10, marginTop: 10 }}>
          <h3>Offer your slot in exchange for:</h3>
          <p>
            <b>{selectedSlot.title}</b> by {selectedSlot.owner.name} | 
            {new Date(selectedSlot.startTime).toLocaleString()} - {new Date(selectedSlot.endTime).toLocaleString()}
          </p>

          <select onChange={e => setSelectedMySlotId(e.target.value)} value={selectedMySlotId}>
            <option value="">Select your slot</option>
            {mySlots.map(slot => (
              <option key={slot._id} value={slot._id}>
                {slot.title} | {new Date(slot.startTime).toLocaleString()} - {new Date(slot.endTime).toLocaleString()}
              </option>
            ))}
          </select>
          <button onClick={requestSwap}>Send Swap Request</button>
          <button onClick={() => setSelectedSlot(null)}>Cancel</button>
        </div>
      )}
    </div>
  );
};

export default MarketplaceView;
