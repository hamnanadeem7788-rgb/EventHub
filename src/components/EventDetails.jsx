import { useParams, Link } from "react-router-dom";
import eventsData from "../data/eventsData";
import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaClock,
  FaUsers
} from "react-icons/fa";

function EventDetails() {

  const { id } = useParams();

  const event = eventsData.find(
    (item) => item.id === Number(id)
  );
console.log("ID:", id);
console.log("Event:", event);
  if (!event) {
    return <h1>Event Not Found</h1>;
  }

  return (
    <section className="event-details-page">

      {/* Hero */}

      <div className="details-hero">

        <img src={event.image} alt={event.title} />

        <div className="details-overlay">

          <div className="details-date">

            <h2>{event.day}</h2>
            <span>{event.month}</span>

          </div>

          <div>

            <h1>{event.title}</h1>

            <p>
              Discover innovation, networking and learning opportunities.
            </p>

          </div>

        </div>

      </div>

      {/* Content */}

      <div className="details-container">

        <div className="details-left">

          <h2>About This Event</h2>

          <p>{event.description}</p>

          <div className="event-info-box">

            <p>
              <FaCalendarAlt className="detail-icon"/>
              {event.date}
            </p>

            <p>
              <FaClock className="detail-icon"/>
              {event.time}
            </p>

            <p>
              <FaMapMarkerAlt className="detail-icon"/>
              {event.location}
            </p>

            <p>
              <FaUsers className="detail-icon"/>
              {event.attendees} Attendees
            </p>

          </div>

          <h2>Event Schedule</h2>

          <div className="timeline">

            <div className="timeline-item">
              <h4>09:00 AM</h4>
              <p>Registration & Welcome</p>
            </div>

            <div className="timeline-item">
              <h4>10:30 AM</h4>
              <p>Keynote Session</p>
            </div>

            <div className="timeline-item">
              <h4>01:00 PM</h4>
              <p>Networking Lunch</p>
            </div>

            <div className="timeline-item">
              <h4>03:00 PM</h4>
              <p>Workshops</p>
            </div>

          </div>

        </div>

        <div className="details-right">

          <h2>Ready to Join?</h2>

          <p>
            Reserve your seat before registration closes.
          </p>

          <Link to="/register">
            <button className="register-btn">
              Register Now
            </button>
          </Link>

        </div>

      </div>

    </section>
  );
}

export default EventDetails;