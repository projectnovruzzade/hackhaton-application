import { useState } from 'react';
import Button from '../../components/common/Button/Button';
import './UserPages.css';

const ProjectSupport = () => {
  const [resources] = useState([
    { id: 1, title: 'Free AWS Credits', provider: 'AWS', type: 'Cloud', description: 'Get up to $5000 in AWS credits for startups', link: '#' },
    { id: 2, title: 'GitHub Education Pack', provider: 'GitHub', type: 'Tools', description: 'Free developer tools and resources', link: '#' },
    { id: 3, title: 'Startup Legal Templates', provider: 'Y Combinator', type: 'Legal', description: 'Standard legal documents for startups', link: '#' },
    { id: 4, title: 'Design Resources', provider: 'Figma', type: 'Design', description: 'Free design tools and templates', link: '#' }
  ]);

  const [activeFilter, setActiveFilter] = useState('All');
  const types = ['All', 'Cloud', 'Tools', 'Legal', 'Design'];

  const filteredResources = activeFilter === 'All'
    ? resources
    : resources.filter(resource => resource.type === activeFilter);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Project Support</h1>
        <p className="page-subtitle">Resources and tools to help your startup grow</p>
      </div>

      <div className="filter-tabs">
        {types.map(type => (
          <button
            key={type}
            className={`filter-tab ${activeFilter === type ? 'active' : ''}`}
            onClick={() => setActiveFilter(type)}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="cards-grid">
        {filteredResources.map(resource => (
          <div key={resource.id} className="card">
            <div className="card-badge">{resource.type}</div>
            <h3>{resource.title}</h3>
            <p className="card-meta">By {resource.provider}</p>
            <p className="card-description">{resource.description}</p>
            <Button fullWidth>Learn More</Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectSupport;
