import type { Metadata } from 'next';
import Link from 'next/link';
import LeadForm from '@/components/LeadForm';
import { FALLBACK_HOME, FALLBACK_SERVICES, DEFAULT_ADDRESS, DEFAULT_PHONE, DEFAULT_SEO, SITE_DOMAIN, SITE_NAME } from '@/lib/constants';
import { getHomePage, getServices } from '@/lib/strapi';

export async function generateMetadata(): Promise<Metadata> {
  const res = await getHomePage();
  const seo = res?.data?.seo;

  return {
    title: seo?.metaTitle || DEFAULT_SEO.metaTitle,
    description: seo?.metaDescription || DEFAULT_SEO.metaDescription,
    keywords: seo?.keywords || undefined,
    openGraph: {
      title: seo?.ogTitle || seo?.metaTitle || DEFAULT_SEO.metaTitle,
      description: seo?.ogDescription || seo?.metaDescription || DEFAULT_SEO.metaDescription,
      url: seo?.canonicalURL || SITE_DOMAIN,
      siteName: SITE_NAME,
    },
    twitter: {
      card: 'summary_large_image',
      title: seo?.twitterTitle || seo?.metaTitle || DEFAULT_SEO.metaTitle,
      description: seo?.twitterDescription || seo?.metaDescription || DEFAULT_SEO.metaDescription,
    },
    alternates: {
      canonical: seo?.canonicalURL || SITE_DOMAIN,
    },
  };
}

export default async function HomePage() {
  const [homeRes, servicesRes] = await Promise.all([getHomePage(), getServices()]);
  const strapiHome = homeRes?.data;
  const strapiServices = servicesRes?.data;

  // Use Strapi data with fallback
  const home = strapiHome
    ? {
        heroSection: strapiHome.heroSection || FALLBACK_HOME.heroSection,
        introSection: strapiHome.introSection || FALLBACK_HOME.introSection,
        featuredServices: strapiHome.featuredServices || FALLBACK_HOME.featuredServices,
        whyChooseUs: strapiHome.whyChooseUs
          ? {
              ...strapiHome.whyChooseUs,
              reasons: (strapiHome.whyChooseUs.reasons || []).map((r: { icon: string; title: string; description?: string; desc?: string }) => ({
                ...r,
                desc: r.description || r.desc || '',
              })),
            }
          : FALLBACK_HOME.whyChooseUs,
        processSection: strapiHome.processSection
          ? {
              ...strapiHome.processSection,
              steps: (strapiHome.processSection.steps || []).map((s: { step: number; title: string; description?: string; desc?: string }) => ({
                ...s,
                desc: s.description || s.desc || '',
              })),
            }
          : FALLBACK_HOME.processSection,
        testimonials: strapiHome.testimonials || FALLBACK_HOME.testimonials,
        ctaSection: strapiHome.ctaSection || FALLBACK_HOME.ctaSection,
      }
    : FALLBACK_HOME;

  const services = strapiServices
    ? strapiServices.map((s: Record<string, unknown>) => ({
        id: s.id,
        title: s.title,
        slug: s.slug,
        description: s.description,
        icon: s.icon || '💄',
        priceFrom: s.priceFrom || '',
      }))
    : FALLBACK_SERVICES;

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#D4A843] rounded-full blur-[128px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#E8C876] rounded-full blur-[128px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-amber-200 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#D4A843] animate-pulse" />
              📍 {DEFAULT_ADDRESS}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 animate-fade-in-up">
              {home.heroSection.title}
              <span className="block text-gradient-gold mt-2">Chất Lượng</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
              {home.heroSection.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/lien-he"
                className="inline-flex items-center justify-center gap-2 bg-[#D4A843] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#C09538] transition-all duration-300 shadow-2xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-0.5"
              >
                {home.heroSection.ctaText}
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <a
                href={`tel:${DEFAULT_PHONE.replace(/\s/g, '')}`}
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/20 transition-all duration-300 border border-white/20"
              >
                📞 Gọi ngay
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Intro Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">{home.introSection.title}</h2>
            <div className="w-20 h-1 bg-[#D4A843] mx-auto mb-6 rounded-full" />
            <p className="text-lg text-gray-600 leading-relaxed">{home.introSection.description}</p>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{home.featuredServices.title}</h2>
            <div className="w-20 h-1 bg-[#D4A843] mx-auto mb-4 rounded-full" />
            <p className="text-lg text-gray-600">{home.featuredServices.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.slice(0, 6).map((svc: { slug: string; icon: string; title: string; description: string; priceFrom: string }, i: number) => (
              <Link
                key={svc.slug}
                href={`/dich-vu/${svc.slug}`}
                className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#D4A843]/30 hover:-translate-y-1"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="text-4xl mb-4">{svc.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#D4A843] transition-colors">
                  {svc.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">{svc.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[#D4A843] font-semibold">{svc.priceFrom}</span>
                  <span className="text-[#D4A843] group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/dich-vu"
              className="inline-flex items-center gap-2 bg-white text-[#D4A843] border-2 border-[#D4A843] px-8 py-3 rounded-full font-semibold hover:bg-[#D4A843] hover:text-white transition-all duration-300"
            >
              Xem tất cả dịch vụ →
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{home.whyChooseUs.title}</h2>
            <div className="w-20 h-1 bg-[#D4A843] mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {home.whyChooseUs.reasons.map((reason: { icon: string; title: string; desc: string }, i: number) => (
              <div
                key={i}
                className="text-center p-8 rounded-2xl bg-gradient-to-b from-amber-50/50 to-white border border-amber-100/50 hover:shadow-lg transition-all duration-300"
              >
                <div className="text-5xl mb-4">{reason.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{reason.title}</h3>
                <p className="text-gray-600 text-sm">{reason.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{home.processSection.title}</h2>
            <div className="w-20 h-1 bg-[#D4A843] mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {home.processSection.steps.map((step: { step: number; title: string; desc: string }, i: number) => (
              <div key={i} className="relative text-center">
                <div className="w-16 h-16 bg-[#D4A843] rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg shadow-amber-500/20">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm">{step.desc}</p>
                {i < home.processSection.steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-[2px] bg-gradient-to-r from-[#D4A843] to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{home.testimonials.title}</h2>
            <div className="w-20 h-1 bg-[#D4A843] mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {home.testimonials.items.map((item: { name: string; content: string; rating: number }, i: number) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                <div className="flex gap-1 text-[#D4A843] mb-4">
                  {[...Array(item.rating)].map((_, j) => (
                    <svg key={j} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">&ldquo;{item.content}&rdquo;</p>
                <p className="font-semibold text-gray-900">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#D4A843] via-[#E8C876] to-[#D4A843]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{home.ctaSection.title}</h2>
          <p className="text-xl text-white/90 mb-8">{home.ctaSection.subtitle}</p>
          <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-lg mx-auto">
            <LeadForm sourcePage="homepage" />
          </div>
        </div>
      </section>
    </>
  );
}
