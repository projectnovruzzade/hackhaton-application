# DevJourney - Startup Community Platform

DevJourney is a comprehensive platform designed to connect entrepreneurs, developers, and innovators. Find teammates, join exciting projects, access resources, and grow your startup.

## Features

- **Find Teammates**: Connect with skilled developers, designers, and entrepreneurs
- **Join Teams**: Discover and join exciting startup projects
- **Project Support**: Access resources, cloud credits, and tools for your startup
- **Competitions & Training**: Participate in hackathons and educational programs
- **Networking Events**: Connect with investors, mentors, and fellow founders
- **Community Posts**: Share ideas and engage with the startup community

## Tech Stack

- **Frontend**: React 18 + Vite
- **Routing**: React Router v6
- **State Management**: Context API
- **Styling**: CSS3 with CSS Variables
- **HTTP Client**: Fetch API

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd DevJourney
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Update the `.env` file with your configuration

### Development

Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── assets/          # Images and global styles
├── components/      # Reusable UI components
│   └── common/      # Common components (Header, Footer, Button, Input)
├── pages/           # Page components
│   ├── auth/        # Authentication pages
│   └── user/        # User-specific pages
├── context/         # React Context providers
├── hooks/           # Custom React hooks
├── routes/          # Route configuration
├── services/        # API services
├── utils/           # Utility functions and constants
├── App.jsx          # Main App component
└── main.jsx         # Application entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features Implementation

### Authentication
- Login / Register / Forgot Password
- Protected routes
- JWT token management

### User Features
- User profile management
- Find and connect with teammates
- Discover and join teams
- Access project resources
- View competitions and training programs
- Browse networking events
- Create community posts

## Environment Variables

See `.env.example` for all available environment variables.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Contact

For questions or support, please contact: support@devjourney.com
