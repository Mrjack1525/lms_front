import React from 'react';
import './Events.css';

const Events = () => {
  return (
    <section id="events" className="events-section">
      <h2 className="section-title">Upcoming Events <img src="/event-books.jpg" alt="Library Event" /></h2>
      <div className="events-content">
        <div className="events-text">
          <h4>POSTER-MAKING CONTEST</h4>
          <p>
            Join our annual celebration of all things art and literature.
            Winners will be announced on August 31. Click here for more details.
          </p>
          <h4>MEET AND GREET STELLA ORNELAS</h4>
          <p>
            Award-winning poet Stella Ornelas is dropping by on March 10, 7 PM.
            She will be reading from her new collection, <i>Spring</i>,
            and signing copies. Buy tickets now!
          </p>
          <h4>STORY TIME WITH FRIENDS</h4>
          <p>
            Read books and spend time with kids for an afternoon in an event
            hosted by the Lily River Children’s Foundation. Volunteer now.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Events;
