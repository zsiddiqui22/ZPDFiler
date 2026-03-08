// Core types for the SaaS framework

export type SubscriptionPlan = 'free' | 'pro' | 'enterprise';

export type SubscriptionStatus = 
  | 'active' 
  | 'canceled' 
  | 'past_due' 
  | 'trialing' 
  | 'incomplete';

export interface User {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  owner_id: string;
  plan: SubscriptionPlan;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  subscription_status: SubscriptionStatus | null;
  created_at: string;
  updated_at: string;
}

export interface TenantMember {
  id: string;
  tenant_id: string;
  user_id: string;
  role: 'owner' | 'admin' | 'member';
  created_at: string;
}

export interface ToolUsage {
  id: string;
  tenant_id: string;
  user_id: string;
  tool_id: string;
  usage_count: number;
  date: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author_id: string;
  featured_image: string | null;
  published: boolean;
  published_at: string | null;
  meta_title: string | null;
  meta_description: string | null;
  created_at: string;
  updated_at: string;
}

export interface AnalyticsEvent {
  id: string;
  tenant_id: string;
  user_id: string | null;
  event_type: string;
  event_data: Record<string, unknown>;
  created_at: string;
}

// Tool Plugin System Types
export interface ToolConfig {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: ToolCategory;
  path: string;
  requiredPlan: SubscriptionPlan;
  usageLimit: UsageLimit;
  features: string[];
}

export type ToolCategory = 'pdf' | 'ai' | 'image' | 'seo' | 'utility';

export interface UsageLimit {
  free: number;
  pro: number;
  enterprise: number;
}

export interface ToolResult<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  usage?: {
    credits_used: number;
    credits_remaining: number;
  };
}

// API Types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
  meta?: {
    page?: number;
    per_page?: number;
    total?: number;
  };
}

// Plan limits configuration
export const PLAN_LIMITS = {
  free: {
    tools_per_day: 5,
    storage_mb: 100,
    team_members: 1,
    api_calls_per_day: 100,
  },
  pro: {
    tools_per_day: 100,
    storage_mb: 5000,
    team_members: 5,
    api_calls_per_day: 10000,
  },
  enterprise: {
    tools_per_day: -1, // unlimited
    storage_mb: 50000,
    team_members: -1,
    api_calls_per_day: -1,
  },
} as const;
