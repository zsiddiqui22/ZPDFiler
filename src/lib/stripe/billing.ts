import { getStripe, STRIPE_PLANS, type PlanType, type BillingInterval } from './config';
import { createServiceClient } from '@/lib/supabase/server';
import type { SubscriptionPlan } from '@/types';

interface CreateCheckoutParams {
  tenantId: string;
  plan: Exclude<PlanType, 'free'>;
  interval: BillingInterval;
  successUrl: string;
  cancelUrl: string;
}

export async function createCheckoutSession({
  tenantId,
  plan,
  interval,
  successUrl,
  cancelUrl,
}: CreateCheckoutParams) {
  const supabase = await createServiceClient();
  
  const { data: tenant } = await supabase
    .from('tenants')
    .select('*')
    .eq('id', tenantId)
    .single();

  const tenantData = tenant as { stripe_customer_id: string | null } | null;
  if (!tenantData) {
    throw new Error('Tenant not found');
  }

  const priceId = STRIPE_PLANS[plan].priceId[interval];
  if (!priceId) {
    throw new Error('Invalid price configuration');
  }

  let customerId = tenantData.stripe_customer_id;

  if (!customerId) {
    const customer = await getStripe().customers.create({
      metadata: {
        tenant_id: tenantId,
      },
    });
    customerId = customer.id;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (supabase as any)
      .from('tenants')
      .update({ stripe_customer_id: customerId })
      .eq('id', tenantId);
  }

  const session = await getStripe().checkout.sessions.create({
    customer: customerId,
    mode: 'subscription',
    payment_method_types: ['card'],
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    success_url: successUrl,
    cancel_url: cancelUrl,
    metadata: {
      tenant_id: tenantId,
      plan,
    },
  });

  return session;
}

export async function createBillingPortalSession(
  tenantId: string,
  returnUrl: string
) {
  const supabase = await createServiceClient();

  const { data: tenant } = await supabase
    .from('tenants')
    .select('stripe_customer_id')
    .eq('id', tenantId)
    .single();

  const tenantData = tenant as { stripe_customer_id: string } | null;
  if (!tenantData?.stripe_customer_id) {
    throw new Error('No billing account found');
  }

  const session = await getStripe().billingPortal.sessions.create({
    customer: tenantData.stripe_customer_id,
    return_url: returnUrl,
  });

  return session;
}

export async function handleSubscriptionChange(
  subscriptionId: string,
  status: string,
  plan: SubscriptionPlan
) {
  const supabase = await createServiceClient();

  const subscription = await getStripe().subscriptions.retrieve(subscriptionId);
  const customerId = subscription.customer as string;

  const { data: tenant } = await supabase
    .from('tenants')
    .select('id')
    .eq('stripe_customer_id', customerId)
    .single();

  const tenantData = tenant as { id: string } | null;
  if (!tenantData) {
    throw new Error('Tenant not found for customer');
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (supabase as any)
    .from('tenants')
    .update({
      plan,
      stripe_subscription_id: subscriptionId,
      subscription_status: status,
    })
    .eq('id', tenantData.id);

  return tenantData.id;
}

export async function cancelSubscription(tenantId: string) {
  const supabase = await createServiceClient();

  const { data: tenant } = await supabase
    .from('tenants')
    .select('stripe_subscription_id')
    .eq('id', tenantId)
    .single();

  const tenantData = tenant as { stripe_subscription_id: string } | null;
  if (!tenantData?.stripe_subscription_id) {
    throw new Error('No active subscription found');
  }

  await getStripe().subscriptions.cancel(tenantData.stripe_subscription_id);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (supabase as any)
    .from('tenants')
    .update({
      plan: 'free',
      subscription_status: 'canceled',
    })
    .eq('id', tenantId);
}
