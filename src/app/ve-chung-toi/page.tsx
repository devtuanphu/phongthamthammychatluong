import type { Metadata } from 'next';
import Link from 'next/link';
import LeadForm from '@/components/LeadForm';
import { SITE_DOMAIN, DEFAULT_ADDRESS, SITE_NAME } from '@/lib/constants';
import { getAboutPage } from '@/lib/strapi';

export async function generateMetadata(): Promise<Metadata> {
  const res = await getAboutPage();
  const seo = res?.data?.seo;

  const defaultTitle = 'Về Chúng Tôi – Cơ Sở Tư Vấn Thẩm Mỹ Tại 10 Trần Điền';
  const defaultDesc = 'Tìm hiểu về cơ sở tư vấn thẩm mỹ uy tín tại Số 10 Trần Điền, Hà Nội. Đội ngũ bác sĩ chuyên gia, trang thiết bị hiện đại.';

  return {
    title: seo?.metaTitle || defaultTitle,
    description: seo?.metaDescription || defaultDesc,
    keywords: seo?.keywords || undefined,
    openGraph: {
      title: seo?.ogTitle || seo?.metaTitle || defaultTitle,
      description: seo?.ogDescription || seo?.metaDescription || defaultDesc,
      url: seo?.canonicalURL || `${SITE_DOMAIN}/ve-chung-toi`,
      siteName: SITE_NAME,
    },
    twitter: {
      card: 'summary_large_image',
      title: seo?.twitterTitle || seo?.metaTitle || defaultTitle,
      description: seo?.twitterDescription || seo?.metaDescription || defaultDesc,
    },
    alternates: {
      canonical: seo?.canonicalURL || `${SITE_DOMAIN}/about`,
    },
  };
}

const teamMembers = [
  { name: 'BS. Nguyễn Văn An', role: 'Giám đốc chuyên môn', exp: '15+ năm kinh nghiệm' },
  { name: 'BS. Trần Thị Bình', role: 'Bác sĩ phẫu thuật thẩm mỹ', exp: '12+ năm kinh nghiệm' },
  { name: 'BS. Lê Hoàng Cường', role: 'Bác sĩ da liễu', exp: '10+ năm kinh nghiệm' },
  { name: 'ThS. Phạm Thị Dung', role: 'Chuyên gia chăm sóc da', exp: '8+ năm kinh nghiệm' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4A843] rounded-full blur-[128px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Về Chúng Tôi</h1>
          <p className="text-xl text-gray-300">Cơ sở tư vấn thẩm mỹ uy tín tại <span className="text-[#D4A843]">{DEFAULT_ADDRESS}</span></p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Giới Thiệu Tổng Quan</h2>
              <div className="w-20 h-1 bg-[#D4A843] mb-6 rounded-full" />
              <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
                <p>
                  Cơ sở tư vấn thẩm mỹ tại <strong className="text-gray-900">Số 10 Trần Điền</strong> là địa chỉ uy tín
                  hàng đầu Hà Nội với hơn 10 năm hoạt động trong lĩnh vực thẩm mỹ.
                </p>
                <p>
                  Chúng tôi tự hào mang đến dịch vụ tư vấn thẩm mỹ chất lượng cao với mức giá hợp lý,
                  giúp hàng nghìn khách hàng tự tin hơn với vẻ ngoài của mình.
                </p>
                <p>
                  Tọa lạc tại vị trí thuận tiện – <strong className="text-gray-900">10 Trần Điền, Thanh Xuân, Hà Nội</strong>,
                  phòng khám dễ dàng tiếp cận từ mọi phương tiện giao thông.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 rounded-3xl p-12 flex items-center justify-center min-h-[400px]">
              <div className="text-center">
                <div className="text-6xl mb-4">🏥</div>
                <p className="text-[#D4A843] font-semibold text-lg">Số 10 Trần Điền</p>
                <p className="text-gray-500">Thanh Xuân, Hà Nội</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white rounded-2xl p-10 shadow-sm border border-gray-100">
              <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center text-2xl mb-6">🎯</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Sứ Mệnh</h3>
              <p className="text-gray-600 leading-relaxed">
                Mang đến dịch vụ tư vấn thẩm mỹ chất lượng cao, an toàn và hiệu quả tại Số 10 Trần Điền.
                Chúng tôi cam kết đặt sức khỏe và sự hài lòng của khách hàng lên hàng đầu, xây dựng niềm tin
                thông qua chuyên môn và sự tận tâm.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-10 shadow-sm border border-gray-100">
              <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center text-2xl mb-6">🌟</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Tầm Nhìn</h3>
              <p className="text-gray-600 leading-relaxed">
                Trở thành cơ sở tư vấn thẩm mỹ hàng đầu khu vực Hà Nội, được biết đến với chất lượng dịch vụ
                vượt trội, đội ngũ chuyên gia giàu kinh nghiệm và sự hài lòng tuyệt đối từ khách hàng
                đến với 10 Trần Điền.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Đội Ngũ Chuyên Gia</h2>
            <div className="w-20 h-1 bg-[#D4A843] mx-auto mb-4 rounded-full" />
            <p className="text-lg text-gray-600">Đội ngũ bác sĩ giàu kinh nghiệm tại 10 Trần Điền</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, i) => (
              <div key={i} className="text-center group">
                <div className="w-32 h-32 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full mx-auto mb-6 flex items-center justify-center text-5xl group-hover:scale-105 transition-transform">
                  👨‍⚕️
                </div>
                <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                <p className="text-[#D4A843] font-medium text-sm">{member.role}</p>
                <p className="text-gray-500 text-sm mt-1">{member.exp}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Cơ Sở Vật Chất Tại 10 Trần Điền</h2>
            <div className="w-20 h-1 bg-[#D4A843] mx-auto mb-4 rounded-full" />
            <p className="text-lg text-gray-600">Trang thiết bị hiện đại, không gian sang trọng</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '🏗️', title: 'Không Gian Hiện Đại', desc: 'Phòng khám được thiết kế theo tiêu chuẩn quốc tế, không gian thoáng đãng và sang trọng' },
              { icon: '🔬', title: 'Trang Thiết Bị Tiên Tiến', desc: 'Hệ thống máy móc nhập khẩu từ Hàn Quốc, Đức, đảm bảo kết quả chính xác' },
              { icon: '🛡️', title: 'An Toàn Tuyệt Đối', desc: 'Phòng phẫu thuật vô trùng, hệ thống lọc không khí, đạt chuẩn Bộ Y tế' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-[#D4A843] via-[#E8C876] to-[#D4A843]">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Đến Thăm Cơ Sở 10 Trần Điền</h2>
          <p className="text-xl text-white/90 mb-8">Đặt lịch tư vấn miễn phí ngay hôm nay</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/lien-he" className="bg-white text-[#D4A843] px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors shadow-xl">
              Đặt lịch tư vấn
            </Link>
            <a href={`tel:${DEFAULT_ADDRESS}`} className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-colors">
              📞 Gọi ngay
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
