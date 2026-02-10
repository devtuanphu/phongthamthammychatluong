import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import LeadForm from '@/components/LeadForm';
import { FALLBACK_SERVICES, SITE_DOMAIN, DEFAULT_ADDRESS, SITE_NAME } from '@/lib/constants';
import { getServiceBySlug, getServices } from '@/lib/strapi';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const res = await getServiceBySlug(slug);
  const service = res?.data?.[0] || FALLBACK_SERVICES.find((s) => s.slug === slug);
  if (!service) return {};

  const seo = service.seo;
  const defaultTitle = `${service.title} Tại 10 Trần Điền – Hà Nội`;
  const defaultDesc = service.description;

  return {
    title: seo?.metaTitle || defaultTitle,
    description: seo?.metaDescription || defaultDesc,
    keywords: seo?.keywords || undefined,
    openGraph: {
      title: seo?.ogTitle || seo?.metaTitle || defaultTitle,
      description: seo?.ogDescription || seo?.metaDescription || defaultDesc,
      url: seo?.canonicalURL || `${SITE_DOMAIN}/dich-vu/${slug}`,
      siteName: SITE_NAME,
    },
    twitter: {
      card: 'summary_large_image',
      title: seo?.twitterTitle || seo?.metaTitle || defaultTitle,
      description: seo?.twitterDescription || seo?.metaDescription || defaultDesc,
    },
    alternates: {
      canonical: seo?.canonicalURL || `${SITE_DOMAIN}/services/${slug}`,
    },
  };
}

export async function generateStaticParams() {
  const res = await getServices();
  if (res?.data) {
    return res.data.map((s: Record<string, unknown>) => ({ slug: s.slug as string }));
  }
  return FALLBACK_SERVICES.map((s) => ({ slug: s.slug }));
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const res = await getServiceBySlug(slug);
  const strapiService = res?.data?.[0];

  // Map Strapi data or use fallback
  const service = strapiService
    ? {
        title: strapiService.title as string,
        slug: strapiService.slug as string,
        description: strapiService.description as string,
        content: strapiService.content as string,
        icon: (strapiService.icon as string) || '💄',
        priceFrom: (strapiService.priceFrom as string) || '',
        benefits: Array.isArray(strapiService.benefits) ? strapiService.benefits as string[] : [],
        process: Array.isArray(strapiService.process) ? strapiService.process as string[] : [],
      }
    : FALLBACK_SERVICES.find((s) => s.slug === slug);

  if (!service) notFound();

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#D4A843] rounded-full blur-[128px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-amber-200 text-sm mb-4">
            <Link href="/dich-vu" className="hover:text-white transition-colors">Dịch vụ</Link>
            <span>/</span>
            <span>{service.title}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-6xl">{service.icon}</span>
            <div>
              <h1 className="text-3xl md:text-5xl font-bold">{service.title}</h1>
              <p className="text-xl text-gray-300 mt-2">{service.priceFrom}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-16">
            {/* Description */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Giới Thiệu Dịch Vụ</h2>
              <div className="w-16 h-1 bg-[#D4A843] mb-6 rounded-full" />
              <div className="text-gray-600 leading-relaxed text-lg space-y-4">
                <p>{service.content}</p>
                <p>Khách hàng đến tư vấn trực tiếp tại <strong>10 Trần Điền</strong> sẽ được bác sĩ chuyên khoa thăm khám và tư vấn phương pháp phù hợp nhất.</p>
              </div>
            </section>

            {/* Benefits */}
            {service.benefits && service.benefits.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Lợi Ích</h2>
                <div className="w-16 h-1 bg-[#D4A843] mb-6 rounded-full" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.benefits.map((benefit: string, i: number) => (
                    <div key={i} className="flex items-start gap-3 p-4 bg-amber-50/50 rounded-xl border border-amber-100/50">
                      <svg className="w-6 h-6 text-[#D4A843] mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700 font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Process */}
            {service.process && service.process.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Quy Trình</h2>
                <div className="w-16 h-1 bg-[#D4A843] mb-6 rounded-full" />
                <div className="space-y-4">
                  {service.process.map((step: string, i: number) => (
                    <div key={i} className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-100 shadow-sm">
                      <div className="w-10 h-10 bg-[#D4A843] text-white rounded-xl flex items-center justify-center font-bold shrink-0">
                        {i + 1}
                      </div>
                      <p className="text-gray-700 text-lg pt-1">{step}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* FAQ */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Câu Hỏi Thường Gặp</h2>
              <div className="w-16 h-1 bg-[#D4A843] mb-6 rounded-full" />
              <div className="space-y-4">
                {[
                  { q: `${service.title} có đau không?`, a: `Tại ${DEFAULT_ADDRESS}, chúng tôi sử dụng phương pháp gây tê hiện đại, hạn chế tối đa cảm giác đau cho khách hàng.` },
                  { q: 'Thời gian hồi phục bao lâu?', a: `Thời gian hồi phục trung bình từ 3-7 ngày tùy theo tình trạng cụ thể. Đội ngũ tại 10 Trần Điền sẽ hướng dẫn chăm sóc chi tiết.` },
                  { q: `Chi phí ${service.title} là bao nhiêu?`, a: `Giá dịch vụ ${service.title} tại 10 Trần Điền ${service.priceFrom}. Liên hệ để được tư vấn chi tiết.` },
                ].map((faq, i) => (
                  <details key={i} className="group bg-gray-50 rounded-xl border border-gray-100 overflow-hidden">
                    <summary className="flex items-center justify-between p-6 cursor-pointer font-semibold text-gray-900 hover:text-[#D4A843] transition-colors">
                      {faq.q}
                      <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </summary>
                    <div className="px-6 pb-6 text-gray-600">{faq.a}</div>
                  </details>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-8">
              {/* Lead Form */}
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Đặt Lịch Tư Vấn</h3>
                <p className="text-gray-500 text-sm mb-6">{service.title} tại {DEFAULT_ADDRESS}</p>
                <LeadForm sourcePage={`service-${service.slug}`} compact />
              </div>

              {/* Price Card */}
              <div className="bg-gradient-to-br from-[#D4A843] to-[#C09538] rounded-2xl p-8 text-white">
                <h3 className="text-lg font-semibold mb-2">Bảng Giá Tham Khảo</h3>
                <p className="text-3xl font-bold">{service.priceFrom}</p>
                <p className="text-white/80 text-sm mt-2">* Giá có thể thay đổi theo tình trạng thực tế</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
