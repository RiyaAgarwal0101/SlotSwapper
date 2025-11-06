import api from './api';

export const getMyEvents = () => api.get('/events');
export const createEvent = (data) => api.post('/events', data);
export const updateEventStatus = (eventId, status) => 
  api.patch(`/events/${eventId}/status`, { status });
export const deleteEvent = (eventId) => api.delete(`/events/${eventId}`);