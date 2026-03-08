import Stripe from 'stripe';

let _stripe: Stripe | null = null;

export function getStripe(): Stripe {
  if (!_stripe) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) {
      throw new Error('STRIPE_SECRET_KEY is not configured');
    }
    _stripe = new Stripe(key, {
      apiVersion: '2026-02-25.clover',
      typescript: true,
    });
  }
  return _stripe;
}

export const STRIPE_PLANS = {
  free: {
    name: 'Free',
    description: 'Perfect for getting started',
    price: {
      monthly: 0,
      yearly: 0,
    },
    priceId: {
      monthly: null,
      yearly: null,
    },
    features: [
      '5 tool uses per day',
      '100 MB storage',
      'Basic tools access',
      'Ad-supported',
      'Community support',
    ],
  },
  pro: {
    name: 'Pro',
    description: 'For power users and small teams',
    price: {
      monthly: 19,
      yearly: 190,
    },
    priceId: {
      monthly: process.env.STRIPE_PRO_MONTHLY_PRICE_ID || null,
      yearly: process.env.STRIPE_PRO_YEARLY_PRICE_ID || null,
    },
    features: [
      '100 tool uses per day',
      '5 GB storage',
      'All tools access',
      'No ads',
      'Priority support',
      'API access',
      'Up to 5 team members',
    ],
  },
  enterprise: {
    name: 'Enterprise',
    description: 'For large teams and organizations',
    price: {
      monthly: 99,
      yearly: 990,
    },
    priceId: {
      monthly: process.env.STRIPE_ENTERPRISE_MONTHLY_PRICE_ID || null,
      yearly: process.env.STRIPE_ENTERPRISE_YEARLY_PRICE_ID || null,
    },
    features: [
      'Unlimited tool uses',
      '50 GB storage',
      'All tools access',
      'No ads',
      'Dedicated support',
      'Full API access',
      'Unlimited team members',
      'Custom integrations',
      'SLA guarantee',
    ],
  },
} as const;

export type PlanType = keyof typeof STRIPE_PLANS;
export type BillingInterval = 'monthly' | 'yearly';
