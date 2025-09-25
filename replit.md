# Secretária IA - WhatsApp Automation Platform

## Project Overview
A full-stack lead generation and automation platform built with React, Express.js, and PostgreSQL. The application helps businesses automate WhatsApp communications, qualify leads, and schedule demos.

## Architecture
- **Frontend**: React + Vite + TypeScript + TailwindCSS
- **Backend**: Express.js + TypeScript
- **Database**: PostgreSQL (Replit managed)
- **Build System**: Vite for frontend, TSX for backend
- **UI Components**: shadcn/ui with Radix UI primitives

## Project Structure
```
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/       # UI components and page sections
│   │   ├── pages/            # Route components
│   │   ├── hooks/            # Custom React hooks
│   │   └── lib/              # Utilities and configurations
├── server/                   # Express backend
│   ├── index.ts              # Main server entry point
│   ├── routes.ts             # API routes
│   ├── db.ts                 # Database connection
│   ├── storage.ts            # Data access layer
│   └── vite.ts               # Vite development integration
├── shared/                   # Shared types and schemas
│   └── schema.ts             # Database schema and validation
└── attached_assets/          # Static assets and images
```

## Key Features
1. **Lead Qualification System** - Intelligent scoring based on business metrics
2. **WhatsApp Chat Automation** - AI-powered conversational interface
3. **Demo Scheduling** - Integrated calendar booking system
4. **ROI Calculator** - Custom business value calculations
5. **Payment Integration** - Stripe subscription management
6. **Email Campaign Management** - Automated nurture sequences

## Configuration Files Created
- `tsconfig.json` - TypeScript configuration with path aliases
- `vite.config.ts` - Vite build configuration with Replit plugins
- `tailwind.config.js` - TailwindCSS styling configuration
- `postcss.config.cjs` - PostCSS processing configuration
- `drizzle.config.ts` - Database ORM configuration

## Database Setup
- Uses Replit's managed PostgreSQL database
- Schema managed via Drizzle ORM
- Automatic migrations with `npm run db:push`

## Development Workflow
- **Start Development**: `npm run dev` (serves on port 5000)
- **Build Production**: `npm run build`
- **Start Production**: `npm run start`
- **Database Push**: `npm run db:push`

## Deployment Configuration
- **Target**: VM deployment (maintains server state)
- **Build Command**: `npm run build`
- **Start Command**: `npm start`

## Environment Requirements
- PostgreSQL database (configured via Replit)
- Optional: Stripe API keys for payment processing
- Optional: Google Calendar API for scheduling

## Recent Changes (Project Import)
- Fixed import paths from `@shared/schema` to `../shared/schema`
- Configured Vite with proper Replit plugins
- Set up asset aliasing for `@assets` path
- Fixed ES module compatibility issues
- Configured PostCSS as CommonJS module
- Ensured proper host configuration (0.0.0.0:5000)

## Current Status
✅ All dependencies installed
✅ Configuration files created
✅ Database connected and schema applied
✅ Development server running on port 5000
✅ Frontend and backend communication working
✅ Deployment configuration set up

## Notes
- The application is Portuguese-focused (Brazilian market)
- Google Calendar integration disabled due to missing credentials
- LSP diagnostics present but don't affect runtime functionality
- All core features are operational and tested