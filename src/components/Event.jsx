import { useState } from "react";
import eventsData from "../data/eventsData";
import EventCard from "./EventCard";




function Events() {
console.log(eventsData);
  // Search aur Category ki state
  const [search, setSearch] = useState("");
const [category, setCategory] = useState("All Categories");



  const events = eventsData;
  const [filteredEvents, setFilteredEvents] = useState(events);
  const handleFilter = () => {

  const filtered = events.filter((event) => {

    const searchMatch =
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      event.location.toLowerCase().includes(search.toLowerCase());

    const categoryMatch =
      category === "All Categories" ||
      event.category === category;

    return searchMatch && categoryMatch;
  });

  setFilteredEvents(filtered);
};

  // Search + Category Filter
  

  return (
    <section className="events-section" id="events">

      <h2 className="events-heading">
        Upcoming Events
      </h2>

      <div className="search-filter">

        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>All Categories</option>
          <option>Technology</option>
          <option>Business</option>
          <option>Workshop</option>
        </select>

        <button onClick={handleFilter}>
  Search
</button>

      </div>

      <div className="events-grid">

  {filteredEvents.length > 0 ? (

    filteredEvents.map((event) => (
      <EventCard
        key={event.id}
        id={event.id}
        image={event.image}
        day={event.day}
        month={event.month}
        title={event.title}
        location={event.location}
        date={event.date}
      />
    ))

  ) : (

    <h2
      style={{
        color: "#C79A63",
        textAlign: "center",
        gridColumn: "1 / -1",
        marginTop: "30px"
      }}
    >
      No Events Found
    </h2>

  )}

</div>

    </section>
  );
}

export default Events;