# Nasrullah Enterprises — B2B E-Commerce Platform

A production-ready B2B e-commerce platform built with Next.js 16, TypeScript, Tailwind CSS, and Supabase. Designed for industrial and wholesale businesses in Pakistan.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Database:** Supabase (PostgreSQL + Auth + RLS)
- **Authentication:** Supabase Auth (email/password)
- **Deployment:** Vercel-ready

## Features

- Product catalog with search, filter, sort, and pagination
- Product detail pages with B2B quantity selector (MOQ-based)
- Shopping cart with localStorage persistence
- Checkout with order creation (server-side total calculation)
- Customer accounts (login, signup, password reset)
- Order history and tracking
- WhatsApp integration (floating button + product inquiries)
- SEO metadata, sitemap, robots.txt, JSON-LD structured data
- Responsive design (mobile-first, all breakpoints)
- Error handling (404, error boundaries, loading states)
- Supabase Row Level Security (RLS)
- Admin service-role client (server-side only)

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- A Supabase project (free tier works)

### 1. Clone & Install

```bash
git clone <repo-url>
cd nasrullah-enterprises-new
npm install
```

### 2. Set Up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the contents of `supabase/schema.sql`
3. Go to **Authentication > Settings** and configure:
   - Site URL: `http://localhost:3000`
   - Redirect URLs: `http://localhost:3000/api/auth/callback`

### 3. Configure Environment

Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

Required variables:
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 4. Seed Data (Optional)

To populate the database with sample products and categories, run the seed SQL or use the Supabase dashboard to insert data from `src/lib/seed.ts`.

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 6. Production Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── account/            # Auth & account pages
│   ├── api/                # API routes
│   ├── cart/               # Shopping cart page
│   ├── categories/         # Category pages
│   ├── checkout/           # Checkout page
│   ├── order-confirmation/ # Order confirmation
│   ├── products/           # Product listing & detail
│   ├── search/             # Search page
│   ├── error.tsx           # Global error boundary
│   ├── not-found.tsx       # 404 page
│   ├── robots.ts           # Robots.txt
│   └── sitemap.ts          # XML sitemap
├── components/
│   ├── cart/               # Cart drawer
│   ├── home/               # Homepage sections
│   ├── layout/             # Header, Footer, WhatsApp
│   └── products/           # ProductCard, ProductGrid
├── hooks/
│   ├── use-auth.tsx        # Auth context & provider
│   └── use-cart.tsx        # Cart context & provider
├── lib/
│   ├── supabase/           # Supabase clients
│   ├── config.ts           # Site configuration
│   ├── db.ts               # Database query helpers
│   ├── seed.ts             # Seed data
│   └── utils.ts            # Utility functions
├── styles/
│   └── globals.css         # Global styles & design tokens
├── types/
│   └── index.ts            # TypeScript type definitions
├── middleware.ts            # Auth middleware
└── ...
```

## Deploy to Vercel

1. Push the project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Add the environment variables from `.env.example`
4. Deploy — the build command is `npm run build`

### Post-Deployment

1. Update Supabase Auth settings:
   - Site URL → your Vercel domain
   - Redirect URLs → `https://your-domain.vercel.app/api/auth/callback`
2. Update `NEXT_PUBLIC_SITE_URL` in Vercel environment variables

## Security

- Supabase service-role key is server-side only (never exposed to client)
- Row Level Security (RLS) enabled on all tables
- Order totals calculated server-side (client-submitted totals rejected)
- Input validation on all forms (client + server)
- Auth middleware protects account routes
- Admin routes protected by server-side role check
- CSP and security headers configured in next.config.ts

## WhatsApp Integration

The business WhatsApp number is configured in `src/lib/config.ts`:
- **Number:** +92 302 1433539
- **Floating button:** Fixed bottom-right on all pages
- **Product inquiries:** Pre-filled messages with product details
- **Order follow-up:** Order number and status included in message

## License

Private — All rights reserved.
