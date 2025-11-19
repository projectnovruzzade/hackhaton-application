import { useState } from 'react';
import Button from '../../components/common/Button/Button';
import './UserPages.css';

const NetworkingEvents = () => {
  const [events] = useState([
    {
      id: 1,
      title: 'Startup Meetup - Silicon Valley',
      date: '2024-12-15',
      time: '18:00',
      location: 'San Francisco, CA',
      type: 'In-Person',
      attendees: 85
    },
    {
      id: 2,
      title: 'Virtual Pitch Night',
      date: '2024-11-25',
      time: '19:00',
      location: 'Online',
      type: 'Virtual',
      attendees: 234
    },
    {
      id: 3,
      title: 'Tech Founders Networking',
      date: '2024-11-20',
      time: '17:30',
      location: 'New York, NY',
      type: 'In-Person',
      attendees: 120
    },
    {
      id: 4,
      title: 'Investor Connect Session',
      date: '2024-12-01',
      time: '20:00',
      location: 'Online',
      type: 'Virtual',
      attendees: 156
    }
  ]);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Networking Events</h1>
        <p className="page-subtitle">Connect with founders, investors, and industry experts</p>
      </div>

      <div className="cards-grid">
        {events.map(event => (
          <div key={event.id} className="card event-card">
            <div className="card-badge">{event.type}</div>
            <h3>{event.title}</h3>
            <div className="event-details">
              <p className="event-detail">
                <strong>📅 Date:</strong> {event.date}
              </p>
              <p className="event-detail">
                <strong>🕐 Time:</strong> {event.time}
              </p>
              <p className="event-detail">
                <strong>📍 Location:</strong> {event.location}
              </p>
              <p className="event-detail">
                <strong>👥 Attendees:</strong> {event.attendees}
              </p>
            </div>
            <Button fullWidth>Register</Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NetworkingEvents;
