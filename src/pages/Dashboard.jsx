import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Button from '../components/common/Button/Button';
import './Pages.css';

const Dashboard = () => {
  const { user } = useAuth();

  const quickLinks = [
    { title: 'Find Teammates', path: '/find-teammates', icon: '👥', description: 'Connect with talented individuals' },
    { title: 'Find Teams', path: '/find-teams', icon: '🚀', description: 'Join exciting projects' },
    { title: 'Project Support', path: '/project-support', icon: '💡', description: 'Get resources and tools' },
    { title: 'Competitions', path: '/competitions-trainings', icon: '🏆', description: 'Participate and win' },
    { title: 'Events', path: '/networking-events', icon: '🤝', description: 'Network with others' },
    { title: 'Create Post', path: '/create-post', icon: '✍️', description: 'Share with community' }
  ];

  const recentActivity = [
    { id: 1, text: 'You joined the team "EcoTrack"', time: '2 hours ago' },
    { id: 2, text: 'New connection request from John Doe', time: '5 hours ago' },
    { id: 3, text: 'Your post got 15 likes', time: '1 day ago' }
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Welcome back, {user?.name || 'User'}!</h1>
          <p className="dashboard-subtitle">Here's what's happening with your journey</p>
        </div>
        <Link to="/profile">
          <Button variant="secondary">View Profile</Button>
        </Link>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-main">
          <section className="dashboard-section">
            <h2>Quick Actions</h2>
            <div className="quick-links-grid">
              {quickLinks.map((link, index) => (
                <Link to={link.path} key={index} className="quick-link-card">
                  <div className="quick-link-icon">{link.icon}</div>
                  <h3>{link.title}</h3>
                  <p>{link.description}</p>
                </Link>
              ))}
            </div>
          </section>

          <section className="dashboard-section">
            <h2>Recent Activity</h2>
            <div className="activity-list">
              {recentActivity.map(activity => (
                <div key={activity.id} className="activity-item">
                  <p>{activity.text}</p>
                  <span className="activity-time">{activity.time}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="dashboard-sidebar">
          <div className="sidebar-card">
            <h3>Your Stats</h3>
            <div className="stats-list">
              <div className="stat-item">
                <span className="stat-label">Connections</span>
                <span className="stat-value">24</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Teams Joined</span>
                <span className="stat-value">3</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Posts</span>
                <span className="stat-value">7</span>
              </div>
            </div>
          </div>

          <div className="sidebar-card">
            <h3>Upcoming Events</h3>
            <div className="events-list">
              <div className="event-item">
                <p>Virtual Pitch Night</p>
                <span>Nov 25, 2024</span>
              </div>
              <div className="event-item">
                <p>Tech Founders Networking</p>
                <span>Nov 20, 2024</span>
              </div>
            </div>
            <Link to="/networking-events" className="sidebar-link">View all events →</Link>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Dashboard;
