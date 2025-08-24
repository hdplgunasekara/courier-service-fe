# Courier Service Frontend

A modern React application for the courier service built with TypeScript, Redux Toolkit, and Tailwind CSS.

## Features

- **Authentication**: User registration, login, and JWT-based authentication
- **Dashboard**: User and admin dashboards with statistics
- **Shipment Management**: Create, view, and track shipments
- **Real-time Tracking**: Public shipment tracking by tracking number
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **State Management**: Redux Toolkit for predictable state management
- **Type Safety**: Full TypeScript support

## Tech Stack

- React 18 with TypeScript
- Redux Toolkit for state management
- React Router for navigation
- Tailwind CSS for styling
- Axios for API communication
- React Hook Form for form handling
- React Hot Toast for notifications
- Vite for build tooling

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Backend API running on port 5000

### Installation

1. **Navigate to frontend directory**
   \`\`\`bash
   cd frontend
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Environment Setup**
   \`\`\`bash
   cp .env.example .env
   \`\`\`
   
   Update the `.env` file:
   \`\`\`env
   VITE_API_URL=http://localhost:5000/api
   VITE_APP_NAME=Courier Service
   \`\`\`

4. **Start the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

The application will start on `http://localhost:3000`

## Available Scripts

- \`npm run dev\` - Start development server
- \`npm run build\` - Build for production
- \`npm run preview\` - Preview production build
- \`npm run lint\` - Run ESLint

## Project Structure

\`\`\`
src/
├── components/          # Reusable UI components
├── pages/              # Page components
├── store/              # Redux store and slices
├── services/           # API services
├── hooks/              # Custom hooks
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
└── styles/             # Global styles
\`\`\`

## Features Overview

### Authentication
- User registration with validation
- Secure login with JWT tokens
- Protected routes based on authentication status
- Role-based access control (User/Admin)

### Dashboard
- User statistics and recent shipments
- Admin dashboard with system-wide statistics
- Quick actions for common tasks

### Shipment Management
- Create new shipments with detailed information
- View all user shipments with pagination
- Search and filter shipments
- Detailed shipment view with tracking history

### Tracking
- Public tracking page for customers
- Real-time status updates
- Detailed tracking history

### Admin Features
- View all shipments across the system
- Update shipment statuses
- Bulk operations on multiple shipments
- User management capabilities

## State Management

The application uses Redux Toolkit with the following slices:
- \`authSlice\` - Authentication state and user data
- \`shipmentSlice\` - Shipment data and operations
- \`uiSlice\` - UI state (sidebar, theme, notifications)

## API Integration

All API calls are handled through the \`services/api.ts\` file with:
- Automatic token attachment
- Error handling and token refresh
- Type-safe API responses
- Request/response interceptors

## Styling

The application uses Tailwind CSS with:
- Custom color palette
- Responsive design utilities
- Component-based styling
- Dark mode support (planned)

## Development

### Adding New Features
1. Create necessary types in \`types/index.ts\`
2. Add API endpoints in \`services/api.ts\`
3. Create Redux slice if needed
4. Build UI components
5. Add routing if required

### Code Style
- Use TypeScript for all files
- Follow React hooks patterns
- Use Redux Toolkit for state management
- Implement responsive design with Tailwind CSS
- Add proper error handling and loading states
