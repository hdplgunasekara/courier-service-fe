# Courier Service Frontend

A modern React application for the courier service built with TypeScript, Redux Toolkit, and Tailwind CSS.

## Features

- **Authentication**: User registration, login, and JWT-based authentication
- **Dashboard**: User and admin dashboards with statistics
- **Shipment Management**: Create, view, and track shipments
- **Real-time Tracking**: Public shipment tracking by tracking number
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **State Management**: Redux Toolkit for predictable state management

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Backend API running on port 5000

### Installation

1. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

2. **Environment Setup**
   \`\`\`bash
   cp .env.example .env
   \`\`\`

   Update the `.env` file:
   \`\`\`env
   VITE_API_URL=http://localhost:5000/api
   VITE_APP_NAME=Courier Service
   \`\`\`

3. **Start the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

The application will start on `http://localhost:3000`

## Project Structure

\`\`\`
src/
├── components/ # Reusable UI components
├── pages/ # Page components
├── store/ # Redux store and slices
├── services/ # API services
├── hooks/ # Custom hooks
├── types/ # TypeScript type definitions
├── utils/ # Utility functions
└── styles/ # Global styles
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
