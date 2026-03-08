'use client';

import Link from 'next/link';
import { useAuth } from '@/hooks/use-auth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { AdWrapper } from '@/components/ads/ad-wrapper';
import {
  FileText,
  Image,
  Sparkles,
  Search,
  ArrowRight,
  TrendingUp,
  Clock,
  Zap,
} from 'lucide-react';

const recentTools = [
  { name: 'Merge PDF', icon: FileText, path: '/tools/pdf/merge', time: '2 hours ago' },
  { name: 'Compress Image', icon: Image, path: '/tools/image/compress', time: '5 hours ago' },
  { name: 'AI Summarizer', icon: Sparkles, path: '/tools/ai/summarizer', time: 'Yesterday' },
];

const quickTools = [
  { name: 'Merge PDF', icon: FileText, path: '/tools/pdf/merge', color: 'bg-red-500' },
  { name: 'Resize Image', icon: Image, path: '/tools/image/resize', color: 'bg-green-500' },
  { name: 'AI Writer', icon: Sparkles, path: '/tools/ai/text-generator', color: 'bg-purple-500' },
  { name: 'Meta Tags', icon: Search, path: '/tools/seo/meta-generator', color: 'bg-blue-500' },
];

export default function DashboardPage() {
  const { user, tenant, plan } = useAuth();

  const usageStats = {
    used: plan === 'free' ? 3 : 25,
    limit: plan === 'free' ? 5 : 100,
  };

  return (
    <AdWrapper>
      <div className="space-y-8">
        {/* Welcome Header */}
        <div>
          <h1 className="text-2xl font-bold">
            Welcome back, {user?.full_name?.split(' ')[0] || 'User'}!
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Here&apos;s what&apos;s happening with your account today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card variant="bordered">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Daily Usage</p>
                  <p className="text-2xl font-bold">
                    {usageStats.used}/{usageStats.limit === -1 ? '∞' : usageStats.limit}
                  </p>
                </div>
                <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-indigo-600" />
                </div>
              </div>
              <Progress 
                value={(usageStats.used / (usageStats.limit === -1 ? 100 : usageStats.limit)) * 100} 
                className="mt-3"
              />
            </CardContent>
          </Card>

          <Card variant="bordered">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Tools Used</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-3">This month</p>
            </CardContent>
          </Card>

          <Card variant="bordered">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Files Processed</p>
                  <p className="text-2xl font-bold">48</p>
                </div>
                <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-purple-600" />
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-3">This month</p>
            </CardContent>
          </Card>

          <Card variant="bordered">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Current Plan</p>
                  <p className="text-2xl font-bold capitalize">{plan}</p>
                </div>
                <Badge variant={plan === 'free' ? 'warning' : 'success'}>
                  {plan === 'free' ? 'Upgrade' : 'Active'}
                </Badge>
              </div>
              {plan === 'free' && (
                <Link href="/pricing">
                  <Button size="sm" className="mt-3 w-full">
                    Upgrade to Pro
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quick Access Tools */}
        <Card variant="bordered">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Quick Access
              <Link href="/tools">
                <Button variant="ghost" size="sm">
                  View All
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {quickTools.map((tool) => (
                <Link key={tool.name} href={tool.path}>
                  <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-md transition-all cursor-pointer group">
                    <div className={`w-10 h-10 ${tool.color} rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                      <tool.icon className="w-5 h-5 text-white" />
                    </div>
                    <p className="font-medium">{tool.name}</p>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card variant="bordered">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentTools.length > 0 ? (
              <div className="space-y-4">
                {recentTools.map((tool, index) => (
                  <Link key={index} href={tool.path}>
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                          <tool.icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        </div>
                        <div>
                          <p className="font-medium">{tool.name}</p>
                          <p className="text-sm text-gray-500">{tool.time}</p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-400" />
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">No recent activity</p>
                <Link href="/tools">
                  <Button variant="outline" className="mt-4">
                    Explore Tools
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdWrapper>
  );
}
