import { useState } from 'react';
import Button from '../../components/common/Button/Button';
import Input from '../../components/common/Input/Input';
import './UserPages.css';

const FindTeams = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [teams] = useState([
    { id: 1, name: 'EcoTrack', category: 'Sustainability', members: 4, description: 'Building a carbon footprint tracking app', looking: 'Backend Developer' },
    { id: 2, name: 'HealthHub', category: 'Healthcare', members: 3, description: 'Telemedicine platform for rural areas', looking: 'Mobile Developer' },
    { id: 3, name: 'EduConnect', category: 'Education', members: 5, description: 'Connecting students with mentors', looking: 'UI/UX Designer' },
    { id: 4, name: 'FinFlow', category: 'FinTech', members: 6, description: 'Personal finance management tool', looking: 'Marketing Lead' }
  ]);

  const filteredTeams = teams.filter(team =>
    team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    team.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    team.looking.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Find Teams</h1>
        <p className="page-subtitle">Join exciting projects and teams</p>
      </div>

      <div className="search-section">
        <Input
          placeholder="Search by team name, category, or role..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="cards-grid">
        {filteredTeams.map(team => (
          <div key={team.id} className="card">
            <div className="card-badge">{team.category}</div>
            <h3>{team.name}</h3>
            <p className="card-meta">{team.members} members</p>
            <p className="card-description">{team.description}</p>
            <div className="card-highlight">
              <strong>Looking for:</strong> {team.looking}
            </div>
            <Button fullWidth>Request to Join</Button>
          </div>
        ))}
      </div>

      {filteredTeams.length === 0 && (
        <div className="empty-state">
          <p>No teams found matching your search.</p>
        </div>
      )}
    </div>
  );
};

export default FindTeams;
