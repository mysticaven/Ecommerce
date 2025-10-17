# ShopGlass - Modern Ecommerce Platform

## Overview

ShopGlass is a modern ecommerce platform featuring a glassmorphism design aesthetic inspired by Amazon's proven ecommerce patterns. The application provides a full-featured shopping experience with product browsing, search, cart management, and checkout functionality. Built with React and Express, it emphasizes information density, visual elegance through frosted glass effects, and responsive design.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18+ with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing (alternative to React Router)
- Path aliases configured (`@/` for client components, `@shared/` for shared types) for cleaner imports

**UI Component System**
- Radix UI primitives for accessible, unstyled component foundations
- shadcn/ui component library (New York style variant) providing pre-built components
- Tailwind CSS for utility-first styling with custom design tokens
- Class Variance Authority (CVA) for component variant management
- Design system follows glassmorphism aesthetic with backdrop blur effects and semi-transparent surfaces

**State Management**
- React Context API for global state (Cart, Theme)
- TanStack Query (React Query) for server state management and data fetching
- Local storage persistence for cart items and theme preferences
- React Hook Form for form state and validation

**Design System**
- Custom color palette supporting light/dark modes with HSL color variables
- Glassmorphism effects achieved through backdrop-blur utilities and opacity layers
- Typography using Inter (body) and Manrope (headings) from Google Fonts
- Responsive grid layouts: 2-column (mobile) → 4-column (tablet) → 6-column (desktop)
- Amazon-inspired information density with clear CTAs and product imagery focus

### Backend Architecture

**Server Framework**
- Express.js server with TypeScript
- Middleware-based architecture for request processing and logging
- HTTP server creation for potential WebSocket upgrade support
- Development vs production environment handling

**API Design**
- RESTful API pattern with `/api` prefix for all backend routes
- JSON request/response format
- Centralized error handling middleware
- Request/response logging with duration tracking

**Data Layer**
- Storage interface abstraction (`IStorage`) allowing multiple implementations
- In-memory storage implementation (`MemStorage`) for development
- Prepared for PostgreSQL integration via Drizzle ORM
- Schema definitions shared between client and server via `@shared/schema`

**Development Environment**
- Vite middleware integration in development mode
- Hot module replacement (HMR) for rapid development
- Replit-specific plugins for error overlays and dev tools

### Data Storage Solutions

**Database Schema (PostgreSQL via Drizzle ORM)**
- **Categories**: Product categorization with slug-based URLs and images
- **Products**: Comprehensive product data including pricing, inventory, ratings, images (array), specifications (JSON)
- **Reviews**: Customer reviews with ratings, timestamps, and user attribution
- Foreign key relationships between products and categories, reviews and products
- UUID primary keys using PostgreSQL's `gen_random_uuid()`

**Schema Validation**
- Drizzle-Zod integration for runtime validation
- TypeScript type inference from database schema
- Separate insert schemas (omitting auto-generated fields like IDs)

**Migration Strategy**
- Drizzle Kit for schema migrations
- Migration files stored in `./migrations`
- `db:push` command for development schema synchronization

### Authentication and Authorization

**Current State**: No authentication system implemented. The application is currently designed for anonymous shopping without user accounts.

**Future Considerations**: Cart and checkout functionality exists but would require user authentication integration for order persistence and user management.

### External Dependencies

**UI Component Libraries**
- Radix UI suite (@radix-ui/*): Comprehensive set of unstyled, accessible UI primitives (dialogs, dropdowns, menus, etc.)
- Embla Carousel: Touch-friendly carousel for hero sections
- Lucide React: Icon library for consistent iconography

**Database & ORM**
- Drizzle ORM: Type-safe SQL query builder and schema management
- @neondatabase/serverless: Serverless PostgreSQL driver for Neon database
- connect-pg-simple: PostgreSQL session store (prepared for session management)

**Form Management**
- React Hook Form: Performant form state management
- @hookform/resolvers: Validation resolver integration
- Zod (via drizzle-zod): Schema validation

**Utilities**
- date-fns: Date manipulation and formatting
- clsx + tailwind-merge: Conditional className utilities
- nanoid: Unique ID generation

**Development Tools**
- @replit/vite-plugin-runtime-error-modal: Enhanced error reporting in Replit
- @replit/vite-plugin-cartographer: Code navigation tools
- @replit/vite-plugin-dev-banner: Development environment indicators

**Build & Development**
- tsx: TypeScript execution for development server
- esbuild: Fast JavaScript bundler for production builds
- Vite plugins: React, error overlays, Replit integrations

**Styling**
- Tailwind CSS: Utility-first CSS framework
- PostCSS + Autoprefixer: CSS processing pipeline
- Custom CSS variables for theme system (light/dark mode)