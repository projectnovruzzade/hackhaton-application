import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>DevJourney</h3>
          <p>Your startup journey starts here. Connect, collaborate, and create.</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/find-teammates">Find Teammates</Link></li>
            <li><Link to="/find-teams">Find Teams</Link></li>
            <li><Link to="/competitions-trainings">Competitions</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Support</h4>
          <ul className="footer-links">
            <li><Link to="/project-support">Project Support</Link></li>
            <li><Link to="/networking-events">Events</Link></li>
            <li><a href="mailto:support@devjourney.com">Contact Us</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Legal</h4>
          <ul className="footer-links">
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms of Service</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} DevJourney. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
