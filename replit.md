# Portfolio Website

## Overview

This is a dynamic portfolio website for Danush Vikraman, an Electronics and Communications student at PES University. The application is built as a full-stack TypeScript project featuring a React frontend with a modern dark theme design, an Express.js backend, and PostgreSQL database integration. The portfolio showcases personal information, education, projects, skills, certifications, and extracurricular activities with inline editing capabilities protected by a passkey system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on top of Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack React Query for server state, React hooks for local state
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers
- **Design System**: Dark theme with cyan/green accent colors, Inter font family

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESM modules
- **Development**: TSX for TypeScript execution in development
- **Build**: esbuild for production bundling
- **API Structure**: RESTful API with `/api` prefix (currently minimal routes)
- **Error Handling**: Centralized error middleware with status code handling

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Connection**: Neon Database serverless PostgreSQL via @neondatabase/serverless
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Local Storage**: Browser localStorage for persisting portfolio data changes
- **Fallback Storage**: In-memory storage interface for development/testing

### Authentication and Authorization
- **Edit Protection**: Simple passkey-based authentication for editing portfolio content
- **Session Management**: Basic prompt-based passkey verification (no persistent sessions)
- **Security**: Environment-based database credentials, no exposed API keys in client code

### External Dependencies
- **Database Provider**: Neon Database (PostgreSQL-compatible serverless database)
- **PDF Generation**: jsPDF for client-side PDF resume generation
- **Font Loading**: Google Fonts (Inter) via CDN
- **Icons**: Font Awesome 6.4.0 via CDN
- **Development Tools**: Replit-specific plugins for development environment integration

### Key Features
- **Editable Portfolio**: Real-time editing of all portfolio sections with passkey protection
- **PDF Export**: Client-side PDF generation for resume download
- **Responsive Design**: Mobile-first responsive layout using Tailwind CSS
- **Type Safety**: Full TypeScript coverage across frontend, backend, and database schemas
- **Modern UI**: Dark theme with glassmorphism effects and smooth animations
- **Development Experience**: Hot reloading, error overlays, and development banners in Replit environment