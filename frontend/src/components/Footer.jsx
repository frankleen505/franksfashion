function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <h3>FranksFashion</h3>
          <p>Bespoke fashion, made to measure.</p>
        </div>
        <div className="footer-links">
          <a href="/gallery">Gallery</a>
          <a href="/services">Services</a>
          <a href="/book">Book Now</a>
          <a href="/contact">Contact</a>
        </div>
        <div className="footer-contact">
          <p>📞 +234 704 527 9249</p>
          <p>✉️ franklinchiazam@gmail.com</p>
        </div>
      </div>
      <p className="footer-bottom">© {new Date().getFullYear()} FranksFashion. All rights reserved.</p>
    </footer>
  );
}

export default Footer;