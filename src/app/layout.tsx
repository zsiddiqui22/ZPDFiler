import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: {
    default: 'SaaS Toolkit - PDF, Image, AI & SEO Tools',
    template: '%s | SaaS Toolkit',
  },
  description: 'All-in-one platform for PDF manipulation, image editing, AI content generation, and SEO optimization tools. Free to start, powerful when you upgrade.',
  keywords: ['PDF tools', 'image editor', 'AI tools', 'SEO tools', 'online tools'],
  authors: [{ name: 'SaaS Toolkit' }],
  creator: 'SaaS Toolkit',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_APP_URL,
    title: 'SaaS Toolkit - PDF, Image, AI & SEO Tools',
    description: 'All-in-one platform for PDF, Image, AI, and SEO tools',
    siteName: 'SaaS Toolkit',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SaaS Toolkit - PDF, Image, AI & SEO Tools',
    description: 'All-in-one platform for PDF, Image, AI, and SEO tools',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
