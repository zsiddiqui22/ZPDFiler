import { create } from 'zustand';
import { createClient } from '@/lib/supabase/client';
import type { User, Tenant, SubscriptionPlan } from '@/types';

interface AuthState {
  user: User | null;
  tenant: Tenant | null;
  isLoading: boolean;
  isInitialized: boolean;
  
  initialize: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<{ error?: string; code?: string }>;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error?: string; needsEmailConfirmation?: boolean }>;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;
  refreshTenant: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  tenant: null,
  isLoading: true,
  isInitialized: false,

  initialize: async () => {
    const supabase = createClient();
    
    const { data: { user: authUser } } = await supabase.auth.getUser();
    
    if (authUser) {
      const { data: user } = await supabase
        .from('users')
        .select('*')
        .eq('id', authUser.id)
        .single();

      const { data: membership } = await supabase
        .from('tenant_members')
        .select('tenant_id')
        .eq('user_id', authUser.id)
        .single();

      const membershipTenantId = (membership as { tenant_id: string } | null)?.tenant_id;
      let tenant = null;
      if (membershipTenantId) {
        const { data: tenantData } = await supabase
          .from('tenants')
          .select('*')
          .eq('id', membershipTenantId)
          .single();
        tenant = tenantData;
      }

      set({ user, tenant, isLoading: false, isInitialized: true });
    } else {
      set({ user: null, tenant: null, isLoading: false, isInitialized: true });
    }

    supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_OUT') {
        set({ user: null, tenant: null });
      } else if (session?.user && event === 'SIGNED_IN') {
        await get().refreshUser();
        await get().refreshTenant();
      }
    });
  },

  signIn: async (email, password) => {
    const supabase = createClient();
    set({ isLoading: true });

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      set({ isLoading: false });
      return {
        error: error.message,
        code: error.message?.toLowerCase().includes('email not confirmed')
          ? 'EMAIL_NOT_CONFIRMED'
          : undefined,
      };
    }

    await get().refreshUser();
    await get().refreshTenant();
    set({ isLoading: false });
    return {};
  },

  signUp: async (email, password, fullName) => {
    const supabase = createClient();
    set({ isLoading: true });

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
      },
    });

    if (error) {
      set({ isLoading: false });
      return { error: error.message };
    }

    if (data.user) {
      // Create user profile
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await (supabase as any).from('users').insert({
        id: data.user.id,
        email,
        full_name: fullName,
      });

      // Create default tenant
      const tenantSlug = email.split('@')[0].toLowerCase().replace(/[^a-z0-9]/g, '-');
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data: tenant } = await (supabase as any)
        .from('tenants')
        .insert({
          name: `${fullName}'s Workspace`,
          slug: `${tenantSlug}-${Date.now()}`,
          owner_id: data.user.id,
          plan: 'free' as SubscriptionPlan,
        })
        .select()
        .single();

      if (tenant) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await (supabase as any).from('tenant_members').insert({
          tenant_id: tenant.id,
          user_id: data.user.id,
          role: 'owner',
        });
      }
    }

    set({ isLoading: false });
    // When session is null, Supabase requires email confirmation before login
    return { needsEmailConfirmation: !data.session };
  },

  signOut: async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    set({ user: null, tenant: null });
  },

  refreshUser: async () => {
    const supabase = createClient();
    const { data: { user: authUser } } = await supabase.auth.getUser();
    
    if (authUser) {
      const { data: user } = await supabase
        .from('users')
        .select('*')
        .eq('id', authUser.id)
        .single();
      set({ user });
    }
  },

  refreshTenant: async () => {
    const supabase = createClient();
    const { data: { user: authUser } } = await supabase.auth.getUser();
    
    if (authUser) {
      const { data: membership } = await supabase
        .from('tenant_members')
        .select('tenant_id')
        .eq('user_id', authUser.id)
        .single();

      const membershipTenantId = (membership as { tenant_id: string } | null)?.tenant_id;
      if (membershipTenantId) {
        const { data: tenant } = await supabase
          .from('tenants')
          .select('*')
          .eq('id', membershipTenantId)
          .single();
        set({ tenant });
      }
    }
  },
}));
