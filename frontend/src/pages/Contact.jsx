import usePageTitle from "../hooks/usePageTitle";

function Contact() {
  usePageTitle("Contact");

  return (
    <div>
      <h1>Get in Touch</h1>
      <p>Have a question, or want to discuss a custom piece? Reach out any way that's easiest for you.</p>

      <div className="contact-grid">
        <div className="contact-info">
          <div className="contact-item">
            <strong>📞 Phone / WhatsApp</strong>
            <p><a href="tel:+2347045279249">+234 704 527 9249</a></p>
          </div>
          <div className="contact-item">
            <strong>✉️ Email</strong>
            <p><a href="mailto:franklinchiazam@gmail.com">franklinchiazam@gmail.com</a></p>
          </div>
          <div className="contact-item">
            <strong>📍 Studio Location</strong>
            <p>New Haven, Enugu State, Nigeria</p>
          </div>
          <div className="contact-item">
            <strong>🕐 Hours</strong>
            <p>Mon – Sat: 9am – 6pm</p>
          </div>
        </div>

        <div className="contact-map">
          <iframe
            title="Studio location"
            src="https://www.google.com/maps?q=6.457750030366373, 7.535143751404934&output=embed"
            width="100%"
            height="320"
            style={{ border: 0, borderRadius: "10px" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
}

export default Contact;