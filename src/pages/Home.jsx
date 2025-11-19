import { Link } from 'react-router-dom';
import Button from '../components/common/Button/Button';
import './Pages.css';

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to <span className="gradient-text">DevJourney</span>
          </h1>
          <p className="hero-subtitle">
            Your startup journey starts here. Connect with talented teammates,
            join exciting teams, and turn your ideas into reality.
          </p>
          <div className="hero-buttons">
            <Link to="/register">
              <Button>Get Started</Button>
            </Link>
            <Link to="/about">
              <Button variant="secondary">Learn More</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="features-section">
        <h2 className="section-title">What We Offer</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>Find Teammates</h3>
            <p>Connect with skilled developers, designers, and entrepreneurs</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Join Teams</h3>
            <p>Discover exciting projects and contribute your expertise</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💡</div>
            <h3>Get Support</h3>
            <p>Access resources, tools, and guidance for your startup</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🏆</div>
            <h3>Competitions</h3>
            <p>Participate in hackathons and startup challenges</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎓</div>
            <h3>Learn & Grow</h3>
            <p>Access training programs and educational content</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤝</div>
            <h3>Network</h3>
            <p>Attend events and connect with investors and mentors</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Start Your Journey?</h2>
        <p>Join thousands of entrepreneurs building the future</p>
        <Link to="/register">
          <Button>Join Now - It's Free</Button>
        </Link>
      </section>
    </div>
  );
};

export default Home;
