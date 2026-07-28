import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { useState } from "react";

function Footer() {
 const [subscribed, setSubscribed] = useState(false);
 const [email, setEmail] = useState("");

const handleSubscribe = () => {

  if (email.trim() === "") {
    alert("Please enter your email!");
    return;
  }

  setSubscribed(true);

  // 1 second baad button aur input reset
  setTimeout(() => {
    setSubscribed(false);
    setEmail("");
  }, 1000);

  // 1.5 second baad top par scroll
  setTimeout(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, 1500);
};
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Logo & About */}
        <div className="footer-col">
          <h2 className="footer-logo">
            Event<span>Hub</span>
          </h2>

          <p>
            Creating unforgettable event experiences with innovation
            and excellence.
          </p>

          <div className="social-icons">
  <a href="https://facebook.com" target="_blank" rel="noreferrer">
    <FaFacebookF />
  </a>

  <a href="https://linkedin.com" target="_blank" rel="noreferrer">
    <FaLinkedinIn />
  </a>

  <a href="https://instagram.com" target="_blank" rel="noreferrer">
    <FaInstagram />
  </a>

  <a href="https://youtube.com" target="_blank" rel="noreferrer">
    <FaYoutube />
  </a>
</div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#events">Events</a>
          <a href="#schedule">Schedule</a>
          <a href="#gallery">Gallery</a>
          <a href="#faq">FAQ</a>
        </div>

        {/* Categories */}
        <div className="footer-col">
          <h3>Categories</h3>

          <a href="#">Conference</a>
          <a href="#">Workshop</a>
          <a href="#">Networking</a>
          <a href="#">Seminar</a>
        </div>

        {/* Newsletter */}
        <div className="footer-col">
          <h3>Newsletter</h3>

          <p>
            Subscribe to receive updates about upcoming events.
          </p>

          <div className="newsletter">
            <input
  type="email"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

            <button
  className={subscribed ? "subscribed-btn" : "subscribe-btn"}
  onClick={handleSubscribe}
>
  {subscribed ? "Subscribed!" : "Subscribe"}
</button>
          </div>
        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 EventHub. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;