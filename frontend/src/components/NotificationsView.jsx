import React, { useEffect, useState } from 'react';
import { getIncomingRequests, getOutgoingRequests, respondSwapRequest } from '../api/swaps';

const NotificationsView = () => {
  const [incoming, setIncoming] = useState([]);
  const [outgoing, setOutgoing] = useState([]);

  const fetchRequests = async () => {
    const inRes = await getIncomingRequests();
    const outRes = await getOutgoingRequests();
    setIncoming(inRes.data);
    setOutgoing(outRes.data);
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const onRespond = async (requestId, accept) => {
    try {
      await respondSwapRequest(requestId, accept);
      await fetchRequests();
      alert(`Request ${accept ? 'accepted' : 'rejected'}`);
    } catch {
      alert('Error responding to request');
    }
  };

  return (
    <div>
      <h2>Incoming Swap Requests</h2>
      <ul>
        {incoming.length === 0 && <li>No incoming requests</li>}
        {incoming.map(r => (
          <li key={r._id}>
            {r.requester.name} wants to swap their "{r.mySlot.title}" 
            for your "{r.theirSlot.title}".
            <button onClick={() => onRespond(r._id, true)}>Accept</button>
            <button onClick={() => onRespond(r._id, false)}>Reject</button>
          </li>
        ))}
      </ul>

      <h2>Outgoing Swap Requests</h2>
      <ul>
        {outgoing.length === 0 && <li>No outgoing requests</li>}
        {outgoing.map(r => (
          <li key={r._id}>
            Swap request to {r.responder.name} for "{r.theirSlot.title}" - Status: {r.status}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NotificationsView;
