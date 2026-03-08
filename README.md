# SaaS Toolkit - Multi-Tool SaaS Boilerplate

A production-ready SaaS boilerplate built with Next.js 15, TypeScript, Supabase, Stripe, and TailwindCSS. Designed to launch multiple SaaS products with PDF, Image, AI, and SEO tools.

## Features

- **Authentication System** - Supabase Auth with email/password, OAuth support
- **Multi-tenant Architecture** - Workspace-based organization with role management
- **Subscription Plans** - Free, Pro, Enterprise tiers with Stripe integration
- **Ad Monetization** - Google AdSense integration for free users
- **Plugin System** - Easy-to-add tool system with categories
- **Admin Dashboard** - Monitor users, revenue, and usage
- **API Layer** - RESTful API endpoints for all tools
- **SEO Landing Pages** - Optimized pages for organic traffic
- **Blog System** - Built-in blog for content marketing
- **Analytics Dashboard** - Track usage and productivity metrics

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth
- **Payments**: Stripe
- **Styling**: TailwindCSS 4
- **State**: Zustand
- **Ads**: Google AdSense

## Project Structure

```
src/
├── app/
│   ├── (marketing)/          # Public pages (landing, pricing, blog)
│   │   ├── page.tsx          # Home page
│   │   ├── pricing/          # Pricing page
│   │   ├── blog/             # Blog listing
│   │   └── tools/            # Tools directory
│   ├── (dashboard)/          # Protected pages
│   │   ├── dashboard/        # User dashboard
│   │   ├── tools/            # Tool interfaces
│   │   ├── admin/            # Admin dashboard
│   │   ├── analytics/        # Analytics page
│   │   └── settings/         # User settings
│   ├── auth/                 # Auth pages
│   │   ├── login/
│   │   └── signup/
│   └── api/                  # API routes
│       ├── tools/            # Tool endpoints
│       ├── billing/          # Stripe endpoints
│       └── webhooks/         # Webhook handlers
├── components/
│   ├── ui/                   # Reusable UI components
│   ├── layout/               # Layout components
│   └── ads/                  # Ad components
├── lib/
│   ├── supabase/             # Supabase client config
│   ├── stripe/               # Stripe config & helpers
│   ├── tools/                # Tool definitions
│   │   ├── pdf/              # PDF tools
│   │   ├── image/            # Image tools
│   │   ├── ai/               # AI tools
│   │   └── seo/              # SEO tools
│   └── utils.ts              # Utility functions
├── stores/                   # Zustand stores
├── hooks/                    # Custom React hooks
└── types/                    # TypeScript types
```

## Quick Start

### Prerequisites

- Node.js 18+
- Supabase account
- Stripe account
- Google AdSense account (optional)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd saas-toolkit

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev
```

### Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Stripe
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx

# Stripe Price IDs (create in Stripe Dashboard)
STRIPE_PRO_MONTHLY_PRICE_ID=price_xxx
STRIPE_PRO_YEARLY_PRICE_ID=price_xxx
STRIPE_ENTERPRISE_MONTHLY_PRICE_ID=price_xxx
STRIPE_ENTERPRISE_YEARLY_PRICE_ID=price_xxx

# Google AdSense
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-xxx

# App Config
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=SaaS Toolkit
```

## Database Setup

### Run Migrations

```bash
# Install Supabase CLI
npm install -g supabase

# Login to Supabase
supabase login

# Link your project
supabase link --project-ref your-project-ref

# Push migrations
supabase db push

# Generate types
npm run db:generate
```

## Adding New Tools

### 1. Define the Tool

Create a new file in `src/lib/tools/[category]/index.ts`:

```typescript
import type { ToolConfig } from '@/types';

export const myTools: ToolConfig[] = [
  {
    id: 'my-tool',
    name: 'My Tool',
    description: 'Description of what the tool does',
    icon: 'Wrench',
    category: 'utility',
    path: '/tools/utility/my-tool',
    requiredPlan: 'free',
    usageLimit: { free: 5, pro: 100, enterprise: -1 },
    features: ['Feature 1', 'Feature 2'],
  },
];
```

### 2. Register the Tool

Add to `src/lib/tools/registry.ts`:

```typescript
import { myTools } from './utility';
[...myTools].forEach(registerTool);
```

### 3. Create the Tool Page

Create `src/app/(dashboard)/tools/utility/my-tool/page.tsx`:

```typescript
'use client';

import { useAuth } from '@/hooks/use-auth';
import { AdWrapper } from '@/components/ads/ad-wrapper';
// ... your tool implementation
```

### 4. Create the API Route

Create `src/app/api/tools/utility/my-tool/route.ts`:

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { checkToolUsage, incrementToolUsage } from '@/lib/stripe/usage';
// ... your API implementation
```

## Stripe Setup

### Create Products in Stripe Dashboard

1. Go to Stripe Dashboard > Products
2. Create products for Pro and Enterprise plans
3. Add monthly and yearly prices
4. Copy price IDs to environment variables

### Set Up Webhooks

```bash
# Local development
npm run stripe:listen

# Production
# Add webhook endpoint in Stripe Dashboard:
# https://your-domain.com/api/webhooks/stripe
```

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel Dashboard
```

### Docker

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./
EXPOSE 3000
CMD ["npm", "start"]
```

### Production Checklist

- [ ] Set all environment variables
- [ ] Run database migrations
- [ ] Configure Stripe webhooks
- [ ] Set up AdSense (if using)
- [ ] Configure custom domain
- [ ] Enable SSL
- [ ] Set up monitoring (Sentry, etc.)

## Customization

### Branding

Update `src/app/layout.tsx` for site metadata:

```typescript
export const metadata: Metadata = {
  title: 'Your SaaS Name',
  description: 'Your description',
};
```

### Colors

Modify `src/app/globals.css` for theme colors:

```css
@theme {
  --color-primary-500: oklch(0.60 0.20 264);
  /* ... */
}
```

### Plan Limits

Update `src/types/index.ts`:

```typescript
export const PLAN_LIMITS = {
  free: {
    tools_per_day: 5,
    storage_mb: 100,
    // ...
  },
  // ...
};
```

## API Reference

### Tool Usage Check

```typescript
GET /api/usage?tool_id=pdf-merge
Response: { allowed: boolean, remaining: number }
```

### Billing Checkout

```typescript
POST /api/billing/checkout
Body: { plan: 'pro' | 'enterprise', interval: 'monthly' | 'yearly' }
Response: { url: string }
```

### Billing Portal

```typescript
POST /api/billing/portal
Response: { url: string }
```

## License

MIT License - feel free to use for personal and commercial projects.

## Support

- Documentation: `/docs`
- Issues: GitHub Issues
- Email: support@your-domain.com
