import { useEffect, useState } from "react";
import api from "../api";
import Spinner from "../components/Spinner";
import usePageTitle from "../hooks/usePageTitle";

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/services/")
      .then((res) => {
        setServices(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);
  usePageTitle("Services");
  if (loading) return <Spinner />;

  return (
    <div>
      <h1>Our Services</h1>
      <div className="services-grid">
        {services.map((service) => (
          <div className="service-card" key={service.id}>
            {service.image && <img src={service.image} alt={service.title} />}
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            {service.price_from && (
              <p className="price">From ₦{Number(service.price_from).toLocaleString()}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;