import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../../components/common/Input/Input';
import Button from '../../components/common/Button/Button';
import './UserPages.css';

const CreatePost = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    category: 'general',
    content: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Post created:', formData);
    // Handle post creation
    navigate('/dashboard');
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Create Post</h1>
        <p className="page-subtitle">Share your ideas with the community</p>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <Input
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter post title"
            required
          />

          <div className="input-group">
            <label className="input-label">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="input"
            >
              <option value="general">General</option>
              <option value="tech">Technology</option>
              <option value="funding">Funding</option>
              <option value="marketing">Marketing</option>
              <option value="hiring">Hiring</option>
            </select>
          </div>

          <div className="input-group">
            <label className="input-label">Content</label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Write your post content..."
              required
              className="textarea"
              rows="10"
            />
          </div>

          <div className="button-group">
            <Button type="button" variant="secondary" onClick={() => navigate('/dashboard')}>
              Cancel
            </Button>
            <Button type="submit">
              Publish Post
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePost;
