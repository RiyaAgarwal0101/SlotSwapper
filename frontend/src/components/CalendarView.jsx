import React, { useEffect, useState } from 'react';
import { getMyEvents, createEvent, updateEventStatus, deleteEvent } from '../api/events';

const CalendarView = () => {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({ title: '', startTime: '', endTime: '' });

  const fetchEvents = async () => {
    const res = await getMyEvents();
    setEvents(res.data);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const onCreate = async (e) => {
    e.preventDefault();
    try {
      await createEvent(form);
      setForm({ title:'', startTime:'', endTime:'' });
      fetchEvents();
    } catch {
      alert('Create event failed');
    }
  };

  const toggleSwappable = async (event) => {
    try {
      const newStatus = event.status === 'BUSY' ? 'SWAPPABLE' : 'BUSY';
      await updateEventStatus(event._id, newStatus);
      fetchEvents();
    } catch {
      alert('Update status failed');
    }
  };

  const onDelete = async (eventId) => {
    if(window.confirm('Delete event?')) {
      await deleteEvent(eventId);
      fetchEvents();
    }
  };

  return (
    <div>
      <h2>My Events</h2>

      <form onSubmit={onCreate}>
        <input name="title" placeholder="Title" value={form.title} onChange={onChange} required />
        <input name="startTime" type="datetime-local" value={form.startTime} onChange={onChange} required />
        <input name="endTime" type="datetime-local" value={form.endTime} onChange={onChange} required />
        <button type="submit">Add Event</button>
      </form>

      <ul>
        {events.map(event => (
          <li key={event._id}>
            <b>{event.title}</b> | 
            {new Date(event.startTime).toLocaleString()} - {new Date(event.endTime).toLocaleString()} | 
            Status: {event.status}  
            <button onClick={() => toggleSwappable(event)}>
              {event.status === 'BUSY' ? 'Make Swappable' : 'Make Busy'}
            </button>
            <button onClick={() => onDelete(event._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CalendarView;
