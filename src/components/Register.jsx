

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ticket from "../assets/undraw_online-profile_v9c1.svg";
function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    event: "",
    ticket: "",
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
    !form.phone ||
    !form.event ||
    !form.ticket
  ) {
    alert("Please fill all fields.");
    return;
  }

  // Email Validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(form.email)) {
    alert("Please enter a valid email.");
    return;
  }

  // Phone Validation (10–15 digits)
  const phonePattern = /^[0-9]{10,15}$/;

  if (!phonePattern.test(form.phone)) {
    alert("Please enter a valid phone number.");
    return;
  }

  setSuccess("Registration Successful!");

  // Form Reset after 2 sec
  setTimeout(() => {
    setForm({
      name: "",
      email: "",
      phone: "",
      event: "",
      ticket: "",
    });
  }, 2000);

  // Redirect Home after 3 sec
  setTimeout(() => {
    navigate("/");
  }, 3000);
};

  return (
    <section className="register-section">

      <div className="register-container">

        <div className="register-image">
          <img src={ticket} alt="Ticket" />
        </div>

        <div className="register-form">

          <h1>Register for an Event</h1>

          <p>
            Fill out the form below to secure your spot.
          </p>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
            />

            <select
              name="event"
              value={form.event}
              onChange={handleChange}
            >
              <option value="">Select Event</option>
              <option>AI Revolution 2026</option>
              <option>Future Leaders Summit</option>
              <option>Marketing Mastery</option>
              <option>Creative Minds Meetup</option>
            </select>

            <select
              name="ticket"
              value={form.ticket}
              onChange={handleChange}
            >
              <option value="">Ticket Type</option>
              <option>Standard</option>
              <option>VIP</option>
              <option>Premium</option>
            </select>

            <button type="submit">
              Submit Registration
            </button>

            {success && (
              <p className="success-message">
                {success}
              </p>
            )}

          </form>

        </div>

      </div>

    </section>
  );
}

export default Register;