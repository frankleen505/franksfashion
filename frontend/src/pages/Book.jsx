import { useEffect, useState } from "react";
import api from "../api";
import usePageTitle from "../hooks/usePageTitle";

function Book() {
  const [services, setServices] = useState([]);
  const [formData, setFormData] = useState({
    full_name: "",
    phone_number: "",
    email: "",
    service: "",
    preferred_date: "",
    message: "",
  });

  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errors, setErrors] = useState({});

  useEffect(() => {
    api
      .get("/services/")
      .then((res) => setServices(res.data))
      .catch((err) => console.error(err));
  }, []);
  usePageTitle("Book an Appointment");
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("submitting");
    setErrors({});

    api
      .post("/appointments/", formData)
      .then(() => {
        setStatus("success");
        setFormData({
          full_name: "",
          phone_number: "",
          email: "",
          service: "",
          preferred_date: "",
          message: "",
        });
      })
      .catch((err) => {
        setStatus("error");
        if (err.response && err.response.data) {
          setErrors(err.response.data);
        }
        console.error(err);
      });
  };

  if (status === "success") {
    return (
      <div className="form-success">
        <h2>Thank you! 🎉</h2>
        <p>Your appointment request has been received. We'll reach out to confirm the details soon.</p>
        <button className="btn btn-primary" onClick={() => setStatus("idle")}>
          Book Another
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1>Book an Appointment</h1>
      <p>Fill in your details and we'll get in touch to confirm.</p>

      <form className="booking-form" onSubmit={handleSubmit}>
        <label>
          Full Name
          <input
            type="text"
            name="full_name"
            value={formData.full_name}
            onChange={handleChange}
            required
          />
          {errors.full_name && <span className="field-error">{errors.full_name[0]}</span>}
        </label>

        <label>
          Phone Number
          <input
            type="tel"
            name="phone_number"
            value={formData.phone_number}
            onChange={handleChange}
            required
          />
          {errors.phone_number && <span className="field-error">{errors.phone_number[0]}</span>}
        </label>

        <label>
          Email (optional)
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </label>

        <label>
          Service
          <select name="service" value={formData.service} onChange={handleChange} required>
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>{s.title}</option>
            ))}
          </select>
        </label>

        <label>
          Preferred Date
          <input
            type="date"
            name="preferred_date"
            value={formData.preferred_date}
            onChange={handleChange}
            required
          />
          {errors.preferred_date && <span className="field-error">{errors.preferred_date[0]}</span>}
        </label>

        <label>
          Message (optional)
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="4"
          />
        </label>

        <button type="submit" className="btn btn-primary" disabled={status === "submitting"}>
          {status === "submitting" ? "Submitting..." : "Submit Request"}
        </button>

        {status === "error" && Object.keys(errors).length === 0 && (
          <p className="field-error">Something went wrong. Please try again.</p>
        )}
      </form>
    </div>
  );
}

export default Book;