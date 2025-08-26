# Highway Kings VTC - Virtual Trucking Company Platform

## Overview

Highway Kings VTC is a comprehensive web application for managing a virtual trucking company within the Euro Truck Simulator 2 and American Truck Simulator gaming communities. The platform provides functionality for driver recruitment, job management, event coordination, and company administration with a focus on professional standards and realistic gameplay.

The application serves as a centralized hub for company operations, allowing members to view available jobs, participate in events, track performance statistics, and maintain community engagement through features like photo galleries and recruitment processes.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing with conditional rendering based on authentication state
- **State Management**: TanStack React Query for server state management, caching, and API data synchronization
- **UI Framework**: Radix UI components with shadcn/ui for accessible, customizable interface components
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Authentication**: Replit OAuth integration with session-based authentication using express-session
- **File Handling**: Multer middleware for image uploads to gallery feature
- **Development**: Hot module replacement and development middleware integration with Vite

### Database Architecture
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Database**: PostgreSQL (via Neon serverless) for reliable data persistence
- **Session Store**: PostgreSQL-backed session storage using connect-pg-simple
- **Schema Design**: Normalized tables for users, applications, jobs, events, and gallery images with proper relationships

### Key Data Models
- **Users**: Driver profiles with statistics, role management, and approval workflow
- **Applications**: Recruitment system with status tracking and form validation
- **Jobs**: Delivery assignments with cargo details, routes, and driver assignment
- **Events**: Community events with attendance tracking and RSVP functionality
- **Gallery**: Image sharing with metadata and user attribution

### Authentication & Authorization
- **OAuth Flow**: Replit's OpenID Connect implementation for secure user authentication
- **Session Management**: Server-side sessions with automatic cleanup and configurable TTL
- **Access Control**: Role-based permissions with driver approval workflow
- **Security**: CSRF protection, secure cookies, and credential validation

### API Design
- **RESTful Endpoints**: Consistent API structure with proper HTTP methods and status codes
- **Error Handling**: Centralized error middleware with structured error responses
- **Request Logging**: Detailed API request logging with response tracking
- **File Upload**: Dedicated endpoints for gallery image uploads with file validation

## External Dependencies

### Cloud Services
- **Replit Authentication**: OAuth provider for user login and identity management
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Unsplash**: External image service for placeholder content and visual assets

### Development Tools
- **TypeScript**: Type checking and development tooling across frontend and backend
- **ESBuild**: Fast JavaScript bundling for production server builds
- **PostCSS**: CSS processing with Tailwind CSS and autoprefixer plugins

### UI Libraries
- **Radix UI**: Comprehensive set of accessible React components for complex interactions
- **Lucide React**: Icon library providing consistent iconography throughout the application
- **React Hook Form**: Form handling with validation and error management
- **Class Variance Authority**: Type-safe component variant management for design systems

### Utility Libraries
- **Date-fns**: Date manipulation and formatting for event scheduling
- **Zod**: Runtime type validation for form inputs and API payloads
- **clsx/tailwind-merge**: Conditional CSS class composition and conflict resolution