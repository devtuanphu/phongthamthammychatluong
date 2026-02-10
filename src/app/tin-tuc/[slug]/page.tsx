import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import LeadForm from '@/components/LeadForm';
import { FALLBACK_ARTICLES, SITE_DOMAIN, DEFAULT_ADDRESS, SITE_NAME } from '@/lib/constants';
import { getArticleBySlug, getArticles } from '@/lib/strapi';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const res = await getArticleBySlug(slug);
  const article = res?.data?.[0] || FALLBACK_ARTICLES.find((a) => a.slug === slug);
  if (!article) return {};

  const seo = article.seo;
  const defaultTitle = `${article.title} – Số 10 Trần Điền`;
  const defaultDesc = article.excerpt;

  return {
    title: seo?.metaTitle || defaultTitle,
    description: seo?.metaDescription || defaultDesc,
    keywords: seo?.keywords || undefined,
    openGraph: {
      title: seo?.ogTitle || seo?.metaTitle || defaultTitle,
      description: seo?.ogDescription || seo?.metaDescription || defaultDesc,
      url: seo?.canonicalURL || `${SITE_DOMAIN}/tin-tuc/${slug}`,
      siteName: SITE_NAME,
      type: 'article',
      publishedTime: article.publishedAt,
    },
    twitter: {
      card: 'summary_large_image',
      title: seo?.twitterTitle || seo?.metaTitle || defaultTitle,
      description: seo?.twitterDescription || seo?.metaDescription || defaultDesc,
    },
    alternates: {
      canonical: seo?.canonicalURL || `${SITE_DOMAIN}/news/${slug}`,
    },
  };
}

export async function generateStaticParams() {
  const res = await getArticles();
  if (res?.data) {
    return res.data.map((a: Record<string, unknown>) => ({ slug: a.slug as string }));
  }
  return FALLBACK_ARTICLES.map((a) => ({ slug: a.slug }));
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const [articleRes, allArticlesRes] = await Promise.all([getArticleBySlug(slug), getArticles()]);
  const strapiArticle = articleRes?.data?.[0];

  const article = strapiArticle
    ? {
        title: strapiArticle.title as string,
        slug: strapiArticle.slug as string,
        excerpt: (strapiArticle.excerpt as string) || '',
        content: (strapiArticle.content as string) || '',
        publishedAt: (strapiArticle.publishedAt as string) || new Date().toISOString(),
      }
    : FALLBACK_ARTICLES.find((a) => a.slug === slug);

  if (!article) notFound();

  // Get other articles for sidebar
  const allArticles = allArticlesRes?.data
    ? allArticlesRes.data.map((a: Record<string, unknown>) => ({
        title: a.title as string,
        slug: a.slug as string,
        publishedAt: (a.publishedAt as string) || new Date().toISOString(),
      }))
    : FALLBACK_ARTICLES;

  const otherArticles = allArticles.filter((a: { slug: string }) => a.slug !== slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-amber-200 text-sm mb-4">
            <Link href="/tin-tuc" className="hover:text-white transition-colors">Tin tức</Link>
            <span>/</span>
            <span className="line-clamp-1">{article.title}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{article.title}</h1>
          <time className="text-gray-400">
            {new Date(article.publishedAt).toLocaleDateString('vi-VN', { day: 'numeric', month: 'long', year: 'numeric' })}
          </time>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Content */}
          <article className="lg:col-span-2">
            <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-[#D4A843]">
              <p className="text-xl text-gray-600 leading-relaxed mb-8">{article.excerpt}</p>
              <div className="text-gray-700 leading-relaxed space-y-4">
                <p>{article.content}</p>
                <p>
                  Tại cơ sở <strong>Số 10 Trần Điền, Hà Nội</strong>, chúng tôi luôn cập nhật các phương pháp
                  và công nghệ mới nhất để mang đến cho khách hàng trải nghiệm tốt nhất.
                </p>
                <p>
                  Nếu bạn có thắc mắc hoặc cần tư vấn thêm, đừng ngần ngại liên hệ với chúng tôi
                  tại <strong>10 Trần Điền</strong>. Đội ngũ chuyên gia luôn sẵn sàng hỗ trợ bạn.
                </p>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t border-gray-200">
              <span className="px-3 py-1 bg-amber-50 text-[#D4A843] rounded-full text-sm font-medium">Thẩm mỹ</span>
              <span className="px-3 py-1 bg-amber-50 text-[#D4A843] rounded-full text-sm font-medium">10 Trần Điền</span>
              <span className="px-3 py-1 bg-amber-50 text-[#D4A843] rounded-full text-sm font-medium">Hà Nội</span>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-28 space-y-8">
              {/* Lead Form */}
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Tư Vấn Miễn Phí</h3>
                <p className="text-gray-500 text-sm mb-6">Tại {DEFAULT_ADDRESS}</p>
                <LeadForm sourcePage={`news-${article.slug}`} compact />
              </div>

              {/* Related Articles */}
              <div className="bg-gray-50 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Bài Viết Liên Quan</h3>
                <div className="space-y-4">
                  {otherArticles.map((a: { slug: string; title: string; publishedAt: string }) => (
                    <Link key={a.slug} href={`/tin-tuc/${a.slug}`} className="block group">
                      <h4 className="text-sm font-semibold text-gray-900 group-hover:text-[#D4A843] transition-colors line-clamp-2">
                        {a.title}
                      </h4>
                      <time className="text-xs text-gray-400 mt-1 block">
                        {new Date(a.publishedAt).toLocaleDateString('vi-VN')}
                      </time>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
