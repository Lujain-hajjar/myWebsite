// components/Footer.js
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-info">
            <h3>Portfolio</h3>
            <p>
              Creating beautiful visual experiences that tell your unique story.
            </p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#portfolio">Portfolio</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Get In Touch</h4>
            <p>📧 lujainlalhajjar@gmsil.com</p>
            <p>📞 +963936832597</p>
            <p>📍 Salkad, As-Swidaa, Syria</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 Portfolio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
