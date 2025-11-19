import api from './api';

// Mock users for MVP testing
const MOCK_USERS = [
  {
    id: 1,
    name: 'John Doe',
    email: 'demo@devjourney.com',
    password: 'demo123',
    bio: 'Full-stack developer passionate about startups',
    skills: 'React, Node.js, MongoDB',
    location: 'San Francisco, CA'
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@devjourney.com',
    password: 'jane123',
    bio: 'UI/UX Designer with 5 years experience',
    skills: 'Figma, Adobe XD, Design Systems',
    location: 'New York, NY'
  }
];

// Set to true for mock authentication (MVP mode), false for real API
const USE_MOCK_AUTH = true;

class AuthService {
  async login(email, password) {
    try {
      if (USE_MOCK_AUTH) {
        // Mock authentication for MVP
        await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API delay

        const user = MOCK_USERS.find(u => u.email === email && u.password === password);

        if (!user) {
          throw new Error('Invalid email or password');
        }

        const { password: _, ...userWithoutPassword } = user;
        const mockToken = 'mock-jwt-token-' + Date.now();

        const data = {
          user: userWithoutPassword,
          token: mockToken
        };

        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));

        return data;
      } else {
        // Real API authentication
        const data = await api.post('/auth/login', { email, password });
        if (data.token) {
          localStorage.setItem('token', data.token);
          localStorage.setItem('user', JSON.stringify(data.user));
        }
        return data;
      }
    } catch (error) {
      throw error;
    }
  }

  async register(name, email, password) {
    try {
      if (USE_MOCK_AUTH) {
        // Mock registration for MVP
        await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API delay

        const existingUser = MOCK_USERS.find(u => u.email === email);
        if (existingUser) {
          throw new Error('Email already exists');
        }

        const newUser = {
          id: MOCK_USERS.length + 1,
          name,
          email,
          bio: '',
          skills: '',
          location: ''
        };

        const mockToken = 'mock-jwt-token-' + Date.now();

        const data = {
          user: newUser,
          token: mockToken
        };

        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));

        return data;
      } else {
        // Real API registration
        const data = await api.post('/auth/register', { name, email, password });
        if (data.token) {
          localStorage.setItem('token', data.token);
          localStorage.setItem('user', JSON.stringify(data.user));
        }
        return data;
      }
    } catch (error) {
      throw error;
    }
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  getToken() {
    return localStorage.getItem('token');
  }

  isAuthenticated() {
    return !!this.getToken();
  }
}

export default new AuthService();
