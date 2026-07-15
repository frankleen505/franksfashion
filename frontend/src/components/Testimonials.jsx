import { useEffect, useState } from "react";
import api from "../api";

function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    api
      .get("/testimonials/")
      .then((res) => setTestimonials(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (testimonials.length === 0) return null;

  return (
    <section className="testimonials">
      <h2>What Our Clients Say</h2>
      <div className="testimonials-grid">
        {testimonials.map((t) => (
          <div className="testimonial-card" key={t.id}>
            {t.photo && <img src={t.photo} alt={t.customer_name} className="testimonial-photo" />}
            <div className="stars">{"★".repeat(t.rating)}{"☆".repeat(5 - t.rating)}</div>
            <p className="testimonial-message">"{t.message}"</p>
            <p className="testimonial-name">— {t.customer_name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;