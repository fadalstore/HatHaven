# Artisan Crown Hat Store

## Overview

Artisan Crown is a premium e-commerce web application for handcrafted hats. The application features a sophisticated design showcasing artisanal headwear with detailed product information, categories, and an integrated shopping cart system. Built with modern web technologies, it emphasizes craftsmanship, quality materials, and traditional hat-making techniques.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side is built with **React** using **TypeScript** and **Vite** as the build tool. The application follows a component-based architecture with:

- **UI Framework**: Radix UI primitives with shadcn/ui components for consistent, accessible design
- **Styling**: Tailwind CSS with custom CSS variables for theming (warm, premium color palette)
- **State Management**: Zustand for cart state management with persistence
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **Data Fetching**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation

The design system emphasizes premium craftsmanship with serif fonts (Playfair Display) for headings and sans-serif (Inter) for body text, creating an elegant, artisanal aesthetic.

### Backend Architecture
The server is built with **Express.js** using TypeScript and follows RESTful API patterns:

- **Server Framework**: Express.js with custom middleware for logging and error handling
- **Development Setup**: Custom Vite integration for development with HMR support
- **Data Storage**: In-memory storage implementation with interface-based design for easy database migration
- **API Design**: RESTful endpoints for hat operations (CRUD, category filtering, featured items, search)

The storage layer uses an interface pattern (IStorage) allowing for easy swapping between implementations. Currently uses MemStorage with seeded premium hat data.

### Data Layer
**Database Schema** (designed for PostgreSQL with Drizzle ORM):
- **Hats Table**: Comprehensive product information including pricing, materials, colors, sizes, images, and inventory
- **Users Table**: Basic user authentication structure
- **Schema Validation**: Drizzle-Zod integration for type-safe database operations

Key design decisions:
- JSON fields for arrays (materials, colors, sizes, additional images) for flexibility
- Decimal precision for pricing to handle currency accurately  
- Featured flag system for promotional content
- UUID primary keys with PostgreSQL's gen_random_uuid()

### Component Architecture
The application is organized into logical component hierarchies:

- **Pages**: Route-level components (Home, Gallery, Hat Detail, Story, Craftsmanship)
- **Layout Components**: Header with navigation and cart, Footer with brand information
- **UI Components**: Reusable shadcn/ui components with consistent styling
- **Business Components**: ProductCard, CartSidebar, HeroSection for domain-specific functionality

### State Management Strategy
- **Server State**: TanStack Query for API data with caching and background updates
- **Client State**: Zustand store for shopping cart with localStorage persistence
- **Form State**: React Hook Form for complex form handling with validation

## External Dependencies

### Core Framework Dependencies
- **React 18**: Modern React with hooks and concurrent features
- **TypeScript**: Type safety across the entire application
- **Vite**: Fast build tool with HMR and optimized production builds
- **Express.js**: Node.js web framework for the API server

### UI and Styling
- **Radix UI**: Headless, accessible UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide React**: Modern icon library with consistent styling
- **shadcn/ui**: Pre-built components using Radix UI and Tailwind CSS

### Database and Validation
- **Drizzle ORM**: Type-safe SQL database toolkit with PostgreSQL support
- **Neon Database**: Serverless PostgreSQL database service (via @neondatabase/serverless)
- **Zod**: TypeScript schema validation for runtime type safety
- **Drizzle-Zod**: Integration between Drizzle and Zod for schema validation

### State Management and Data Fetching
- **TanStack Query**: Powerful data synchronization for server state
- **Zustand**: Lightweight state management with persistence middleware
- **React Hook Form**: Performant forms with built-in validation
- **Hookform Resolvers**: Integration between React Hook Form and Zod

### Development and Build Tools
- **ESBuild**: Fast JavaScript bundler for production builds
- **TSX**: TypeScript execution for development server
- **PostCSS**: CSS processing with Tailwind CSS integration
- **Replit Plugins**: Development experience enhancements for Replit environment

### Additional Libraries
- **Wouter**: Lightweight routing library for React
- **Date-fns**: Modern JavaScript date utility library
- **Class Variance Authority**: Utility for creating type-safe component variants
- **Embla Carousel**: Touch-friendly carousel component