import { SITE_NAME, DEFAULT_ADDRESS, DEFAULT_PHONE, DEFAULT_EMAIL, SITE_DOMAIN } from '@/lib/constants';

export default function JsonLd() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    name: SITE_NAME,
    url: SITE_DOMAIN,
    logo: `${SITE_DOMAIN}/logo.png`,
    image: `${SITE_DOMAIN}/logo.png`,
    description: 'Tư vấn dịch vụ thẩm mỹ uy tín tại Số 10 Trần Điền, Hà Nội. Đội ngũ bác sĩ chuyên gia giàu kinh nghiệm.',
    telephone: DEFAULT_PHONE,
    email: DEFAULT_EMAIL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Số 10 Trần Điền',
      addressLocality: 'Thanh Xuân',
      addressRegion: 'Hà Nội',
      addressCountry: 'VN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '20.9907',
      longitude: '105.8377',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:00',
        closes: '20:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Sunday'],
        opens: '08:00',
        closes: '17:00',
      },
    ],
    priceRange: '$$',
    sameAs: [],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
