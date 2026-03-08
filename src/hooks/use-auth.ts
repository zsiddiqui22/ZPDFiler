'use client';

import { useEffect } from 'react';
import { useAuthStore } from '@/stores/auth-store';

export function useAuth() {
  const store = useAuthStore();

  useEffect(() => {
    if (!store.isInitialized) {
      store.initialize();
    }
  }, [store]);

  return {
    user: store.user,
    tenant: store.tenant,
    isLoading: store.isLoading,
    isAuthenticated: !!store.user,
    plan: store.tenant?.plan || 'free',
    signIn: store.signIn,
    signUp: store.signUp,
    signOut: store.signOut,
  };
}

export function useRequireAuth() {
  const auth = useAuth();

  useEffect(() => {
    if (!auth.isLoading && !auth.isAuthenticated) {
      window.location.href = '/auth/login';
    }
  }, [auth.isLoading, auth.isAuthenticated]);

  return auth;
}

export function usePlanCheck(requiredPlan: 'free' | 'pro' | 'enterprise') {
  const { plan, isLoading } = useAuth();

  const planHierarchy = { free: 0, pro: 1, enterprise: 2 };
  const hasAccess = planHierarchy[plan] >= planHierarchy[requiredPlan];

  return {
    hasAccess,
    currentPlan: plan,
    requiredPlan,
    isLoading,
  };
}
