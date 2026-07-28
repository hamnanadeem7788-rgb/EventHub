import { Link } from "react-router-dom";

import logo from "../assets/logo-removebg-preview (1).png";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <img src={logo} alt="Event Logo" />
      </div>

      <ul className="nav-links">

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/events">Events</Link>
        </li>

        {/* Baaki pages baad me banayenge */}
         <li><Link to="/schedule">Schedule</Link></li>

         <li><Link to="/gallery">Gallery</Link></li>

        <li><Link to="/faq">FAQ</Link></li>

        <li><Link to="/contact">Contact</Link></li>

      </ul>

      <Link to="/register">
  <button className="ticket-btn">
    Get Ticket
  </button>
</Link>
    </nav>
  );
}

export default Navbar;