import type { Metadata } from 'next';
import Link from 'next/link';
import { FALLBACK_ARTICLES, SITE_DOMAIN } from '@/lib/constants';
import { getArticles } from '@/lib/strapi';

export const metadata: Metadata = {
  title: 'Tin Tức Thẩm Mỹ Tại 10 Trần Điền – Hà Nội',
  description: 'Cập nhật tin tức, chia sẻ kiến thức thẩm mỹ từ đội ngũ chuyên gia tại Số 10 Trần Điền, Hà Nội.',
  alternates: { canonical: `${SITE_DOMAIN}/news` },
  openGraph: {
    title: 'Tin Tức – Phòng Khám Thẩm Mỹ Chất Lượng',
    description: 'Tin tức thẩm mỹ tại 10 Trần Điền',
    url: `${SITE_DOMAIN}/news`,
  },
};

export default async function NewsPage() {
  const res = await getArticles();
  const strapiArticles = res?.data;

  const articles = strapiArticles
    ? strapiArticles.map((a: Record<string, unknown>) => ({
        id: a.id,
        title: a.title as string,
        slug: a.slug as string,
        excerpt: (a.excerpt as string) || '',
        publishedAt: (a.publishedAt as string) || new Date().toISOString(),
      }))
    : FALLBACK_ARTICLES;

  return (
    <>
      {/* Banner */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-1/3 w-96 h-96 bg-[#D4A843] rounded-full blur-[128px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Tin Tức Thẩm Mỹ</h1>
          <p className="text-xl text-gray-300">Kiến thức và chia sẻ từ đội ngũ chuyên gia tại <span className="text-[#D4A843]">10 Trần Điền</span></p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article: { slug: string; title: string; excerpt: string; publishedAt: string }) => (
              <Link
                key={article.slug}
                href={`/tin-tuc/${article.slug}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1"
              >
                <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 p-8 flex items-center justify-center h-48">
                  <span className="text-5xl">📰</span>
                </div>
                <div className="p-6">
                  <time className="text-sm text-gray-400 mb-2 block">
                    {new Date(article.publishedAt).toLocaleDateString('vi-VN', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </time>
                  <h2 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-[#D4A843] transition-colors line-clamp-2">
                    {article.title}
                  </h2>
                  <p className="text-gray-600 text-sm line-clamp-3">{article.excerpt}</p>
                  <span className="inline-block mt-4 text-[#D4A843] font-medium text-sm group-hover:translate-x-1 transition-transform">
                    Đọc tiếp →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
