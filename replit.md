# Overview

This is a full-stack web application for Zane's Cafe, a pet-friendly coffee shop in Mumbai. The application serves as both a marketing website and a digital platform for the cafe, showcasing their menu, services, and pet-friendly atmosphere. The cafe specializes in specialty coffee and provides pet spa services, creating a unique space where customers can enjoy quality beverages while their pets are pampered.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side is built using React with TypeScript, utilizing a modern component-based architecture. The application uses Wouter for client-side routing instead of React Router, providing lightweight navigation between pages (Home, About, Menu, Gallery, Contact). The UI is built with shadcn/ui components and Radix UI primitives, ensuring accessibility and consistent design patterns. Tailwind CSS handles styling with a custom design system featuring warm, cafe-themed colors and typography using Inter, Playfair Display, and Dancing Script fonts.

State management is handled through React Query (TanStack Query) for server state and React's built-in state management for local component state. The application includes custom hooks for intersection observers, scroll progress tracking, and mobile detection to enhance user experience with smooth animations and responsive behavior.

## Backend Architecture  
The server uses Express.js with TypeScript in ESM format, providing a RESTful API architecture. The application follows a modular structure with separate route handlers and storage abstractions. Currently implements an in-memory storage system (MemStorage) that serves as a development placeholder, with interfaces defined for future database integration.

The API provides endpoints for menu management (GET /api/menu, GET /api/menu/:category, POST /api/menu) and contact form submissions (GET /api/contacts, POST /api/contacts). Request validation is handled using Zod schemas with comprehensive error handling and logging middleware for API requests.

## Data Storage Solutions
The application is configured to use PostgreSQL as the primary database with Drizzle ORM for type-safe database operations. Database schema is defined in the shared layer, including tables for users, menu items, and contacts with proper relationships and constraints. Drizzle migrations are configured to manage database schema changes.

Currently running with an in-memory storage implementation for development, but the architecture supports seamless transition to the configured PostgreSQL database through the storage interface abstraction.

## Authentication and Authorization
Basic user authentication system is prepared with user schema and password handling, though not fully implemented in the current routes. The architecture supports session-based authentication with proper security considerations for a production cafe management system.

## Build and Development Architecture
The application uses Vite for fast development and building, with custom configuration for the full-stack setup. Development server includes hot module replacement and error overlays. The build process compiles both client and server code, with the client built to static assets and the server bundled using esbuild for Node.js deployment.

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL database configured via DATABASE_URL environment variable
- **Drizzle ORM**: Type-safe database operations with automatic migration support

## UI and Styling Libraries
- **Radix UI**: Accessible component primitives for complex UI components like dialogs, dropdowns, and form controls
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens for the cafe branding
- **Lucide React**: Icon library providing consistent iconography throughout the application

## Development and Build Tools  
- **Vite**: Frontend build tool with React plugin and development server
- **TypeScript**: Type safety across the entire application stack
- **React Hook Form**: Form handling with Zod validation integration
- **date-fns**: Date manipulation and formatting utilities

## Communication Services
- **WhatsApp Integration**: Direct customer communication through floating WhatsApp button linking to business number
- **Replit Development Tools**: Integration with Replit platform for development environment and deployment