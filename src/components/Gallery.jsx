import { useState } from "react";

import gallery from "../assets/gallery.jpg";
import gallery2 from "../assets/gallery2.jpg";
import gallery3 from "../assets/gallery3.jpg";
import gallery4 from "../assets/gallery4.jpg";
import gallery5 from "../assets/gallery5.jpg";
import gallery6 from "../assets/gallery6.jpg";
import gallery7 from "../assets/gallery7.jpg";
import gallery8 from "../assets/gallery8.jpg";
import gallery9 from "../assets/gallery9.jpg";

function Gallery() {

  const images = [
    {
      image: gallery,
      category: "Conference"
    },
    {
      image: gallery2,
      category: "Networking"
    },
    {
      image: gallery3,
      category: "Workshop"
    },
    {
      image: gallery4,
      category: "Conference"
    },
    {
      image: gallery5,
      category: "Networking"
    },
    {
      image: gallery6,
      category: "Workshop"
    },
    {
      image: gallery7,
      category: "Behind"
    },
    {
      image: gallery8,
      category: "Conference"
    },
    {
      image: gallery9,
      category: "Behind"
    }
  ];

  const [category, setCategory] = useState("All");
  const [visible, setVisible] = useState(6);

  const filteredImages =
    category === "All"
      ? images
      : images.filter((item) => item.category === category);

  return (
    <section className="gallery-section">

      <h1 className="gallery-heading">Event Gallery</h1>

      <div className="gallery-tabs">

        <button
          className={category === "All" ? "active-gallery" : ""}
          onClick={() => setCategory("All")}
        >
          All
        </button>

        <button
          className={category === "Conference" ? "active-gallery" : ""}
          onClick={() => setCategory("Conference")}
        >
          Conferences
        </button>

        <button
          className={category === "Workshop" ? "active-gallery" : ""}
          onClick={() => setCategory("Workshop")}
        >
          Workshops
        </button>

        <button
          className={category === "Networking" ? "active-gallery" : ""}
          onClick={() => setCategory("Networking")}
        >
          Networking
        </button>

        <button
          className={category === "Behind" ? "active-gallery" : ""}
          onClick={() => setCategory("Behind")}
        >
          Behind the Scenes
        </button>

      </div>

      <div className="gallery-grid">

        {filteredImages.slice(0, visible).map((item, index) => (

          <div className="gallery-card" key={index}>
            <img src={item.image} alt="gallery" />
          </div>

        ))}

      </div>

      {visible < filteredImages.length && (

        <div className="load-btn">

          <button onClick={() => setVisible(visible + 3)}>
            Load More
          </button>

        </div>

      )}

    </section>
  );
}

export default Gallery;