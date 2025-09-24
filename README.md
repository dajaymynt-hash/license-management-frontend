# License Management System - Frontend

## Overview
Modern React frontend for the License Management System built with Material Design 3, featuring both customer website and admin panel.

## Features
- **Customer Website**: Landing page, authentication, subscription management
- **Admin Panel**: Dashboard, customer management, subscription pack management
- **Material Design 3**: Modern, accessible UI components
- **Responsive Design**: Mobile-first approach with responsive layouts
- **State Management**: Redux Toolkit for efficient state management
- **TypeScript**: Full type safety throughout the application

## Tech Stack
- **Framework**: React 18+ with TypeScript
- **UI Library**: Material-UI (MUI) v5 with Material Design 3
- **State Management**: Redux Toolkit + RTK Query
- **Routing**: React Router v6
- **Build Tool**: Vite
- **Icons**: Hugeicons + Google Material Icons
- **Styling**: Emotion (CSS-in-JS)

## Quick Start

### Prerequisites
- Node.js 20+ 
- npm 10+

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd license-management-frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

### Environment Variables
Create a `.env` file in the root directory:
```env
VITE_API_BASE_URL=http://localhost:8080
VITE_APP_NAME=License Management System
VITE_APP_VERSION=1.0.0
```

## Project Structure
```
├── public/
│   ├── icons/
│   └── images/
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── customer/
│   │   └── admin/
│   ├── pages/
│   │   ├── customer/
│   │   └── admin/
│   ├── store/
│   │   ├── slices/
│   │   └── api/
│   ├── hooks/
│   ├── utils/
│   ├── types/
│   ├── theme/
│   └── App.tsx
├── package.json
├── vite.config.ts
└── README.md
```

## Available Scripts

### Development
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
```

### Testing
```bash
npm run test         # Run tests
npm run test:coverage # Run tests with coverage
```

## Application Structure

### Customer Website
- **Landing Page**: Hero section, features, pricing
- **Authentication**: Login/signup with form validation
- **Dashboard**: Current subscription, history, quick actions
- **Subscription Management**: Request, view, deactivate subscriptions

### Admin Panel
- **Dashboard**: Analytics, recent activities, quick actions
- **Customer Management**: List, create, edit, delete customers
- **Subscription Pack Management**: CRUD operations for packs
- **Subscription Management**: Approve, assign, manage subscriptions

## Design System

### Material Design 3
- **Dynamic Color**: Adaptive color schemes
- **Typography**: Roboto font family with Material Design 3 scale
- **Components**: Consistent component library
- **Elevation**: Layered surfaces with appropriate shadows
- **Motion**: Smooth transitions and micro-interactions

### Theme Configuration
```typescript
// Light theme colors
primary: '#6750A4'
secondary: '#625B71'
surface: '#FEF7FF'

// Dark theme colors
primary: '#D0BCFF'
secondary: '#CCC2DC'
surface: '#141218'
```

## API Integration

### Authentication
- JWT token management
- Automatic token refresh
- Secure token storage
- Role-based access control

### State Management
- Redux Toolkit for global state
- RTK Query for API calls
- Optimistic updates
- Error handling

## Responsive Design

### Breakpoints
- **Mobile**: 0px - 600px
- **Tablet**: 600px - 960px
- **Desktop**: 960px - 1280px
- **Large Desktop**: 1280px+

### Mobile Features
- Touch-friendly interfaces
- Swipe gestures
- Bottom navigation
- Optimized layouts

## Performance Optimization

### Code Splitting
- Route-based code splitting
- Lazy loading of components
- Dynamic imports

### Bundle Optimization
- Tree shaking
- Minification
- Compression
- Caching strategies

## Accessibility

### WCAG 2.1 AA Compliance
- Color contrast ratios
- Keyboard navigation
- Screen reader support
- Focus management
- Text scaling support

## Development Guidelines

### Code Style
- ESLint configuration
- Prettier formatting
- TypeScript strict mode
- Component naming conventions

### Component Structure
```typescript
interface ComponentProps {
  // Props interface
}

const Component: React.FC<ComponentProps> = ({ ...props }) => {
  // Component logic
  return (
    // JSX
  );
};

export default Component;
```

## Deployment

### Production Build
```bash
npm run build
```

### Environment Configuration
- Development: `http://localhost:8080`
- Staging: `https://api-staging.example.com`
- Production: `https://api.example.com`

## Contributing
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License
MIT License