import eventImg from "../assets/event.jpg";
import {
  FaMicrophone,
  FaUsers,
  FaLaptopCode,
  FaAward,
  FaMapMarkerAlt,
  FaClock,
  FaUserFriends,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function FeaturedEvent() {
  return (
    <section className="featured-event" id="events">

      <h2 className="section-title">Featured Event</h2>

      <div className="featured-card">

        <div className="featured-image">
          <img src={eventImg} alt="Event" />

          <div className="event-date">
            <h3>12</h3>
            <span>OCT</span>
          </div>
        </div>

        <div className="featured-info">

          <h2>Future Leaders Summit 2026</h2>

          <p>
            Empowering future leaders through innovation,
            networking and technology.
          </p>

          <div className="event-details">
            <p><FaMapMarkerAlt className="detail-icon" /> Lahore Expo Center</p>

            <p><FaClock className="detail-icon" /> 9:00 AM - 5:00 PM</p>

           <p><FaUserFriends className="detail-icon" /> 1200+ Attendees</p>
          </div>

          <Link to="/contact" className="register-btn">
  Register Now
</Link>
        </div>

      </div>

      <div className="feature-cards">

        <div className="feature-card">
          <FaMicrophone className="feature-icon" />
<h3>Expert Speakers</h3>
          <p>Industry experts share valuable insights.</p>
        </div>

        <div className="feature-card">
          <FaUsers className="feature-icon" />
<h3>Networking</h3>
          <p>Meet professionals and build connections.</p>
        </div>

        <div className="feature-card">
          <FaLaptopCode className="feature-icon" />
<h3>Workshops</h3>
          <p>Hands-on sessions to improve your skills.</p>
        </div>

        <div className="feature-card">
          <FaAward className="feature-icon" />
<h3>Certificates</h3>
          <p>Receive certificates after participation.</p>
        </div>

      </div>

    </section>
  );
}

export default FeaturedEvent;