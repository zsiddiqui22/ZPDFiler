import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils';

// Mock blog posts - in production, fetch from Supabase
const posts = [
  {
    slug: 'how-to-merge-pdf-files',
    title: 'How to Merge PDF Files: Complete Guide',
    excerpt: 'Learn the easiest ways to combine multiple PDF documents into a single file using our free online tool.',
    category: 'Tutorial',
    author: 'John Doe',
    published_at: '2024-01-15',
    featured_image: '/blog/merge-pdf.jpg',
    read_time: '5 min read',
  },
  {
    slug: 'compress-images-for-web',
    title: 'Image Compression for Web: Best Practices',
    excerpt: 'Discover how to optimize your images for faster page loads without sacrificing quality.',
    category: 'Guide',
    author: 'Jane Smith',
    published_at: '2024-01-10',
    featured_image: '/blog/compress-images.jpg',
    read_time: '7 min read',
  },
  {
    slug: 'ai-content-writing-tips',
    title: 'AI Content Writing: Tips for Better Results',
    excerpt: 'Get the most out of AI text generation with these proven techniques and prompt strategies.',
    category: 'AI',
    author: 'Bob Wilson',
    published_at: '2024-01-05',
    featured_image: '/blog/ai-writing.jpg',
    read_time: '6 min read',
  },
  {
    slug: 'seo-meta-tags-guide',
    title: 'SEO Meta Tags: The Ultimate Guide',
    excerpt: 'Everything you need to know about meta tags and how they impact your search rankings.',
    category: 'SEO',
    author: 'Alice Brown',
    published_at: '2024-01-01',
    featured_image: '/blog/seo-meta.jpg',
    read_time: '8 min read',
  },
];

const categories = ['All', 'Tutorial', 'Guide', 'AI', 'SEO', 'News'];

export default function BlogPage() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4">Blog</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Tips, Tutorials & Updates
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Learn how to get the most out of our tools and stay updated with the latest features.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                category === 'All'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        <Link href={`/blog/${posts[0].slug}`}>
          <Card className="mb-12 overflow-hidden hover:shadow-lg transition-shadow" variant="bordered">
            <div className="grid md:grid-cols-2">
              <div className="aspect-video md:aspect-auto bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <span className="text-white text-2xl font-bold">Featured Post</span>
              </div>
              <CardContent className="p-8">
                <Badge className="mb-3">{posts[0].category}</Badge>
                <h2 className="text-2xl font-bold mb-3">{posts[0].title}</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{posts[0].excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>{posts[0].author}</span>
                  <span>•</span>
                  <span>{formatDate(posts[0].published_at)}</span>
                  <span>•</span>
                  <span>{posts[0].read_time}</span>
                </div>
              </CardContent>
            </div>
          </Card>
        </Link>

        {/* Post Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.slice(1).map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <Card className="h-full hover:shadow-lg transition-shadow group" variant="bordered">
                <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 flex items-center justify-center">
                  <span className="text-gray-400 text-sm">Image</span>
                </div>
                <CardContent className="p-6">
                  <Badge className="mb-3" variant="default">{post.category}</Badge>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-indigo-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span>{formatDate(post.published_at)}</span>
                    <span>•</span>
                    <span>{post.read_time}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Newsletter CTA */}
        <div className="mt-16 text-center p-12 bg-gray-50 dark:bg-gray-900 rounded-2xl">
          <h2 className="text-2xl font-bold mb-3">Stay Updated</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
            Get the latest tutorials, tips, and product updates delivered to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
