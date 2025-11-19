import { useState } from 'react';
import Button from '../../components/common/Button/Button';
import './UserPages.css';

const CompetitionsTrainings = () => {
  const [activeTab, setActiveTab] = useState('competitions');
  const [competitions] = useState([
    { id: 1, title: 'Global Startup Challenge 2024', prize: '$50,000', deadline: '2024-12-31', participants: 245 },
    { id: 2, title: 'AI Innovation Hackathon', prize: '$25,000', deadline: '2024-11-15', participants: 182 },
    { id: 3, title: 'Green Tech Competition', prize: '$30,000', deadline: '2024-10-30', participants: 156 }
  ]);

  const [trainings] = useState([
    { id: 1, title: 'Building Your MVP', duration: '4 weeks', level: 'Beginner', students: 1250 },
    { id: 2, title: 'Startup Growth Strategies', duration: '6 weeks', level: 'Intermediate', students: 890 },
    { id: 3, title: 'Fundraising Masterclass', duration: '3 weeks', level: 'Advanced', students: 567 }
  ]);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Competitions & Trainings</h1>
        <p className="page-subtitle">Compete, learn, and grow your skills</p>
      </div>

      <div className="tabs">
        <button
          className={`tab ${activeTab === 'competitions' ? 'active' : ''}`}
          onClick={() => setActiveTab('competitions')}
        >
          Competitions
        </button>
        <button
          className={`tab ${activeTab === 'trainings' ? 'active' : ''}`}
          onClick={() => setActiveTab('trainings')}
        >
          Trainings
        </button>
      </div>

      {activeTab === 'competitions' ? (
        <div className="cards-grid">
          {competitions.map(comp => (
            <div key={comp.id} className="card">
              <div className="card-badge">Prize: {comp.prize}</div>
              <h3>{comp.title}</h3>
              <p className="card-meta">{comp.participants} participants</p>
              <p className="card-description">
                <strong>Deadline:</strong> {comp.deadline}
              </p>
              <Button fullWidth>Register Now</Button>
            </div>
          ))}
        </div>
      ) : (
        <div className="cards-grid">
          {trainings.map(training => (
            <div key={training.id} className="card">
              <div className="card-badge">{training.level}</div>
              <h3>{training.title}</h3>
              <p className="card-meta">{training.duration} • {training.students} students</p>
              <Button fullWidth>Enroll Now</Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CompetitionsTrainings;
