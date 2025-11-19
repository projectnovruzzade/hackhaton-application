import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import Input from '../../components/common/Input/Input';
import Button from '../../components/common/Button/Button';
import './UserPages.css';

const UserProfile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: user?.bio || '',
    skills: user?.skills || '',
    location: user?.location || ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle profile update
    console.log('Profile updated:', formData);
    setIsEditing(false);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>My Profile</h1>
        <Button onClick={() => setIsEditing(!isEditing)} variant="secondary">
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </Button>
      </div>

      <div className="profile-card">
        <div className="profile-avatar">
          <div className="avatar-circle">
            {formData.name.charAt(0).toUpperCase()}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="profile-form">
          <Input
            label="Full Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            disabled={!isEditing}
          />

          <Input
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            disabled={!isEditing}
          />

          <Input
            label="Location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="City, Country"
            disabled={!isEditing}
          />

          <Input
            label="Skills"
            name="skills"
            value={formData.skills}
            onChange={handleChange}
            placeholder="JavaScript, React, Node.js"
            disabled={!isEditing}
          />

          <div className="input-group">
            <label className="input-label">Bio</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              placeholder="Tell us about yourself"
              disabled={!isEditing}
              className="textarea"
              rows="4"
            />
          </div>

          {isEditing && (
            <Button type="submit" fullWidth>
              Save Changes
            </Button>
          )}
        </form>
      </div>
    </div>
  );
};

export default UserProfile;
