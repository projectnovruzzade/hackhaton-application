export const APP_NAME = 'DevJourney';

export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  DASHBOARD: '/dashboard',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  PROFILE: '/profile',
  FIND_TEAMMATES: '/find-teammates',
  FIND_TEAMS: '/find-teams',
  PROJECT_SUPPORT: '/project-support',
  COMPETITIONS: '/competitions-trainings',
  EVENTS: '/networking-events',
  CREATE_POST: '/create-post'
};

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh'
  },
  USERS: {
    PROFILE: '/users/profile',
    UPDATE: '/users/update',
    TEAMMATES: '/users/teammates'
  },
  TEAMS: {
    LIST: '/teams',
    CREATE: '/teams/create',
    JOIN: '/teams/join'
  },
  POSTS: {
    LIST: '/posts',
    CREATE: '/posts/create',
    DELETE: '/posts/:id'
  }
};

export const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user',
  MODERATOR: 'moderator'
};

export const POST_CATEGORIES = [
  'general',
  'tech',
  'funding',
  'marketing',
  'hiring'
];
