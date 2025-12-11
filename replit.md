# Enterprise Website Builder Platform

## Overview
A multi-tenant platform for users to create accounts, request websites, customize profiles, collaborate with AI, manage sites, access billing, and more.

## Current State
- **Frontend**: Complete landing page, dashboard with sidebar navigation, profile customization, AI planner modal, sites/requests management, admin dashboard
- **Backend**: PostgreSQL database with Drizzle ORM, Replit Auth integration, full CRUD API endpoints
- **Authentication**: Replit Auth (Google, GitHub, email)
- **AI Integration**: OpenAI GPT-5 for architecture planning

## Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn UI, TanStack Query, Wouter
- **Backend**: Express.js, PostgreSQL, Drizzle ORM
- **Auth**: Replit Auth (OpenID Connect)
- **AI**: OpenAI API

## Project Structure
```
client/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── ui/           # Shadcn components
│   │   ├── app-sidebar.tsx
│   │   ├── AIPlannerModal.tsx
│   │   ├── ThemeProvider.tsx
│   │   └── ThemeToggle.tsx
│   ├── pages/
│   │   ├── dashboard/    # Dashboard pages (home, sites, requests, profile, settings, billing, support, source)
│   │   ├── admin/        # Admin dashboard
│   │   └── landing.tsx   # Public landing page
│   ├── hooks/
│   │   └── useAuth.ts    # Authentication hook
│   └── lib/
│       └── authUtils.ts  # Auth utilities
server/
├── db.ts                 # Database connection
├── storage.ts            # Data access layer
├── routes.ts             # API routes
├── replitAuth.ts         # Replit Auth setup
└── index.ts              # Server entry
shared/
└── schema.ts             # Database schema & types
```

## Database Schema
- **users**: User accounts with roles (user, admin, super_admin, developer_team, review_team)
- **sessions**: Session storage for Replit Auth
- **userProfiles**: Profile customization (theme, layout, banner, sections)
- **socialLinks**: Social media links
- **portfolioItems**: User portfolio items
- **sites**: Website projects
- **requests**: Project requests with workflow states
- **auditLogs**: System audit logs

## User Roles
- `user`: Regular user
- `admin`: Can manage users and requests
- `super_admin`: Full system access
- `developer_team`: Development team access
- `review_team`: Review team access

## API Endpoints
- `GET /api/auth/user` - Get current user
- `PATCH /api/user` - Update user profile
- `GET/PATCH /api/profile` - Profile customization
- `GET/PATCH /api/social-links` - Social links
- `GET/POST/PATCH/DELETE /api/portfolio` - Portfolio items
- `GET/POST/PATCH /api/sites` - Site management
- `GET/POST/PATCH /api/requests` - Request management
- `POST /api/ai/generate-plan` - AI architecture planning
- `GET /api/admin/users` - Admin: get all users
- `GET /api/admin/requests` - Admin: get all requests
- `GET /api/admin/logs` - Admin: audit logs

## Environment Variables
- `DATABASE_URL` - PostgreSQL connection
- `SESSION_SECRET` - Session encryption
- `OPENAI_API_KEY` - OpenAI API key

## Recent Changes
- Initial build: Complete MVP implementation
- Database schema with all tables
- Replit Auth integration
- OpenAI integration for AI planning
- Landing page with pricing, features, FAQ
- Full dashboard with profile customization
- Admin dashboard with user/request management
