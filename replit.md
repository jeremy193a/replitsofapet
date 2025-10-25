# Sofa Pet - Premium Pet Sofa Landing Page

## Overview

Sofa Pet is a single-page marketing website for premium orthopedic pet sofas. The application showcases product features, benefits, and customer testimonials with a focus on clean, modern design and emotional connection with pet owners. Built as a static landing page with contact form functionality, it demonstrates e-commerce design principles without implementing a full shopping cart.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tool**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing (currently single-page application)

**UI Component System**
- shadcn/ui component library built on Radix UI primitives for accessible, customizable components
- Tailwind CSS for utility-first styling with custom design system
- CSS variables for theming (light/dark mode support)
- Custom design tokens defined in `tailwind.config.ts` and `client/src/index.css`

**Design Philosophy**
- "Minimalist structure, maximum warmth" approach combining clean layouts with pet-focused emotional design
- Typography: Inter for body text, Poppins for headlines
- Responsive grid system: mobile-first with breakpoints at md (768px) and lg (1024px)
- Spacing based on Tailwind's 4px unit system

**State Management**
- TanStack Query (React Query) for server state management and data fetching
- Local component state with React hooks
- Toast notifications for user feedback

**Component Architecture**
- Page-level components in `client/src/pages/`
- Reusable section components in `client/src/components/` (Hero, Features, Testimonials, etc.)
- UI primitives in `client/src/components/ui/` (shadcn/ui components)
- Each major section is self-contained with imported assets

### Backend Architecture

**Server Framework**
- Express.js for HTTP server and API routes
- Node.js runtime with ES modules

**Development vs Production**
- Development: Vite dev server integrated via middleware for HMR
- Production: Static file serving of pre-built client assets
- Unified server handles both API routes and client serving

**API Design**
- RESTful endpoints under `/api` prefix
- Contact form submission: `POST /api/contact`
- Contact inquiry retrieval: `GET /api/contact` 
- JSON request/response format with Zod validation

**Data Storage Strategy**
- In-memory storage implementation (`MemStorage` class) for development/demo
- Abstract `IStorage` interface allows for easy database integration
- Schema-first approach using Drizzle ORM and Zod for type safety

**Request Handling**
- Custom middleware for request logging with duration tracking
- JSON body parsing with raw body preservation for potential webhook integrations
- Centralized error handling with appropriate HTTP status codes

### Data Models & Validation

**Schema Definition**
- Drizzle ORM schema in `shared/schema.ts` defining PostgreSQL tables
- Two primary entities: `users` and `contactInquiries`
- Zod schemas derived from Drizzle schemas for runtime validation

**Contact Inquiry Model**
```typescript
- id: UUID (auto-generated)
- email: text (required)
- message: text (optional)
- type: text (required - "contact" or "newsletter")
- createdAt: timestamp (auto-generated)
```

**User Model** (placeholder for future authentication)
```typescript
- id: UUID (auto-generated)
- username: text (unique, required)
- password: text (required)
```

### Asset Management

**Static Assets**
- Product images stored in `attached_assets/generated_images/`
- Assets imported using Vite's `@assets` alias
- Optimized images for web delivery

**Font Loading**
- Google Fonts (Inter, Poppins) loaded via link tags in HTML
- Additional fonts (Architects Daughter, DM Sans, Fira Code, Geist Mono) included for potential future use

### Type Safety & Code Quality

**TypeScript Configuration**
- Strict mode enabled for maximum type safety
- Path aliases configured for clean imports (`@/`, `@shared/`)
- Incremental compilation for faster rebuilds

**Shared Types**
- Common schemas and types in `shared/` directory accessible to both client and server
- Ensures consistency between frontend and backend type definitions

## External Dependencies

### UI & Component Libraries
- **Radix UI**: Headless, accessible UI primitives (accordion, dialog, dropdown, etc.)
- **shadcn/ui**: Pre-styled component library built on Radix UI
- **Lucide React**: Icon library for UI elements
- **class-variance-authority (CVA)**: Type-safe variant styling for components
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing

### State Management & Data Fetching
- **TanStack Query**: Server state management, caching, and data synchronization
- **React Hook Form**: Form state management
- **Zod**: Schema validation and type inference
- **@hookform/resolvers**: Zod integration for React Hook Form

### Database & ORM
- **Drizzle ORM**: Type-safe SQL query builder and schema management
- **@neondatabase/serverless**: PostgreSQL driver for Neon serverless database
- **drizzle-zod**: Automatic Zod schema generation from Drizzle schemas
- **connect-pg-simple**: PostgreSQL session store (for future session management)

**Note**: Database configuration points to PostgreSQL, but current implementation uses in-memory storage. Database credentials should be provided via `DATABASE_URL` environment variable for production use.

### Build & Development Tools
- **Vite**: Frontend build tool and dev server
- **esbuild**: Backend bundling for production
- **tsx**: TypeScript execution for development server
- **@vitejs/plugin-react**: React Fast Refresh support
- **@replit/vite-plugin-***: Replit-specific development tools (runtime error overlay, cartographer, dev banner)

### Routing & Navigation
- **Wouter**: Lightweight client-side routing library (< 2KB)

### Utility Libraries
- **clsx** & **tailwind-merge**: Conditional className composition
- **date-fns**: Date manipulation and formatting
- **nanoid**: Compact unique ID generation
- **cmdk**: Command palette component

### Carousel & Media
- **embla-carousel-react**: Touch-friendly carousel component