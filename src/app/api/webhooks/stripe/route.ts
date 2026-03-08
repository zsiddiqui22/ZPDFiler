import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe/config';
import { handleSubscriptionChange } from '@/lib/stripe/billing';
import type { SubscriptionPlan } from '@/types';
import Stripe from 'stripe';

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature');

  if (!signature) {
    return NextResponse.json(
      { error: 'Missing stripe-signature header' },
      { status: 400 }
    );
  }

  let event: Stripe.Event;

  try {
    event = getStripe().webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error('Webhook signature verification failed:', err);
    return NextResponse.json(
      { error: 'Invalid signature' },
      { status: 400 }
    );
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        const plan = session.metadata?.plan as SubscriptionPlan;
        const subscriptionId = session.subscription as string;

        if (subscriptionId && plan) {
          await handleSubscriptionChange(subscriptionId, 'active', plan);
        }
        break;
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription;
        const priceId = subscription.items.data[0]?.price.id;
        
        // Map price ID to plan
        let plan: SubscriptionPlan = 'free';
        if (priceId === process.env.STRIPE_PRO_MONTHLY_PRICE_ID || 
            priceId === process.env.STRIPE_PRO_YEARLY_PRICE_ID) {
          plan = 'pro';
        } else if (priceId === process.env.STRIPE_ENTERPRISE_MONTHLY_PRICE_ID ||
                   priceId === process.env.STRIPE_ENTERPRISE_YEARLY_PRICE_ID) {
          plan = 'enterprise';
        }

        await handleSubscriptionChange(
          subscription.id,
          subscription.status,
          plan
        );
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;
        await handleSubscriptionChange(
          subscription.id,
          'canceled',
          'free'
        );
        break;
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice & { subscription?: string };
        const subscriptionId = invoice.subscription;
        
        if (subscriptionId) {
          const subscription = await getStripe().subscriptions.retrieve(subscriptionId);
          await handleSubscriptionChange(
            subscriptionId,
            'past_due',
            'free' // Downgrade on failed payment
          );
        }
        break;
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook handler error:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    );
  }
}
