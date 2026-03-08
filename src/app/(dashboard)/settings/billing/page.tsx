'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { STRIPE_PLANS } from '@/lib/stripe/config';
import { Check, CreditCard, ArrowUpRight } from 'lucide-react';

export default function BillingPage() {
  const { plan, tenant } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const currentPlan = STRIPE_PLANS[plan as keyof typeof STRIPE_PLANS];

  const handleUpgrade = async (targetPlan: 'pro' | 'enterprise') => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/billing/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan: targetPlan, interval: 'monthly' }),
      });
      const { url } = await response.json();
      window.location.href = url;
    } catch (error) {
      console.error('Checkout error:', error);
    }
    setIsLoading(false);
  };

  const handleManageBilling = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/billing/portal', {
        method: 'POST',
      });
      const { url } = await response.json();
      window.location.href = url;
    } catch (error) {
      console.error('Portal error:', error);
    }
    setIsLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Billing</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Manage your subscription and billing information
        </p>
      </div>

      {/* Current Plan */}
      <Card variant="bordered">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Current Plan</CardTitle>
              <CardDescription>Your subscription details</CardDescription>
            </div>
            <Badge variant={plan === 'free' ? 'default' : 'success'} className="text-lg px-4 py-1">
              {currentPlan.name}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-500 mb-1">Monthly Price</p>
              <p className="text-3xl font-bold">
                ${currentPlan.price.monthly}
                <span className="text-base font-normal text-gray-500">/month</span>
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-2">Features</p>
              <ul className="space-y-1">
                {currentPlan.features.slice(0, 4).map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-500" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {plan !== 'free' && (
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <Button onClick={handleManageBilling} variant="outline" isLoading={isLoading}>
                <CreditCard className="w-4 h-4 mr-2" />
                Manage Billing
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Usage */}
      <Card variant="bordered">
        <CardHeader>
          <CardTitle>Usage This Month</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Tool Uses</span>
              <span>{plan === 'free' ? '3 / 5 per day' : '25 / 100 per day'}</span>
            </div>
            <Progress value={plan === 'free' ? 60 : 25} />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Storage</span>
              <span>{plan === 'free' ? '45 MB / 100 MB' : '1.2 GB / 5 GB'}</span>
            </div>
            <Progress value={plan === 'free' ? 45 : 24} />
          </div>
        </CardContent>
      </Card>

      {/* Upgrade Options */}
      {plan === 'free' && (
        <div className="grid md:grid-cols-2 gap-4">
          <Card variant="bordered" className="border-indigo-200 dark:border-indigo-800">
            <CardContent className="pt-6">
              <Badge variant="info" className="mb-3">RECOMMENDED</Badge>
              <h3 className="text-xl font-bold">Pro</h3>
              <p className="text-3xl font-bold mt-2">
                $19<span className="text-base font-normal text-gray-500">/month</span>
              </p>
              <ul className="mt-4 space-y-2">
                {STRIPE_PLANS.pro.features.slice(0, 5).map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-500" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button 
                className="w-full mt-6" 
                onClick={() => handleUpgrade('pro')}
                isLoading={isLoading}
              >
                Upgrade to Pro
                <ArrowUpRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>

          <Card variant="bordered">
            <CardContent className="pt-6">
              <Badge className="mb-3">ENTERPRISE</Badge>
              <h3 className="text-xl font-bold">Enterprise</h3>
              <p className="text-3xl font-bold mt-2">
                $99<span className="text-base font-normal text-gray-500">/month</span>
              </p>
              <ul className="mt-4 space-y-2">
                {STRIPE_PLANS.enterprise.features.slice(0, 5).map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-500" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button 
                variant="outline" 
                className="w-full mt-6"
                onClick={() => handleUpgrade('enterprise')}
                isLoading={isLoading}
              >
                Upgrade to Enterprise
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
