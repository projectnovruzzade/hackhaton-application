import { useState } from 'react';
import Button from '../../components/common/Button/Button';
import Input from '../../components/common/Input/Input';
import './UserPages.css';

const FindTeammates = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [teammates] = useState([
    { id: 1, name: 'John Doe', skills: 'React, Node.js', location: 'New York, USA', bio: 'Full-stack developer looking for exciting projects' },
    { id: 2, name: 'Jane Smith', skills: 'UI/UX Design, Figma', location: 'London, UK', bio: 'Creative designer passionate about user experience' },
    { id: 3, name: 'Mike Johnson', skills: 'Python, Data Science', location: 'Berlin, Germany', bio: 'Data scientist interested in AI and ML projects' },
    { id: 4, name: 'Sarah Williams', skills: 'Marketing, SEO', location: 'Toronto, Canada', bio: 'Digital marketer with startup experience' }
  ]);

  const filteredTeammates = teammates.filter(teammate =>
    teammate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    teammate.skills.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Find Teammates</h1>
        <p className="page-subtitle">Connect with talented individuals for your project</p>
      </div>

      <div className="search-section">
        <Input
          placeholder="Search by name or skills..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="cards-grid">
        {filteredTeammates.map(teammate => (
          <div key={teammate.id} className="card">
            <div className="card-avatar">
              {teammate.name.charAt(0)}
            </div>
            <h3>{teammate.name}</h3>
            <p className="card-meta">{teammate.location}</p>
            <p className="card-skills">{teammate.skills}</p>
            <p className="card-description">{teammate.bio}</p>
            <Button fullWidth>Connect</Button>
          </div>
        ))}
      </div>

      {filteredTeammates.length === 0 && (
        <div className="empty-state">
          <p>No teammates found matching your search.</p>
        </div>
      )}
    </div>
  );
};

export default FindTeammates;
