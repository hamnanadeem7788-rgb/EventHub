import { useState, useEffect } from "react";
function Hero() {
  const eventDate = new Date("December 31, 2026 23:59:59").getTime();

const calculateTime = () => {
  const now = new Date().getTime();
  const distance = eventDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor(
    (distance % (1000 * 60 * 60)) / (1000 * 60)
  );
  const seconds = Math.floor(
    (distance % (1000 * 60)) / 1000
  );

  return { days, hours, minutes, seconds };
};

const [timeLeft, setTimeLeft] = useState(calculateTime());

useEffect(() => {
  const timer = setInterval(() => {
    setTimeLeft(calculateTime());
  }, 1000);

  return () => clearInterval(timer);
}, []);
  return (
    <section className="hero" id="home">
      <div className="overlay"></div>

      <div className="hero-content">

        {/* Left Side */}
        <div className="left-content">

          <p className="hero-tag">
            WELCOME TO EVENTHUB
          </p>

          <h1>
            Experience The Biggest
            <span> Club Event 2026</span>
          </h1>

          <p className="hero-text">
            Join thousands of innovators, developers and entrepreneurs
            for an unforgettable experience filled with inspiration,
            networking and cutting-edge technology.
          </p>

          <div className="hero-buttons">
            <button className="explore-btn">
              Explore Events
            </button>

            <button className="schedule-btn">
              View Schedule
            </button>
          </div>

        </div>

        {/* Right Side */}
        <div className="right-content">

          <div className="countdown-box">

            <div className="timer-item">
              <h2>{timeLeft.days}</h2>
                 <span>Days</span>
            </div>

            <div className="timer-item">
              <h2>{timeLeft.hours}</h2>
             <span>Hours</span>
            </div>

            <div className="timer-item">
              <h2>{timeLeft.minutes}</h2>
                <span>Minutes</span>
            </div>

            <div className="timer-item">
              <h2>{timeLeft.seconds}</h2>
              <span>Seconds</span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;