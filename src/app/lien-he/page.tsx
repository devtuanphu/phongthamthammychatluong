import type { Metadata } from 'next';
import LeadForm from '@/components/LeadForm';
import { SITE_DOMAIN, DEFAULT_ADDRESS, DEFAULT_PHONE, DEFAULT_EMAIL, SITE_NAME } from '@/lib/constants';
import { getContactPage } from '@/lib/strapi';

export async function generateMetadata(): Promise<Metadata> {
  const res = await getContactPage();
  const seo = res?.data?.seo;

  const defaultTitle = 'Liên Hệ Tư Vấn Thẩm Mỹ Tại Số 10 Trần Điền – Hà Nội';
  const defaultDesc = 'Liên hệ đặt lịch tư vấn thẩm mỹ miễn phí tại Số 10 Trần Điền, Thanh Xuân, Hà Nội. Đội ngũ bác sĩ tận tâm, trang thiết bị hiện đại.';

  return {
    title: seo?.metaTitle || defaultTitle,
    description: seo?.metaDescription || defaultDesc,
    keywords: seo?.keywords || undefined,
    openGraph: {
      title: seo?.ogTitle || seo?.metaTitle || defaultTitle,
      description: seo?.ogDescription || seo?.metaDescription || defaultDesc,
      url: seo?.canonicalURL || `${SITE_DOMAIN}/lien-he`,
      siteName: SITE_NAME,
    },
    twitter: {
      card: 'summary_large_image',
      title: seo?.twitterTitle || seo?.metaTitle || defaultTitle,
      description: seo?.twitterDescription || seo?.metaDescription || defaultDesc,
    },
    alternates: {
      canonical: seo?.canonicalURL || `${SITE_DOMAIN}/contact`,
    },
  };
}

const contactInfo = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: 'Địa chỉ',
    value: DEFAULT_ADDRESS,
    highlight: true,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: 'Hotline',
    value: DEFAULT_PHONE,
    href: `tel:${DEFAULT_PHONE.replace(/\s/g, '')}`,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: 'Email',
    value: DEFAULT_EMAIL,
    href: `mailto:${DEFAULT_EMAIL}`,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: 'Giờ làm việc',
    value: 'T2 - T7: 08:00 - 20:00 | CN: 08:00 - 17:00',
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Banner */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#D4A843] rounded-full blur-[128px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Liên Hệ Với Chúng Tôi</h1>
          <p className="text-xl text-gray-300">Đặt lịch tư vấn miễn phí tại <span className="text-[#D4A843]">{DEFAULT_ADDRESS}</span></p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Thông Tin Liên Hệ</h2>
              <div className="space-y-6">
                {contactInfo.map((info, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-4 p-6 rounded-2xl transition-all ${
                      info.highlight
                        ? 'bg-gradient-to-r from-amber-50 to-amber-100/50 border-2 border-[#D4A843]/30'
                        : 'bg-gray-50 border border-gray-100'
                    }`}
                  >
                    <div className={`p-3 rounded-xl ${info.highlight ? 'bg-[#D4A843] text-white' : 'bg-white text-[#D4A843]'} shadow-sm`}>
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">{info.label}</p>
                      {info.href ? (
                        <a href={info.href} className="text-lg font-semibold text-gray-900 hover:text-[#D4A843] transition-colors">
                          {info.value}
                        </a>
                      ) : (
                        <p className={`text-lg font-semibold ${info.highlight ? 'text-[#D4A843]' : 'text-gray-900'}`}>
                          {info.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick CTA */}
              <div className="mt-8 bg-gradient-to-br from-[#D4A843] to-[#C09538] rounded-2xl p-8 text-white">
                <h3 className="text-xl font-bold mb-2">Gọi Ngay Để Được Tư Vấn</h3>
                <p className="text-white/80 mb-4">Đội ngũ tư vấn viên luôn sẵn sàng hỗ trợ bạn</p>
                <a
                  href={`tel:${DEFAULT_PHONE.replace(/\s/g, '')}`}
                  className="inline-flex items-center gap-2 bg-white text-[#D4A843] px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
                >
                  📞 {DEFAULT_PHONE}
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Gửi Yêu Cầu Tư Vấn</h2>
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <LeadForm sourcePage="contact" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Bản Đồ Đến {DEFAULT_ADDRESS}</h2>
            <p className="text-gray-600">Dễ dàng tìm đường đến cơ sở của chúng tôi</p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200 h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3725.0!2d105.8377!3d20.9907!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCoFRy4bqnbiDEkGnhu4Vu!5e0!3m2!1svi!2svn!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Bản đồ Số 10 Trần Điền, Hà Nội"
            />
          </div>
        </div>
      </section>
    </>
  );
}
