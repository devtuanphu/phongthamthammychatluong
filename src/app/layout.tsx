import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { SITE_NAME, DEFAULT_SEO, SITE_DOMAIN } from '@/lib/constants';

const inter = Inter({
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_DOMAIN),
  title: {
    default: DEFAULT_SEO.metaTitle,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_SEO.metaDescription,
  keywords: ['thẩm mỹ', 'phòng khám thẩm mỹ', '10 Trần Điền', 'Số 10 Trần Điền', 'thẩm mỹ Hà Nội', 'nâng mũi', 'cắt mí'],
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: SITE_DOMAIN,
    siteName: SITE_NAME,
    title: DEFAULT_SEO.metaTitle,
    description: DEFAULT_SEO.metaDescription,
    images: [{ url: '/logo.png', width: 800, height: 600, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_SEO.metaTitle,
    description: DEFAULT_SEO.metaDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: SITE_DOMAIN,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={inter.variable}>
      <head>
        <JsonLd />
      </head>
      <body className="bg-white text-gray-900 antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
