import { createServiceClient } from '@/lib/supabase/server';
import { PLAN_LIMITS, type SubscriptionPlan } from '@/types';

interface UsageCheckResult {
  allowed: boolean;
  usage_count: number;
  limit: number;
  remaining: number;
}

export async function checkToolUsage(
  tenantId: string,
  userId: string,
  toolId: string
): Promise<UsageCheckResult> {
  const supabase = await createServiceClient();

  const { data: tenant } = await supabase
    .from('tenants')
    .select('plan')
    .eq('id', tenantId)
    .single();

  const tenantData = tenant as { plan: SubscriptionPlan } | null;
  if (!tenantData) {
    return { allowed: false, usage_count: 0, limit: 0, remaining: 0 };
  }

  const plan = tenantData.plan;
  const limit = PLAN_LIMITS[plan].tools_per_day;

  if (limit === -1) {
    return { allowed: true, usage_count: 0, limit: -1, remaining: -1 };
  }

  const today = new Date().toISOString().split('T')[0];

  const { data: usage } = await supabase
    .from('tool_usage')
    .select('usage_count')
    .eq('tenant_id', tenantId)
    .eq('user_id', userId)
    .eq('tool_id', toolId)
    .eq('date', today)
    .single();

  const usageData = usage as { usage_count: number } | null;
  const currentUsage = usageData?.usage_count || 0;
  const remaining = limit - currentUsage;

  return {
    allowed: currentUsage < limit,
    usage_count: currentUsage,
    limit,
    remaining: Math.max(0, remaining),
  };
}

export async function incrementToolUsage(
  tenantId: string,
  userId: string,
  toolId: string
): Promise<void> {
  const supabase = await createServiceClient();
  const today = new Date().toISOString().split('T')[0];

  const { data: existing } = await supabase
    .from('tool_usage')
    .select('id, usage_count')
    .eq('tenant_id', tenantId)
    .eq('user_id', userId)
    .eq('tool_id', toolId)
    .eq('date', today)
    .single();

  const existingData = existing as { id: string; usage_count: number } | null;
  if (existingData) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (supabase as any)
      .from('tool_usage')
      .update({ usage_count: existingData.usage_count + 1 })
      .eq('id', existingData.id);
  } else {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (supabase as any).from('tool_usage').insert({
      tenant_id: tenantId,
      user_id: userId,
      tool_id: toolId,
      usage_count: 1,
      date: today,
    });
  }
}

export async function getTenantUsageStats(tenantId: string) {
  const supabase = await createServiceClient();
  const today = new Date().toISOString().split('T')[0];

  const { data: tenant } = await supabase
    .from('tenants')
    .select('plan')
    .eq('id', tenantId)
    .single();

  const tenantData = tenant as { plan: SubscriptionPlan } | null;
  if (!tenantData) {
    throw new Error('Tenant not found');
  }

  const plan = tenantData.plan;
  const limits = PLAN_LIMITS[plan];

  const { data: todayUsage } = await supabase
    .from('tool_usage')
    .select('tool_id, usage_count')
    .eq('tenant_id', tenantId)
    .eq('date', today);

  const todayUsageData = todayUsage as { tool_id: string; usage_count: number }[] | null;
  const totalTodayUsage = todayUsageData?.reduce(
    (sum, item) => sum + item.usage_count,
    0
  ) || 0;

  return {
    plan,
    limits,
    today: {
      usage: totalTodayUsage,
      limit: limits.tools_per_day,
      remaining:
        limits.tools_per_day === -1
          ? -1
          : Math.max(0, limits.tools_per_day - totalTodayUsage),
    },
    breakdown: todayUsageData || [],
  };
}
