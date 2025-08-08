# Overview

This project is a corporate intranet system designed for internal company management. It provides a comprehensive platform for managing announcements, documents, events, and users with role-based access control. The system features a modern React frontend with a clean, professional interface and a robust Node.js/Express backend with PostgreSQL database integration.

The intranet serves different user roles (directors, psychologists, and administrators) with appropriate permissions and access levels. It centralizes communication, document sharing, calendar management, and user administration in a single, secure platform.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and better developer experience
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Components**: Radix UI primitives with custom styling via shadcn/ui component system
- **Styling**: Tailwind CSS with custom design system including CSS variables for theming
- **Forms**: React Hook Form with Zod validation for robust form handling
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for type safety across the full stack
- **Authentication**: Passport.js with local strategy using bcrypt-style password hashing
- **Session Management**: Express sessions with PostgreSQL session store
- **Database ORM**: Drizzle ORM for type-safe database operations
- **API Design**: RESTful endpoints with proper HTTP status codes and error handling
- **File Structure**: Modular architecture with separate concerns (auth, storage, routes, database)

### Database Design
- **Database**: PostgreSQL with Neon serverless hosting
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Tables**: Users, announcements, documents, events with proper relationships
- **User Roles**: Role-based access control with director, psychologist, and admin roles
- **Data Validation**: Zod schemas shared between frontend and backend for consistent validation

### Authentication & Authorization
- **Strategy**: Session-based authentication using Passport.js local strategy
- **Password Security**: Scrypt-based password hashing with salt for secure storage
- **Session Storage**: PostgreSQL-backed session store for scalability
- **Role-based Access**: Different permission levels based on user roles (director > admin > psychologist)
- **Protected Routes**: Frontend route guards with authentication checks

### Key Features
- **Dashboard**: Comprehensive overview with statistics, recent activity, and quick actions
- **Announcements**: Priority-based communication system with rich content support
- **Document Management**: File upload and organization with metadata tracking
- **Event Calendar**: Scheduling system with today's events highlighting
- **User Management**: Admin-only user creation and role assignment
- **Responsive Design**: Mobile-first approach with responsive navigation and layouts

## External Dependencies

### Database & Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **WebSocket Support**: Enhanced real-time capabilities through ws library integration

### UI & Design System
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives
- **Lucide React**: Modern icon library with consistent styling
- **Inter Font**: Professional typography via Google Fonts
- **Font Awesome**: Additional icon support for specific use cases

### Development Tools
- **Replit Integration**: Development environment optimization with cartographer and error overlay plugins
- **TypeScript**: Full-stack type safety with shared types between client and server
- **ESLint & Prettier**: Code quality and formatting tools (implied by project structure)

### Form & Data Handling
- **React Hook Form**: Performant forms with minimal re-renders
- **Zod**: Runtime type validation and parsing
- **TanStack Query**: Server state management with caching and synchronization
- **Date-fns**: Date manipulation and formatting with internationalization

### Build & Deployment
- **Vite**: Fast build tool with hot module replacement
- **ESBuild**: Server-side bundling for production deployment
- **PostCSS**: CSS processing with Tailwind CSS compilation
- **Autoprefixer**: CSS vendor prefix automation