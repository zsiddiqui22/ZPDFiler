'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { getToolsByCategory } from '@/lib/tools/registry';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AdWrapper } from '@/components/ads/ad-wrapper';
import { useAuth } from '@/hooks/use-auth';
import { FileText, Image, Sparkles, Search, Lock } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  pdf: FileText,
  image: Image,
  ai: Sparkles,
  seo: Search,
};

export default function ToolCategoryPage() {
  const params = useParams();
  const category = params.category as string;
  const { plan } = useAuth();
  const tools = getToolsByCategory(category as 'pdf' | 'image' | 'ai' | 'seo');
  const IconComponent = iconMap[category] || FileText;
  const planHierarchy = { free: 0, pro: 1, enterprise: 2 };

  return (
    <AdWrapper>
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <IconComponent className="w-8 h-8 text-indigo-600" />
          <div>
            <h1 className="text-2xl font-bold capitalize">{category} Tools</h1>
            <p className="text-gray-500 dark:text-gray-400">
              Choose a tool to get started
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tools.map((tool) => {
            const hasAccess = planHierarchy[plan] >= planHierarchy[tool.requiredPlan];
            return (
              <Link key={tool.id} href={hasAccess ? tool.path : '/pricing'}>
                <Card className="h-full hover:shadow-md transition-shadow" variant="bordered">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold">{tool.name}</h3>
                      {!hasAccess && <Lock className="w-4 h-4 text-gray-400" />}
                      {tool.requiredPlan !== 'free' && (
                        <Badge variant={tool.requiredPlan === 'pro' ? 'info' : 'warning'}>
                          {tool.requiredPlan.toUpperCase()}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {tool.description}
                    </p>
                    {hasAccess && (
                      <p className="text-xs text-gray-400 mt-2">
                        {tool.usageLimit[plan] === -1 ? 'Unlimited' : `${tool.usageLimit[plan]} uses/day`}
                      </p>
                    )}
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </AdWrapper>
  );
}
