import './Pages.css';

const About = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <h1>About DevJourney</h1>
        <p className="lead">Empowering entrepreneurs to build, connect, and succeed</p>
      </section>

      <section className="about-content">
        <div className="content-section">
          <h2>Our Mission</h2>
          <p>
            DevJourney is dedicated to connecting aspiring entrepreneurs, developers, and innovators
            with the resources, teammates, and support they need to turn their startup ideas into
            successful businesses.
          </p>
        </div>

        <div className="content-section">
          <h2>What We Do</h2>
          <p>
            We provide a comprehensive platform where you can:
          </p>
          <ul className="feature-list">
            <li>Find and connect with talented co-founders and team members</li>
            <li>Discover and join exciting startup projects</li>
            <li>Access valuable resources including cloud credits, tools, and legal templates</li>
            <li>Participate in competitions and hackathons with amazing prizes</li>
            <li>Learn through our curated training programs and workshops</li>
            <li>Network with investors, mentors, and fellow entrepreneurs</li>
          </ul>
        </div>

        <div className="content-section">
          <h2>Our Vision</h2>
          <p>
            We envision a world where anyone with a great idea has access to the people, resources,
            and knowledge needed to bring that idea to life. DevJourney is more than a platform—it's
            a community of dreamers, builders, and doers working together to shape the future.
          </p>
        </div>

        <div className="stats-section">
          <div className="stat">
            <h3>10,000+</h3>
            <p>Active Members</p>
          </div>
          <div className="stat">
            <h3>2,500+</h3>
            <p>Projects Created</p>
          </div>
          <div className="stat">
            <h3>500+</h3>
            <p>Success Stories</p>
          </div>
          <div className="stat">
            <h3>$50M+</h3>
            <p>Funding Raised</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
