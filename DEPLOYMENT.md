# Deployment Guide

This guide covers deploying the SaaS Toolkit to production.

## Prerequisites

- Node.js 18+ installed
- Supabase project created
- Stripe account with products configured
- Domain name (optional but recommended)

## Step 1: Supabase Setup

### Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Note your project URL and API keys from Settings > API

### Run Database Migrations

```bash
# Install Supabase CLI
npm install -g supabase

# Login
supabase login

# Link your project
supabase link --project-ref YOUR_PROJECT_REF

# Push the schema
supabase db push
```

### Configure Authentication

1. Go to Authentication > Providers
2. Enable Email/Password
3. (Optional) Configure OAuth providers (Google, GitHub)
4. Set your site URL in Authentication > URL Configuration

## Step 2: Stripe Setup

### Create Products

1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Navigate to Products
3. Create two products:
   - **Pro Plan**: $19/month, $190/year
   - **Enterprise Plan**: $99/month, $990/year
4. Note the price IDs for each

### Configure Webhooks

For production:
1. Go to Developers > Webhooks
2. Add endpoint: `https://your-domain.com/api/webhooks/stripe`
3. Select events:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_failed`
4. Note the webhook signing secret

## Step 3: Environment Variables

Create a `.env.local` file (or set in your hosting provider):

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
SUPABASE_SERVICE_ROLE_KEY=eyJxxx...

# Stripe
STRIPE_SECRET_KEY=sk_live_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxx

# Stripe Price IDs
STRIPE_PRO_MONTHLY_PRICE_ID=price_xxx
STRIPE_PRO_YEARLY_PRICE_ID=price_xxx
STRIPE_ENTERPRISE_MONTHLY_PRICE_ID=price_xxx
STRIPE_ENTERPRISE_YEARLY_PRICE_ID=price_xxx

# Google AdSense (optional)
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-xxx

# App
NEXT_PUBLIC_APP_URL=https://your-domain.com
NEXT_PUBLIC_APP_NAME=Your SaaS Name
```

## Step 4: Deploy to Vercel

### Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

### Using Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Import your Git repository
3. Add environment variables in Project Settings > Environment Variables
4. Deploy

### Configure Domain

1. Go to Project Settings > Domains
2. Add your custom domain
3. Configure DNS as instructed

## Step 5: Google AdSense Setup

1. Sign up at [Google AdSense](https://www.google.com/adsense)
2. Add your site and get approval
3. Create ad units for:
   - Sidebar (300x600 or responsive)
   - Banner (728x90 or responsive)
   - In-content (responsive)
4. Add your publisher ID to environment variables

## Step 6: Post-Deployment

### Verify Webhooks

```bash
# Test locally first
npm run stripe:listen

# Check webhook logs in Stripe Dashboard
# Developers > Webhooks > Select endpoint > View logs
```

### Monitor

- Set up error tracking (Sentry, LogRocket)
- Configure uptime monitoring (UptimeRobot, Pingdom)
- Set up analytics (Plausible, PostHog, Google Analytics)

### Security

- Enable 2FA on all admin accounts
- Rotate API keys periodically
- Review Supabase RLS policies
- Set up rate limiting if needed

## Scaling Considerations

### Database

- Enable connection pooling in Supabase
- Add indexes for frequently queried columns
- Consider read replicas for high traffic

### File Storage

- Use Supabase Storage or S3 for file uploads
- Configure CDN for static assets
- Set appropriate cache headers

### Background Jobs

For long-running tasks:
- Use Vercel Cron for scheduled jobs
- Consider Inngest or Trigger.dev for complex workflows

## Troubleshooting

### Common Issues

**Webhook failures:**
- Verify webhook secret is correct
- Check endpoint URL is accessible
- Review Stripe webhook logs

**Authentication issues:**
- Verify Supabase URL and keys
- Check site URL configuration
- Clear browser cookies

**Payment issues:**
- Verify Stripe keys are for correct mode (test/live)
- Check price IDs match environment
- Review Stripe logs

### Support

- Supabase: [supabase.com/docs](https://supabase.com/docs)
- Stripe: [stripe.com/docs](https://stripe.com/docs)
- Next.js: [nextjs.org/docs](https://nextjs.org/docs)
