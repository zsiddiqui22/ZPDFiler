import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Image, 
  Sparkles, 
  Search,
  Merge,
  Split,
  Minimize,
  Edit,
  ScanText,
  Scaling,
  RefreshCw,
  Crop,
  Eraser,
  Languages,
  ImagePlus,
  Code,
  ClipboardCheck,
  Link as LinkIcon,
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Merge,
  Split,
  Minimize,
  Edit,
  ScanText,
  Scaling,
  RefreshCw,
  Crop,
  Eraser,
  Languages,
  ImagePlus,
  Code,
  ClipboardCheck,
  Link: LinkIcon,
  Image,
  FileText,
  Sparkles,
  Search,
};

const categories = [
  {
    id: 'pdf',
    name: 'PDF Tools',
    description: 'Manipulate and convert PDF documents',
    icon: FileText,
    color: 'bg-red-500',
    tools: [
      { id: 'merge', name: 'Merge PDF', description: 'Combine multiple PDFs', icon: 'Merge', plan: 'free' },
      { id: 'split', name: 'Split PDF', description: 'Split PDF into parts', icon: 'Split', plan: 'free' },
      { id: 'compress', name: 'Compress PDF', description: 'Reduce PDF size', icon: 'Minimize', plan: 'free' },
      { id: 'to-image', name: 'PDF to Image', description: 'Convert PDF to images', icon: 'Image', plan: 'free' },
      { id: 'edit', name: 'Edit PDF', description: 'Edit text & annotations', icon: 'Edit', plan: 'pro' },
      { id: 'ocr', name: 'PDF OCR', description: 'Extract text from scans', icon: 'ScanText', plan: 'pro' },
    ],
  },
  {
    id: 'image',
    name: 'Image Tools',
    description: 'Edit and optimize images',
    icon: Image,
    color: 'bg-green-500',
    tools: [
      { id: 'resize', name: 'Resize Image', description: 'Change image dimensions', icon: 'Scaling', plan: 'free' },
      { id: 'compress', name: 'Compress Image', description: 'Reduce file size', icon: 'Minimize', plan: 'free' },
      { id: 'convert', name: 'Convert Image', description: 'Change image format', icon: 'RefreshCw', plan: 'free' },
      { id: 'crop', name: 'Crop Image', description: 'Crop and rotate', icon: 'Crop', plan: 'free' },
      { id: 'remove-bg', name: 'Remove Background', description: 'AI background removal', icon: 'Eraser', plan: 'pro' },
    ],
  },
  {
    id: 'ai',
    name: 'AI Tools',
    description: 'AI-powered content tools',
    icon: Sparkles,
    color: 'bg-purple-500',
    tools: [
      { id: 'text-generator', name: 'AI Text Generator', description: 'Generate content', icon: 'Sparkles', plan: 'pro' },
      { id: 'summarizer', name: 'AI Summarizer', description: 'Summarize documents', icon: 'FileText', plan: 'pro' },
      { id: 'translator', name: 'AI Translator', description: 'Translate content', icon: 'Languages', plan: 'pro' },
      { id: 'image-generator', name: 'AI Image Generator', description: 'Create images', icon: 'ImagePlus', plan: 'enterprise' },
    ],
  },
  {
    id: 'seo',
    name: 'SEO Tools',
    description: 'Optimize for search engines',
    icon: Search,
    color: 'bg-blue-500',
    tools: [
      { id: 'meta-generator', name: 'Meta Tag Generator', description: 'Generate meta tags', icon: 'Code', plan: 'free' },
      { id: 'keyword-analyzer', name: 'Keyword Analyzer', description: 'Analyze keywords', icon: 'Search', plan: 'pro' },
      { id: 'site-audit', name: 'Site Audit', description: 'SEO site audit', icon: 'ClipboardCheck', plan: 'pro' },
      { id: 'backlink-checker', name: 'Backlink Checker', description: 'Check backlinks', icon: 'Link', plan: 'enterprise' },
    ],
  },
];

export default function ToolsPage() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4">All Tools</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Powerful Tools for Every Task
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Browse our complete collection of PDF, Image, AI, and SEO tools.
          </p>
        </div>

        {/* Categories */}
        <div className="space-y-16">
          {categories.map((category) => (
            <section key={category.id}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 ${category.color} rounded-lg flex items-center justify-center`}>
                  <category.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{category.name}</h2>
                  <p className="text-gray-500 dark:text-gray-400">{category.description}</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.tools.map((tool) => {
                  const IconComponent = iconMap[tool.icon] || FileText;
                  return (
                    <Link 
                      key={tool.id} 
                      href={`/tools/${category.id}/${tool.id}`}
                    >
                      <Card className="h-full hover:shadow-md transition-shadow cursor-pointer group" variant="bordered">
                        <CardContent className="pt-6">
                          <div className="flex items-start justify-between mb-3">
                            <div className={`w-10 h-10 ${category.color} bg-opacity-10 dark:bg-opacity-20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                              <IconComponent className={`w-5 h-5 ${category.color.replace('bg-', 'text-').replace('-500', '-600')}`} />
                            </div>
                            {tool.plan !== 'free' && (
                              <Badge variant={tool.plan === 'pro' ? 'info' : 'warning'}>
                                {tool.plan.toUpperCase()}
                              </Badge>
                            )}
                          </div>
                          <h3 className="font-semibold mb-1">{tool.name}</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {tool.description}
                          </p>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
