'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/hooks/use-auth';
import {
  TrendingUp,
  FileText,
  Clock,
  Zap,
} from 'lucide-react';

// Mock analytics data
const weeklyData = [
  { day: 'Mon', usage: 12 },
  { day: 'Tue', usage: 8 },
  { day: 'Wed', usage: 15 },
  { day: 'Thu', usage: 10 },
  { day: 'Fri', usage: 18 },
  { day: 'Sat', usage: 5 },
  { day: 'Sun', usage: 3 },
];

const toolBreakdown = [
  { name: 'Merge PDF', count: 24, percentage: 35 },
  { name: 'Compress Image', count: 18, percentage: 26 },
  { name: 'AI Writer', count: 15, percentage: 22 },
  { name: 'Meta Generator', count: 12, percentage: 17 },
];

const recentActivity = [
  { tool: 'Merge PDF', time: '2 hours ago', files: 3 },
  { tool: 'Compress Image', time: '5 hours ago', files: 1 },
  { tool: 'AI Writer', time: 'Yesterday', files: 0 },
  { tool: 'Meta Generator', time: '2 days ago', files: 0 },
];

export default function AnalyticsPage() {
  const { plan, tenant } = useAuth();

  const totalUsage = weeklyData.reduce((sum, d) => sum + d.usage, 0);
  const avgDaily = Math.round(totalUsage / 7);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Track your tool usage and productivity metrics
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card variant="bordered">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">This Week</p>
                <p className="text-2xl font-bold">{totalUsage} uses</p>
              </div>
              <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-indigo-600" />
              </div>
            </div>
            <p className="text-sm text-green-500 mt-2">+12% vs last week</p>
          </CardContent>
        </Card>

        <Card variant="bordered">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Avg Daily</p>
                <p className="text-2xl font-bold">{avgDaily} uses</p>
              </div>
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-green-600" />
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-2">Based on last 7 days</p>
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
            <p className="text-sm text-gray-500 mt-2">This month</p>
          </CardContent>
        </Card>

        <Card variant="bordered">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Time Saved</p>
                <p className="text-2xl font-bold">~4.2 hrs</p>
              </div>
              <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-orange-600" />
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-2">Estimated</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts & Details */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Weekly Usage Chart */}
        <Card variant="bordered">
          <CardHeader>
            <CardTitle>Weekly Usage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between h-48 gap-2">
              {weeklyData.map((day) => (
                <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                  <div 
                    className="w-full bg-indigo-500 rounded-t transition-all"
                    style={{ height: `${(day.usage / 20) * 100}%` }}
                  />
                  <span className="text-xs text-gray-500">{day.day}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Tool Breakdown */}
        <Card variant="bordered">
          <CardHeader>
            <CardTitle>Tool Usage Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {toolBreakdown.map((tool) => (
                <div key={tool.name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{tool.name}</span>
                    <span className="text-sm text-gray-500">{tool.count} uses</span>
                  </div>
                  <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-indigo-500 rounded-full transition-all"
                      style={{ width: `${tool.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card variant="bordered">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div 
                key={index}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <p className="font-medium">{activity.tool}</p>
                    <p className="text-sm text-gray-500">{activity.time}</p>
                  </div>
                </div>
                {activity.files > 0 && (
                  <Badge>{activity.files} files</Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Pro Upgrade CTA for free users */}
      {plan === 'free' && (
        <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-1">Unlock Advanced Analytics</h3>
                <p className="text-indigo-100">
                  Upgrade to Pro for detailed insights, export options, and historical data.
                </p>
              </div>
              <a 
                href="/pricing"
                className="px-4 py-2 bg-white text-indigo-600 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                Upgrade
              </a>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
