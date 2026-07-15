import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import Testimonials from "../components/Testimonials";
import usePageTitle from "../hooks/usePageTitle";



function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    api
      .get("/designs/?is_featured=true")
      .then((res) => setFeatured(res.data))
      .catch((err) => console.error(err));
  }, []);

  usePageTitle("Home");

  return (
    <div>
      <section className="hero">
        <h1>FranksFashion</h1>
        <p>Bespoke wedding gowns, native wear &amp; corporate fits — made to measure.</p>
        <div className="hero-buttons">
          <Link to="/gallery" className="btn btn-primary">View Portfolio</Link>
          <Link to="/services" className="btn btn-secondary">Our Services</Link>
        </div>
      </section>

      <section>
        <h2>Featured Work</h2>
        {featured.length === 0 ? (
          <p>No featured designs yet — mark some as "Featured" in the admin.</p>
        ) : (
          <div className="gallery-grid">
            {featured.map((design) => (
              <div className="gallery-item" key={design.id}>
                <img src={design.image} alt={design.title} />
                <h3>{design.title}</h3>
              </div>
            ))}
          </div>
        )}
      </section>
      <Testimonials  />
    </div>
  );
}

export default Home;