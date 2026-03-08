import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  FileText,
  Image,
  Sparkles,
  Search,
  ArrowRight,
  Check,
  Zap,
  Shield,
  Globe,
} from 'lucide-react';

const toolCategories = [
  {
    icon: FileText,
    name: 'PDF Tools',
    description: 'Merge, split, compress, and convert PDF files',
    tools: ['Merge PDF', 'Split PDF', 'Compress PDF', 'PDF to Image'],
    href: '/tools/pdf',
    color: 'bg-red-500',
  },
  {
    icon: Image,
    name: 'Image Tools',
    description: 'Resize, compress, convert, and edit images',
    tools: ['Resize Image', 'Compress Image', 'Remove Background', 'Convert Format'],
    href: '/tools/image',
    color: 'bg-green-500',
  },
  {
    icon: Sparkles,
    name: 'AI Tools',
    description: 'AI-powered content generation and analysis',
    tools: ['Text Generator', 'Summarizer', 'Translator', 'Image Generator'],
    href: '/tools/ai',
    color: 'bg-purple-500',
  },
  {
    icon: Search,
    name: 'SEO Tools',
    description: 'Optimize your website for search engines',
    tools: ['Meta Generator', 'Keyword Analyzer', 'Site Audit', 'Backlink Checker'],
    href: '/tools/seo',
    color: 'bg-blue-500',
  },
];

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Process files in seconds with our optimized cloud infrastructure.',
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    description: 'Your files are encrypted and automatically deleted after processing.',
  },
  {
    icon: Globe,
    title: 'Works Everywhere',
    description: 'No installation needed. Use on any device with a web browser.',
  },
];

const stats = [
  { label: 'Tools Available', value: '25+' },
  { label: 'Files Processed', value: '10M+' },
  { label: 'Happy Users', value: '500K+' },
  { label: 'Uptime', value: '99.9%' },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4" variant="info">
              Free tools, no registration required
            </Badge>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
              All Your{' '}
              <span className="gradient-text">Digital Tools</span>
              {' '}in One Place
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              PDF manipulation, image editing, AI content generation, and SEO optimization. 
              Everything you need to boost your productivity.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/tools">
                <Button size="lg" className="w-full sm:w-auto">
                  Explore Tools
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/pricing">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  View Pricing
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-gray-200 dark:border-gray-800">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl md:text-4xl font-bold text-indigo-600 dark:text-indigo-400">
                    {stat.value}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tool Categories */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Powerful Tools for Every Need
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Choose from our comprehensive suite of tools designed to streamline your workflow.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {toolCategories.map((category) => (
              <Link key={category.name} href={category.href}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group" variant="bordered">
                  <CardContent className="pt-6">
                    <div className={`w-12 h-12 ${category.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <category.icon className="w-6 h-6 text-white" />
                    </div>
                    
                    <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
                      {category.description}
                    </p>
                    
                    <ul className="space-y-1">
                      {category.tools.map((tool) => (
                        <li key={tool} className="text-sm text-gray-600 dark:text-gray-300 flex items-center">
                          <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose SaaS Toolkit?
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Built for speed, security, and simplicity.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-indigo-600 to-purple-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-indigo-100 mb-8 max-w-xl mx-auto">
            Join thousands of users who trust SaaS Toolkit for their daily productivity needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup">
              <Button size="lg" className="bg-white text-indigo-600 hover:bg-gray-100 w-full sm:w-auto">
                Create Free Account
              </Button>
            </Link>
            <Link href="/tools">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 w-full sm:w-auto">
                Try Without Signing Up
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
