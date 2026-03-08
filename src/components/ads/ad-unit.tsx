'use client';

import { useEffect, useRef } from 'react';
import { useAuth } from '@/hooks/use-auth';

declare global {
  interface Window {
    adsbygoogle: unknown[];
  }
}

interface AdUnitProps {
  slot: string;
  format?: 'auto' | 'rectangle' | 'horizontal' | 'vertical';
  responsive?: boolean;
  className?: string;
}

export function AdUnit({ 
  slot, 
  format = 'auto', 
  responsive = true,
  className = '' 
}: AdUnitProps) {
  const { plan, isLoading } = useAuth();
  const adRef = useRef<HTMLDivElement>(null);
  const isAdLoaded = useRef(false);

  useEffect(() => {
    if (isLoading || plan !== 'free' || isAdLoaded.current) return;

    try {
      if (typeof window !== 'undefined' && adRef.current) {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        isAdLoaded.current = true;
      }
    } catch {
      console.error('AdSense error');
    }
  }, [plan, isLoading]);

  // Don't show ads for paid users
  if (plan !== 'free') {
    return null;
  }

  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  if (!clientId) {
    // Development placeholder
    return (
      <div 
        className={`bg-gray-100 dark:bg-gray-800 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-400 text-sm ${className}`}
        style={{ minHeight: format === 'horizontal' ? '90px' : '250px' }}
      >
        <span>Ad Space (Free Plan Only)</span>
      </div>
    );
  }

  return (
    <div ref={adRef} className={className}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={clientId}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={responsive}
      />
    </div>
  );
}

// Pre-configured ad units for common placements
export function SidebarAd() {
  return <AdUnit slot="sidebar-ad" format="vertical" className="w-full" />;
}

export function BannerAd() {
  return <AdUnit slot="banner-ad" format="horizontal" className="w-full" />;
}

export function InContentAd() {
  return <AdUnit slot="in-content-ad" format="rectangle" className="my-6 mx-auto max-w-md" />;
}

export function ToolResultAd() {
  return (
    <div className="mt-8 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
      <p className="text-xs text-gray-500 mb-2">Advertisement</p>
      <AdUnit slot="tool-result-ad" format="auto" />
    </div>
  );
}
