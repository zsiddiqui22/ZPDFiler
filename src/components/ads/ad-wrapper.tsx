'use client';

import { useAuth } from '@/hooks/use-auth';
import { SidebarAd } from './ad-unit';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface AdWrapperProps {
  children: React.ReactNode;
  showSidebarAd?: boolean;
}

export function AdWrapper({ children, showSidebarAd = true }: AdWrapperProps) {
  const { plan } = useAuth();

  return (
    <div className="flex gap-6">
      <div className="flex-1">{children}</div>
      
      {plan === 'free' && showSidebarAd && (
        <aside className="hidden xl:block w-[300px] space-y-6">
          <SidebarAd />
          
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg p-6 text-white">
            <h3 className="font-semibold mb-2">Remove Ads</h3>
            <p className="text-sm opacity-90 mb-4">
              Upgrade to Pro for an ad-free experience and unlock all premium tools.
            </p>
            <Link href="/pricing">
              <Button 
                variant="secondary" 
                className="w-full bg-white text-indigo-600 hover:bg-gray-100"
              >
                Upgrade Now
              </Button>
            </Link>
          </div>
        </aside>
      )}
    </div>
  );
}
