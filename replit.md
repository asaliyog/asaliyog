# Overview

This is a comprehensive personal portfolio website that combines a professional portfolio, resume, and writing platform. Built with a modern full-stack architecture, it features a React frontend with TypeScript and an Express.js backend. The system includes portfolio project showcases, a detailed resume section, and a blog for writings, all styled with a clean Medium-inspired design using geometric "boxy" typography. The design emphasizes simplicity, professional presentation, and easy navigation between different sections of the personal brand.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using React with TypeScript and follows modern React patterns:
- **Component Structure**: Uses a component-based architecture with shadcn/ui for consistent UI components
- **Routing**: Implements client-side routing with wouter for lightweight navigation
- **State Management**: Uses React Query (@tanstack/react-query) for server state management and caching
- **Styling**: Employs Tailwind CSS with CSS custom properties for theming and responsive design
- **Build Tool**: Vite handles development server, hot module replacement, and production builds

## Backend Architecture
The backend follows a RESTful API design with Express.js:
- **In-Memory Storage**: Uses MemStorage that provides portfolio projects, resume data, and blog posts
- **Content Management**: Integrates gray-matter library to parse markdown files for blog posts
- **API Endpoints**: Comprehensive REST endpoints for portfolio (/api/portfolio), resume (/api/resume), blog posts (/api/posts), and site configuration (/api/site-config)
- **Development Integration**: Uses Vite middleware in development for seamless full-stack development

## Content Strategy
The application supports multiple content types:
- **Portfolio Projects**: Structured data with technologies, links, descriptions, and featured status
- **Resume Sections**: Experience, education, skills, and personal information
- **Blog Posts**: Markdown files in `/posts` directory with YAML frontmatter for writings
- **Site Configuration**: Centralized configuration for personal branding and social links
- **Sample Data**: Includes realistic sample content for immediate deployment

## Data Layer Design
The system uses a comprehensive schema-first approach with Zod for validation:
- **Type Safety**: Shared TypeScript types between frontend and backend via `/shared` directory
- **Schema Validation**: Multiple schemas for PortfolioProject, Resume, BlogPost, and SiteConfig
- **Storage Interface**: Extensible IStorage interface supporting all content types
- **Sample Content**: Pre-populated with professional sample data for portfolio and resume

## Development Workflow
The architecture supports a developer-friendly workflow:
- **Hot Reloading**: Vite provides instant feedback during development
- **TypeScript Integration**: Full TypeScript support across the entire stack
- **Git-based Updates**: New posts can be added by simply pushing markdown files to the repository
- **Component Library**: Pre-built UI components using Radix UI primitives for accessibility

# External Dependencies

## Core Framework Dependencies
- **React 18**: Frontend framework with modern hooks and concurrent features
- **Express.js**: Backend web framework for API endpoints and middleware
- **Vite**: Build tool and development server with TypeScript support
- **TypeScript**: Type safety across the entire application stack

## UI and Styling Libraries
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Radix UI**: Headless UI components for accessibility and customization
- **shadcn/ui**: Pre-built component library built on Radix UI primitives
- **Lucide React**: Icon library for consistent iconography

## Data Management
- **Zod**: Runtime type validation and schema definition
- **gray-matter**: Markdown frontmatter parsing
- **React Query**: Server state management and caching

## Development Tools
- **Drizzle Kit**: Database schema management (configured but not actively used)
- **PostCSS**: CSS processing with Tailwind integration
- **ESBuild**: Fast JavaScript bundling for production builds

## Database Configuration
- **Drizzle ORM**: Configured with PostgreSQL support for future database integration
- **Neon Database**: Serverless PostgreSQL provider (configured via connection string)
- **Migration System**: Database migration support through Drizzle Kit

Note: While database dependencies are configured, the current implementation uses file-based storage. The database setup provides a migration path for scaling to a traditional database if needed.