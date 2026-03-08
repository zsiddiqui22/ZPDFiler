import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, X } from 'lucide-react';

const plans = [
  {
    name: 'Free',
    description: 'Perfect for getting started',
    price: { monthly: 0, yearly: 0 },
    features: [
      { name: '5 tool uses per day', included: true },
      { name: '100 MB storage', included: true },
      { name: 'Basic tools access', included: true },
      { name: 'Community support', included: true },
      { name: 'Ad-supported', included: true },
      { name: 'API access', included: false },
      { name: 'Team members', included: false },
      { name: 'Priority support', included: false },
    ],
    cta: 'Get Started Free',
    href: '/auth/signup',
    popular: false,
  },
  {
    name: 'Pro',
    description: 'For power users and small teams',
    price: { monthly: 19, yearly: 190 },
    features: [
      { name: '100 tool uses per day', included: true },
      { name: '5 GB storage', included: true },
      { name: 'All tools access', included: true },
      { name: 'Priority support', included: true },
      { name: 'No ads', included: true },
      { name: 'API access', included: true },
      { name: 'Up to 5 team members', included: true },
      { name: 'Advanced analytics', included: true },
    ],
    cta: 'Start Pro Trial',
    href: '/auth/signup?plan=pro',
    popular: true,
  },
  {
    name: 'Enterprise',
    description: 'For large teams and organizations',
    price: { monthly: 99, yearly: 990 },
    features: [
      { name: 'Unlimited tool uses', included: true },
      { name: '50 GB storage', included: true },
      { name: 'All tools access', included: true },
      { name: 'Dedicated support', included: true },
      { name: 'No ads', included: true },
      { name: 'Full API access', included: true },
      { name: 'Unlimited team members', included: true },
      { name: 'Custom integrations', included: true },
      { name: 'SLA guarantee', included: true },
      { name: 'SSO/SAML', included: true },
    ],
    cta: 'Contact Sales',
    href: '/contact?plan=enterprise',
    popular: false,
  },
];

const faqs = [
  {
    question: 'Can I upgrade or downgrade my plan?',
    answer: 'Yes, you can change your plan at any time. If you upgrade, you\'ll be charged the prorated difference. If you downgrade, your new rate will apply at the next billing cycle.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, MasterCard, American Express) through our secure payment provider Stripe.',
  },
  {
    question: 'Is there a free trial?',
    answer: 'Yes! Pro plan comes with a 14-day free trial. No credit card required to start.',
  },
  {
    question: 'What happens when I reach my usage limit?',
    answer: 'You\'ll be notified when approaching your limit. Free users can upgrade to continue, or wait until the next day for limits to reset.',
  },
];

export default function PricingPage() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4">Pricing</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Choose the plan that fits your needs. All plans include access to our core tools.
          </p>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <Card 
              key={plan.name}
              className={`relative ${plan.popular ? 'border-2 border-indigo-500 shadow-lg' : ''}`}
              variant="bordered"
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge variant="info" className="bg-indigo-600 text-white">
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">${plan.price.monthly}</span>
                  <span className="text-gray-500">/month</span>
                </div>
                {plan.price.yearly > 0 && (
                  <p className="text-sm text-gray-500 mt-1">
                    or ${plan.price.yearly}/year (save 2 months)
                  </p>
                )}
              </CardHeader>

              <CardContent>
                <Link href={plan.href}>
                  <Button 
                    className="w-full mb-6" 
                    variant={plan.popular ? 'primary' : 'outline'}
                  >
                    {plan.cta}
                  </Button>
                </Link>

                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature.name} className="flex items-center gap-3">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                      ) : (
                        <X className="w-5 h-5 text-gray-300 dark:text-gray-600 flex-shrink-0" />
                      )}
                      <span className={feature.included ? '' : 'text-gray-400'}>
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQs */}
        <div className="mt-24 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div 
                key={faq.question}
                className="p-6 bg-gray-50 dark:bg-gray-900 rounded-xl"
              >
                <h3 className="font-semibold mb-2">{faq.question}</h3>
                <p className="text-gray-600 dark:text-gray-400">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-24 text-center">
          <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Our team is here to help you find the right plan.
          </p>
          <Link href="/contact">
            <Button variant="outline">Contact Us</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
