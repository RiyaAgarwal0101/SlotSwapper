import api from './api';

export const getSwappableSlots = () => api.get('/swap/swappable-slots');
export const createSwapRequest = (mySlotId, theirSlotId) => 
  api.post('/swap/swap-request', { mySlotId, theirSlotId });
export const respondSwapRequest = (requestId, accept) =>
  api.post(`/swap/swap-response/${requestId}`, { accept });
export const getIncomingRequests = () => api.get('/swap/requests/incoming');
export const getOutgoingRequests = () => api.get('/swap/requests/outgoing');
