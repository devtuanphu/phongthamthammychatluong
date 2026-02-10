import type { Metadata } from 'next';
import Link from 'next/link';
import { FALLBACK_SERVICES, SITE_DOMAIN } from '@/lib/constants';
import { getServices } from '@/lib/strapi';

export const metadata: Metadata = {
  title: 'Dịch Vụ Thẩm Mỹ Tại Số 10 Trần Điền – Hà Nội',
  description: 'Khám phá các dịch vụ thẩm mỹ chất lượng cao tại Số 10 Trần Điền, Hà Nội. Nâng mũi, cắt mí, filler, căng da, trị nám.',
  alternates: { canonical: `${SITE_DOMAIN}/services` },
  openGraph: {
    title: 'Dịch Vụ Thẩm Mỹ – Phòng Khám Thẩm Mỹ Chất Lượng',
    description: 'Dịch vụ thẩm mỹ tại Số 10 Trần Điền, Hà Nội',
    url: `${SITE_DOMAIN}/services`,
  },
};

export default async function ServicesPage() {
  const res = await getServices();
  const strapiServices = res?.data;

  const services = strapiServices
    ? strapiServices.map((s: Record<string, unknown>) => ({
        id: s.id,
        title: s.title as string,
        slug: s.slug as string,
        description: s.description as string,
        icon: (s.icon as string) || '💄',
        priceFrom: (s.priceFrom as string) || '',
      }))
    : FALLBACK_SERVICES;

  return (
    <>
      {/* Banner */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#D4A843] rounded-full blur-[128px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Dịch Vụ Thẩm Mỹ</h1>
          <p className="text-xl text-gray-300">Dịch vụ thẩm mỹ chất lượng cao tại <span className="text-[#D4A843]">Số 10 Trần Điền, Hà Nội</span></p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((svc: { slug: string; icon: string; title: string; description: string; priceFrom: string }) => (
              <Link
                key={svc.slug}
                href={`/dich-vu/${svc.slug}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#D4A843]/30 hover:-translate-y-1"
              >
                <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 p-8 flex items-center justify-center">
                  <span className="text-6xl">{svc.icon}</span>
                </div>
                <div className="p-8">
                  <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#D4A843] transition-colors">
                    {svc.title}
                  </h2>
                  <p className="text-gray-600 mb-4 line-clamp-2">{svc.description}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-[#D4A843] font-bold">{svc.priceFrom}</span>
                    <span className="text-sm text-[#D4A843] font-medium group-hover:translate-x-1 transition-transform">
                      Xem chi tiết →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-[#D4A843] via-[#E8C876] to-[#D4A843]">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Bạn Cần Tư Vấn Dịch Vụ?</h2>
          <p className="text-xl text-white/90 mb-8">Liên hệ ngay để được tư vấn miễn phí tại Số 10 Trần Điền</p>
          <Link href="/lien-he" className="bg-white text-[#D4A843] px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors shadow-xl inline-block">
            Đặt lịch tư vấn miễn phí
          </Link>
        </div>
      </section>
    </>
  );
}
