import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";

function EventCard(props) {
  console.log(props);
  console.log(props.id);
  return (
    <div className="events-card">

      <div className="events-image">
        <img src={props.image} alt={props.title} />

        <div className="events-date-badge">
          <h3>{props.day}</h3>
          <span>{props.month}</span>
        </div>
      </div>

      <div className="events-info">

        <h3>{props.title}</h3>

        <p className="location">
          <FaMapMarkerAlt className="icon" />
          {props.location}
        </p>

        <p className="date">
          <FaCalendarAlt className="icon" />
          {props.date}
        </p>

        <Link to={`/event/${props.id}`}>
  <button className="details-btn">
    View Details
  </button>
</Link>

      </div>

    </div>
  );
}

export default EventCard;