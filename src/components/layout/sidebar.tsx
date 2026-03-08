'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  LayoutDashboard,
  FileText,
  Image,
  Sparkles,
  Search,
  Settings,
  CreditCard,
  Users,
  BarChart3,
  ChevronRight,
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'PDF Tools', href: '/tools/pdf', icon: FileText },
  { name: 'Image Tools', href: '/tools/image', icon: Image },
  { name: 'AI Tools', href: '/tools/ai', icon: Sparkles },
  { name: 'SEO Tools', href: '/tools/seo', icon: Search },
];

const settingsNav = [
  { name: 'Settings', href: '/settings', icon: Settings },
  { name: 'Billing', href: '/settings/billing', icon: CreditCard },
  { name: 'Team', href: '/settings/team', icon: Users },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
];

export function Sidebar() {
  const pathname = usePathname();
  const { plan, tenant } = useAuth();

  const usagePercent = plan === 'free' ? 60 : 25; // Mock data

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:border-r lg:border-gray-200 dark:lg:border-gray-800 lg:bg-white dark:lg:bg-gray-950 lg:pt-16">
      <div className="flex flex-col flex-1 overflow-y-auto pt-5 pb-4">
        {/* Usage Card */}
        <div className="px-4 mb-6">
          <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-900">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Daily Usage</span>
              <Badge variant={plan === 'free' ? 'warning' : 'success'}>
                {plan.toUpperCase()}
              </Badge>
            </div>
            <Progress value={usagePercent} className="mb-2" />
            <p className="text-xs text-gray-500">
              {plan === 'free' ? '3 of 5 uses today' : '25 of 100 uses today'}
            </p>
            {plan === 'free' && (
              <Link 
                href="/pricing" 
                className="mt-3 flex items-center text-xs text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Upgrade for more
                <ChevronRight className="w-3 h-3 ml-1" />
              </Link>
            )}
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 px-2 space-y-1">
          {navigation.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                  isActive
                    ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                )}
              >
                <item.icon
                  className={cn(
                    'mr-3 h-5 w-5 flex-shrink-0',
                    isActive
                      ? 'text-indigo-600 dark:text-indigo-400'
                      : 'text-gray-400 group-hover:text-gray-500'
                  )}
                />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Settings Navigation */}
        <div className="px-2 pt-4 mt-4 border-t border-gray-200 dark:border-gray-800">
          <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Settings
          </p>
          {settingsNav.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                  isActive
                    ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                )}
              >
                <item.icon
                  className={cn(
                    'mr-3 h-5 w-5 flex-shrink-0',
                    isActive
                      ? 'text-indigo-600 dark:text-indigo-400'
                      : 'text-gray-400 group-hover:text-gray-500'
                  )}
                />
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Workspace Info */}
        {tenant && (
          <div className="px-4 py-4 mt-auto border-t border-gray-200 dark:border-gray-800">
            <p className="text-xs text-gray-500 truncate">{tenant.name}</p>
          </div>
        )}
      </div>
    </aside>
  );
}
