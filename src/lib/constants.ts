export const SITE_NAME = 'Phòng Khám Thẩm Mỹ Chất Lượng';
export const SITE_DOMAIN = 'https://phongkhamthammychatluong.com';
export const DEFAULT_ADDRESS = 'Số 10 Trần Điền, Thanh Xuân, Hà Nội';
export const DEFAULT_PHONE = '0123 456 789';
export const DEFAULT_EMAIL = 'info@phongkhamthammychatluong.com';

// Fallback SEO
export const DEFAULT_SEO = {
  metaTitle: 'Phòng Khám Thẩm Mỹ Chất Lượng | Số 10 Trần Điền, Hà Nội',
  metaDescription:
    'Tư vấn dịch vụ thẩm mỹ uy tín tại Số 10 Trần Điền, Hà Nội. Đội ngũ chuyên gia giàu kinh nghiệm, trang thiết bị hiện đại.',
};

// Fallback data for when Strapi is unavailable
export const FALLBACK_HOME = {
  heroSection: {
    title: 'Phòng Khám Thẩm Mỹ Chất Lượng',
    subtitle: 'Tư vấn dịch vụ thẩm mỹ uy tín tại Số 10 Trần Điền, Hà Nội. Đội ngũ bác sĩ giàu kinh nghiệm, trang thiết bị hiện đại.',
    ctaText: 'Đặt lịch tư vấn',
    ctaLink: '/contact',
  },
  introSection: {
    title: 'Về Cơ Sở Số 10 Trần Điền',
    description: 'Cơ sở tư vấn thẩm mỹ tại **Số 10 Trần Điền** là địa chỉ uy tín hàng đầu Hà Nội với hơn 10 năm kinh nghiệm trong lĩnh vực thẩm mỹ. Chúng tôi tự hào mang đến dịch vụ chất lượng cao với mức giá hợp lý.',
  },
  featuredServices: {
    title: 'Dịch Vụ Nổi Bật',
    subtitle: 'Khám phá các dịch vụ thẩm mỹ hàng đầu tại 10 Trần Điền',
  },
  whyChooseUs: {
    title: 'Tại Sao Chọn Chúng Tôi?',
    reasons: [
      { icon: '👨‍⚕️', title: 'Đội Ngũ Chuyên Gia', desc: 'Bác sĩ giàu kinh nghiệm, được đào tạo bài bản trong và ngoài nước' },
      { icon: '🏥', title: 'Cơ Sở Vật Chất Hiện Đại', desc: 'Trang thiết bị tiên tiến nhất tại Số 10 Trần Điền, Hà Nội' },
      { icon: '✅', title: 'Cam Kết Chất Lượng', desc: 'Quy trình chuẩn y tế, đảm bảo an toàn tuyệt đối cho khách hàng' },
      { icon: '💰', title: 'Giá Cả Hợp Lý', desc: 'Bảng giá minh bạch, nhiều ưu đãi hấp dẫn cho khách hàng' },
    ],
  },
  processSection: {
    title: 'Quy Trình Tư Vấn',
    steps: [
      { step: 1, title: 'Đặt Lịch Hẹn', desc: 'Liên hệ qua hotline hoặc đặt lịch trực tuyến' },
      { step: 2, title: 'Tư Vấn Trực Tiếp', desc: 'Gặp bác sĩ tại Số 10 Trần Điền để được tư vấn chi tiết' },
      { step: 3, title: 'Lập Phác Đồ', desc: 'Xây dựng phác đồ điều trị phù hợp với nhu cầu' },
      { step: 4, title: 'Thực Hiện Dịch Vụ', desc: 'Tiến hành với trang thiết bị hiện đại' },
      { step: 5, title: 'Chăm Sóc Sau', desc: 'Theo dõi và hỗ trợ sau điều trị' },
    ],
  },
  testimonials: {
    title: 'Khách Hàng Nói Gì Về Chúng Tôi',
    items: [
      { name: 'Chị Minh Anh', content: 'Dịch vụ tại Số 10 Trần Điền rất chuyên nghiệp. Tôi rất hài lòng với kết quả.', rating: 5 },
      { name: 'Anh Đức Huy', content: 'Đội ngũ bác sĩ tận tâm, cơ sở vật chất hiện đại. Giá cả hợp lý.', rating: 5 },
      { name: 'Chị Thu Hà', content: 'Đã giới thiệu cho nhiều bạn bè đến 10 Trần Điền. Ai cũng hài lòng!', rating: 5 },
    ],
  },
  ctaSection: {
    title: 'Đặt Lịch Tư Vấn Ngay',
    subtitle: 'Liên hệ ngay để được tư vấn miễn phí tại Số 10 Trần Điền, Hà Nội',
    buttonText: 'Liên hệ ngay',
    buttonLink: '/contact',
  },
};

export const FALLBACK_SERVICES = [
  {
    id: 1,
    title: 'Nâng Mũi Cấu Trúc',
    slug: 'nang-mui-cau-truc',
    description: 'Nâng mũi cấu trúc tại Số 10 Trần Điền với công nghệ hiện đại, dáng mũi tự nhiên, hài hòa khuôn mặt.',
    icon: '👃',
    priceFrom: 'Từ 15.000.000đ',
    content: 'Dịch vụ nâng mũi cấu trúc tại **Số 10 Trần Điền** sử dụng công nghệ tiên tiến nhất hiện nay...',
    benefits: ['Dáng mũi cao tự nhiên', 'An toàn tuyệt đối', 'Thời gian hồi phục ngắn', 'Kết quả bền vững'],
    process: ['Tư vấn & thiết kế dáng mũi', 'Gây tê cục bộ', 'Phẫu thuật tạo hình', 'Chăm sóc hậu phẫu'],
  },
  {
    id: 2,
    title: 'Cắt Mí Mắt',
    slug: 'cat-mi-mat',
    description: 'Cắt mí mắt đẹp tự nhiên tại 10 Trần Điền, Hà Nội. Đôi mắt to tròn, long lanh.',
    icon: '👁️',
    priceFrom: 'Từ 8.000.000đ',
    content: 'Cắt mí mắt tại cơ sở **10 Trần Điền** giúp bạn sở hữu đôi mắt đẹp tự nhiên...',
    benefits: ['Mắt to tròn tự nhiên', 'Không để lại sẹo', 'Hồi phục nhanh', 'Bác sĩ giàu kinh nghiệm'],
    process: ['Khám & tư vấn', 'Thiết kế nếp mí phù hợp', 'Tiểu phẫu', 'Tái khám'],
  },
  {
    id: 3,
    title: 'Tiêm Filler',
    slug: 'tiem-filler',
    description: 'Tiêm filler làm đầy, trẻ hóa làn da tại Số 10 Trần Điền. An toàn, hiệu quả tức thì.',
    icon: '💉',
    priceFrom: 'Từ 3.000.000đ',
    content: 'Tiêm filler tại **Số 10 Trần Điền** sử dụng sản phẩm chính hãng...',
    benefits: ['Hiệu quả tức thì', 'Không cần phẫu thuật', 'An toàn cao', 'Kết quả tự nhiên'],
    process: ['Tư vấn khu vực tiêm', 'Vệ sinh & gây tê', 'Tiêm filler', 'Kiểm tra kết quả'],
  },
  {
    id: 4,
    title: 'Căng Da Mặt',
    slug: 'cang-da-mat',
    description: 'Căng da mặt bằng chỉ collagen tại 10 Trần Điền. Trẻ hóa làn da không cần phẫu thuật.',
    icon: '✨',
    priceFrom: 'Từ 10.000.000đ',
    content: 'Dịch vụ căng da mặt tại **10 Trần Điền** áp dụng công nghệ chỉ collagen tiên tiến...',
    benefits: ['Trẻ hóa 5-10 tuổi', 'Không phẫu thuật', 'Thời gian ngắn', 'Kết quả duy trì lâu dài'],
    process: ['Thăm khám da', 'Lên phác đồ', 'Thực hiện căng chỉ', 'Chăm sóc sau'],
  },
  {
    id: 5,
    title: 'Trị Nám – Tàn Nhang',
    slug: 'tri-nam-tan-nhang',
    description: 'Trị nám, tàn nhang hiệu quả tại Số 10 Trần Điền với công nghệ laser tiên tiến.',
    icon: '🌟',
    priceFrom: 'Từ 2.000.000đ/lần',
    content: 'Điều trị nám và tàn nhang tại **Số 10 Trần Điền** bằng công nghệ laser thế hệ mới...',
    benefits: ['Giảm nám rõ rệt', 'Công nghệ laser mới nhất', 'Không xâm lấn', 'Phù hợp mọi loại da'],
    process: ['Phân tích tình trạng da', 'Lập liệu trình', 'Chiếu laser', 'Chăm sóc & tái khám'],
  },
  {
    id: 6,
    title: 'Hút Mỡ Bụng',
    slug: 'hut-mo-bung',
    description: 'Hút mỡ bụng an toàn tại 10 Trần Điền, Hà Nội. Vóc dáng thon gọn sau 1 lần thực hiện.',
    icon: '💪',
    priceFrom: 'Từ 20.000.000đ',
    content: 'Hút mỡ bụng tại cơ sở **10 Trần Điền** sử dụng công nghệ Vaser Lipo tiên tiến...',
    benefits: ['Giảm mỡ tức thì', 'Vóc dáng thon gọn', 'An toàn tuyệt đối', 'Không tái phát'],
    process: ['Khám & đánh giá', 'Gây tê', 'Hút mỡ bằng Vaser', 'Chăm sóc hậu phẫu'],
  },
];

export const FALLBACK_ARTICLES = [
  {
    id: 1, title: '5 Điều Cần Biết Trước Khi Nâng Mũi Tại 10 Trần Điền', slug: '5-dieu-can-biet-truoc-khi-nang-mui',
    excerpt: 'Tìm hiểu những điều quan trọng trước khi quyết định nâng mũi cấu trúc tại Số 10 Trần Điền, Hà Nội.',
    publishedAt: '2025-01-15',
    content: 'Nâng mũi cấu trúc tại **Số 10 Trần Điền** là dịch vụ được nhiều khách hàng lựa chọn...',
  },
  {
    id: 2, title: 'Xu Hướng Thẩm Mỹ 2025 – Cập Nhật Từ Số 10 Trần Điền', slug: 'xu-huong-tham-my-2025',
    excerpt: 'Cập nhật những xu hướng thẩm mỹ mới nhất năm 2025 từ đội ngũ chuyên gia tại 10 Trần Điền.',
    publishedAt: '2025-01-20',
    content: 'Năm 2025, xu hướng thẩm mỹ tại **10 Trần Điền** tập trung vào vẻ đẹp tự nhiên...',
  },
  {
    id: 3, title: 'Cắt Mí Mắt Có Đau Không? Chuyên Gia 10 Trần Điền Giải Đáp', slug: 'cat-mi-mat-co-dau-khong',
    excerpt: 'Giải đáp thắc mắc về quá trình cắt mí mắt từ đội ngũ bác sĩ tại Số 10 Trần Điền.',
    publishedAt: '2025-02-01',
    content: 'Tại cơ sở **Số 10 Trần Điền**, quy trình cắt mí mắt được thực hiện nhẹ nhàng...',
  },
  {
    id: 4, title: 'Tiêm Filler An Toàn Tại Số 10 Trần Điền – Những Điều Cần Lưu Ý', slug: 'tiem-filler-an-toan',
    excerpt: 'Hướng dẫn chi tiết về tiêm filler an toàn và hiệu quả tại cơ sở 10 Trần Điền.',
    publishedAt: '2025-02-10',
    content: 'Tiêm filler tại **Số 10 Trần Điền** luôn được thực hiện bởi bác sĩ chuyên khoa...',
  },
  {
    id: 5, title: 'Căng Da Mặt Bằng Chỉ – Giải Pháp Trẻ Hóa Tại 10 Trần Điền', slug: 'cang-da-mat-bang-chi',
    excerpt: 'Tìm hiểu về phương pháp căng da mặt bằng chỉ collagen tại Số 10 Trần Điền.',
    publishedAt: '2025-02-15',
    content: 'Căng da mặt bằng chỉ tại **10 Trần Điền** được nhiều chị em lựa chọn...',
  },
  {
    id: 6, title: 'Trị Nám Hiệu Quả – Chia Sẻ Từ Khách Hàng Tại 10 Trần Điền', slug: 'tri-nam-hieu-qua',
    excerpt: 'Câu chuyện thành công trong điều trị nám từ khách hàng tại Số 10 Trần Điền, Hà Nội.',
    publishedAt: '2025-02-20',
    content: 'Chị Hương, 35 tuổi, đã điều trị nám thành công tại **Số 10 Trần Điền**...',
  },
];
