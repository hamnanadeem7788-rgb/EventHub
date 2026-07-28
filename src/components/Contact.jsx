import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
    const navigate = useNavigate();

const [form, setForm] = useState({
  name: "",
  email: "",
  subject: "",
  message: "",
});

const [success, setSuccess] = useState("");

const handleChange = (e) => {
  setForm({
    ...form,
    [e.target.name]: e.target.value,
  });
};

const handleSubmit = (e) => {
  e.preventDefault();

  if (
    !form.name ||
    !form.email ||
    !form.subject ||
    !form.message
  ) {
    alert("Please fill all fields.");
    return;
  }

  setSuccess("Message Sent Successfully!");

  // 2 sec baad form clear
  setTimeout(() => {
    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  }, 2000);

  // 3 sec baad Home page
  setTimeout(() => {
    navigate("/");
  }, 2000);
};
  return (
    <section className="contact-section">

      <h1 className="contact-heading">Contact Us</h1>

      <p className="contact-subtitle">
        We'd love to hear from you!
      </p>

      <div className="contact-container">

        <form className="contact-form" onSubmit={handleSubmit}>

          <input
  type="text"
  name="name"
  placeholder="Your Name"
  value={form.name}
  onChange={handleChange}
/>

          <input
  type="email"
  name="email"
  placeholder="Your Email"
  value={form.email}
  onChange={handleChange}
/>

         <input
  type="text"
  name="subject"
  placeholder="Subject"
  value={form.subject}
  onChange={handleChange}
/>
          <textarea
  rows="6"
  name="message"
  placeholder="Your Message"
  value={form.message}
  onChange={handleChange}
/>

         <button type="submit">
  Send Message
</button>
{success && (
  <p className="success-message">
    {success}
  </p>
)}

        </form>

        <div className="contact-info">

          <div className="info-box">
            <FaEnvelope className="contact-icon" />
            <span>info@eventhub.com</span>
          </div>

          <div className="info-box">
            <FaPhoneAlt className="contact-icon" />
            <span>+92 300 1234567</span>
          </div>

          <div className="info-box">
            <FaMapMarkerAlt className="contact-icon" />
            <span>Lahore, Pakistan</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;