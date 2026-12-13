export interface LocalAreaContent {
  slug: 'bien-hoa' | 'long-thanh' | 'nhon-trach' | 'dong-nai';
  name: string;
  shortTitle: string;
  heroHeading: string;
  heroSummary: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  audienceFocus: string;
  courseAdvice: {
    title: string;
    description: string;
    recommendedClasses: ('B' | 'C1' | 'C')[];
  };
  localHighlights: { title: string; detail: string }[];
  registrationSteps: string[];
  faqs: { question: string; answer: string }[];
}

export const LOCAL_AREAS: LocalAreaContent[] = [
  {
    slug: 'bien-hoa',
    name: 'Biên Hòa',
    shortTitle: 'Học & dạy lái xe Biên Hòa',
    heroHeading: 'Học Lái Xe & Dạy Lái Xe Tại Biên Hòa – Tư Vấn Trân Đặng',
    heroSummary:
      'Hỗ trợ người đi làm, chủ xe gia đình và tài xế khu công nghiệp tại TP. Biên Hòa đăng ký học bằng B, C1, C minh bạch. Trân Đặng trực tiếp tư vấn hồ sơ và kết nối đào tạo cùng đơn vị liên kết Hải Vân.',
    seoTitle: 'Học Lái Xe Biên Hòa – Dạy Lái Xe Ô Tô B, C1, C | Trân Đặng',
    seoDescription:
      'Tư vấn học lái xe Biên Hòa, dạy lái xe Biên Hòa các hạng B, C1, C. Trân Đặng tiếp nhận hồ sơ rõ ràng, liên kết đào tạo Hải Vân, gọi ngay 0908 818 330.',
    keywords: ['học lái xe Biên Hòa', 'dạy lái xe Biên Hòa', 'học bằng B Biên Hòa'],
    audienceFocus:
      'Cư dân các phường trung tâm Biên Hòa, khu vực Amata, Biên Hòa 2, Hố Nai, Tam Phước có nhu cầu lái xe đi làm hằng ngày hoặc chạy xe giao nhận hàng.',
    courseAdvice: {
      title: 'Học viên tại Biên Hòa thường chọn hạng bằng nào?',
      description:
        'Giao thông nội ô Biên Hòa có mật độ xe đông vào giờ cao điểm trên Quốc lộ 1A, Phạm Văn Thuận, Nguyễn Ái Quốc và Võ Nguyên Giáp. Với người lái xe gia đình, bằng B số tự động giúp thao tác nhàn khi kẹt xe; còn tài xế kho vận quanh các KCN Biên Hòa 1, 2, Amata thường ưu tiên C1 hoặc C.',
      recommendedClasses: ['B', 'C1', 'C'],
    },
    localHighlights: [
      {
        title: 'Sắp xếp lịch học cho người làm giờ hành chính',
        detail:
          'Phần lớn học viên Biên Hòa làm văn phòng hoặc khu công nghiệp nên cần trao đổi trước lịch tập phù hợp ngoài giờ hoặc cuối tuần.',
      },
      {
        title: 'Rà soát hồ sơ gọn trước khi nộp',
        detail:
          'Trân Đặng kiểm tra trước CCCD, ảnh và giấy khám sức khỏe đúng chuẩn hạng bằng để tránh đi lại nhiều lần.',
      },
      {
        title: 'Luyện kỹ năng xử lý giao thông đô thị',
        detail:
          'Chú trọng căn khoảng cách, chuyển làn an toàn và ghép xe nơi đông đúc để tự tin lái thực tế ngay sau khi có bằng.',
      },
    ],
    registrationSteps: [
      'Gọi hoặc nhắn Zalo 0908 818 330 gặp Trân Đặng để chọn đúng hạng B, C1 hoặc C.',
      'Chuẩn bị CCCD và giấy khám sức khỏe theo hướng dẫn chi tiết.',
      'Hoàn tất tiếp nhận hồ sơ đăng ký vào khóa của đơn vị đào tạo liên kết Hải Vân.',
      'Theo dõi lịch học lý thuyết, thực hành DAT và lịch thi sát hạch xuyên suốt.',
    ],
    faqs: [
      {
        question: 'Người ở Biên Hòa đi làm cả tuần có sắp xếp học được không?',
        answer:
          'Bạn hãy trao đổi khung giờ rảnh (buổi tối lý thuyết hoặc cuối tuần thực hành) khi gọi cho Trân Đặng để được tư vấn lịch phù hợp với khóa đang mở.',
      },
      {
        question: 'Đăng ký tại Biên Hòa có phân biệt rõ nơi tư vấn và nơi đào tạo không?',
        answer:
          'Có. Trân Đặng là người trực tiếp tư vấn và tiếp nhận đăng ký học viên, còn đơn vị đào tạo liên kết tổ chức giảng dạy là Hải Vân.',
      },
    ],
  },
  {
    slug: 'long-thanh',
    name: 'Long Thành',
    shortTitle: 'Học & dạy lái xe Long Thành',
    heroHeading: 'Học Lái Xe & Dạy Lái Xe Long Thành – Bằng B, C1, C Uy Tín',
    heroSummary:
      'Tư vấn đăng ký học bằng lái xe cho học viên tại thị trấn Long Thành, Tam An, An Phước, Lộc An, Bình Sơn và khu vực lân cận Quốc lộ 51. Gọi Trân Đặng 0908 818 330 để được hướng dẫn hồ sơ nhanh gọn.',
    seoTitle: 'Học Lái Xe Long Thành – Dạy Lái Xe Long Thành B, C1, C | Trân Đặng',
    seoDescription:
      'Học lái xe Long Thành, dạy lái xe Long Thành Đồng Nai uy tín. Tư vấn bằng B, C1, C trực tiếp cùng Trân Đặng (0908 818 330), đơn vị đào tạo liên kết Hải Vân.',
    keywords: ['học lái xe Long Thành', 'dạy lái xe Long Thành', 'học bằng lái xe Long Thành'],
    audienceFocus:
      'Người dân, kỹ sư công trình, nhân sự dịch vụ vận tải quanh khu vực Long Thành, Lộc An, Bình Sơn, An Phước và trục Quốc lộ 51.',
    courseAdvice: {
      title: 'Gợi ý chọn bằng lái cho học viên khu vực Long Thành',
      description:
        'Sự phát triển hạ tầng và logistics quanh Long Thành kéo theo nhu cầu rất lớn về tài xế xe cá nhân, xe dịch vụ đưa đón (hạng B) cũng như lái xe tải giao vật tư, hàng hóa (hạng C1 và C).',
      recommendedClasses: ['B', 'C1', 'C'],
    },
    localHighlights: [
      {
        title: 'Phù hợp nhu cầu chạy xe dịch vụ & công trình',
        detail:
          'Tư vấn rõ giới hạn tải trọng và loại xe được phép lái của từng hạng B, C1, C theo quy định hiện hành để tránh học sai bằng.',
      },
      {
        title: 'Kinh nghiệm lái an toàn trên Quốc lộ 51',
        detail:
          'Khu vực Long Thành có nhiều xe tải nặng và container lưu thông; học viên được chú trọng kỹ năng quan sát điểm mù và giữ khoảng cách an toàn.',
      },
      {
        title: 'Báo thông tin minh bạch ngay từ đầu',
        detail:
          'Không mập mờ chi phí hay lời hứa suông; mọi điều kiện tuổi, sức khỏe và giấy tờ được giải thích rõ trước khi nộp hồ sơ.',
      },
    ],
    registrationSteps: [
      'Liên hệ Trân Đặng qua điện thoại hoặc Zalo 0908 818 330 để hỏi lịch khai giảng khóa mới.',
      'Nhận danh sách giấy tờ cần chuẩn bị đúng theo hạng B, C1 hoặc C.',
      'Tiếp nhận hồ sơ đăng ký và chuyển vào chương trình đào tạo liên kết Hải Vân.',
      'Hoàn thành đủ giờ học thực hành và tham dự kỳ sát hạch lấy bằng.',
    ],
    faqs: [
      {
        question: 'Ở Long Thành muốn học bằng lái xe tải nên chọn C1 hay C?',
        answer:
          'Nếu lái xe tải nhẹ đến 7.500 kg, bạn có thể chọn C1. Nếu dự định chạy xe tải nặng trên 7.500 kg và đã đủ 21 tuổi, hãy đăng ký hạng C.',
      },
      {
        question: 'Học phí học lái xe ở Long Thành xem ở đâu?',
        answer:
          'Học phí cập nhật theo từng đợt và từng hạng bằng. Bạn vui lòng gọi hoặc nhắn Zalo 0908 818 330 để nhận thông tin học phí chính xác.',
      },
    ],
  },
  {
    slug: 'nhon-trach',
    name: 'Nhơn Trạch',
    shortTitle: 'Học & dạy lái xe Nhơn Trạch',
    heroHeading: 'Học Lái Xe & Dạy Lái Xe Nhơn Trạch – Hỗ Trợ Trọn Quy Trình Hồ Sơ',
    heroSummary:
      'Đồng hành cùng công nhân, chuyên gia và người dân huyện Nhơn Trạch (Hiệp Phước, Phước Thiền, Đại Phước, Phú Hội...) tiếp cận khóa học lái xe B, C1, C dễ hiểu, liên kết đào tạo cùng Hải Vân.',
    seoTitle: 'Học Lái Xe Nhơn Trạch – Dạy Lái Xe Nhơn Trạch Đồng Nai | Trân Đặng',
    seoDescription:
      'Đăng ký học lái xe Nhơn Trạch, dạy lái xe Nhơn Trạch Đồng Nai các hạng B, C1, C. Trân Đặng tư vấn tận tình qua số 0908 818 330, liên kết đào tạo Hải Vân.',
    keywords: ['học lái xe Nhơn Trạch', 'dạy lái xe Nhơn Trạch', 'học bằng lái xe Nhơn Trạch'],
    audienceFocus:
      'Công nhân, kỹ thuật viên, tài xế xe tải tại các khu công nghiệp Nhơn Trạch 1–6 và người dân khu vực Phước Thiền, Hiệp Phước, Đại Phước.',
    courseAdvice: {
      title: 'Lộ trình học lái xe thực tế cho người ở Nhơn Trạch',
      description:
        'Nhiều học viên ở Nhơn Trạch làm việc theo ca kíp tại khu công nghiệp nên rất cần thông tin lịch học rõ ràng ngay từ đầu. Bằng B phù hợp đi làm – về quê thuận tiện; bằng C1 và C mở ra cơ hội việc làm lái xe kho vận tại các KCN Nhơn Trạch.',
      recommendedClasses: ['B', 'C1', 'C'],
    },
    localHighlights: [
      {
        title: 'Hỗ trợ người làm ca tại KCN Nhơn Trạch',
        detail:
          'Trân Đặng giúp bạn nắm trước lịch học lý thuyết và kế hoạch thực hành để chủ động xin nghỉ phép hoặc sắp xếp ca làm hợp lý.',
      },
      {
        title: 'Hướng dẫn chuẩn bị hồ sơ từ xa qua Zalo',
        detail:
          'Bạn có thể gửi ảnh giấy tờ qua Zalo 0908 818 330 để được kiểm tra trước, tránh tốn công đi lại khi hồ sơ chưa đủ.',
      },
      {
        title: 'Ôn luyện mẹo sa hình và đường trường bài bản',
        detail:
          'Chia sẻ tài liệu, kinh nghiệm thực tế giúp học viên làm quen nhanh với cả phần thi mô phỏng lẫn 11 bài sa hình.',
      },
    ],
    registrationSteps: [
      'Nhắn Zalo hoặc gọi 0908 818 330 cho Trân Đặng để trao đổi nhu cầu bằng B, C1 hay C.',
      'Kiểm tra trước hồ sơ (CCCD, giấy khám sức khỏe đúng hạng) theo hướng dẫn.',
      'Đăng ký vào khóa đào tạo liên kết cùng đơn vị Hải Vân.',
      'Tham gia đầy đủ các buổi tập sân, đường trường DAT và dự thi sát hạch.',
    ],
    faqs: [
      {
        question: 'Tôi làm công nhân ở KCN Nhơn Trạch có được tư vấn trước khi đóng hồ sơ không?',
        answer:
          'Có. Trân Đặng luôn giải thích rõ điều kiện đăng ký, giấy tờ cần có và lộ trình học trước khi bạn quyết định nộp hồ sơ.',
      },
      {
        question: 'Chưa biết chạy xe ô tô bao giờ có học thi đậu ngay lần đầu được không?',
        answer:
          'Hoàn toàn có thể nếu bạn đi học đều, thực hành đủ bài sa hình và giữ tâm lý bình tĩnh theo hướng dẫn.',
      },
    ],
  },
  {
    slug: 'dong-nai',
    name: 'Đồng Nai',
    shortTitle: 'Học & dạy lái xe Đồng Nai',
    heroHeading: 'Học Lái Xe & Dạy Lái Xe Đồng Nai – Khóa Học Bằng B, C1, C',
    heroSummary:
      'Tổng hợp thông tin đăng ký học bằng lái xe B, C1, C tại tỉnh Đồng Nai (trọng tâm Biên Hòa, Long Thành, Nhơn Trạch). Trân Đặng trực tiếp tư vấn và tiếp nhận hồ sơ, kết nối đơn vị đào tạo liên kết Hải Vân.',
    seoTitle: 'Dạy Lái Xe Đồng Nai – Học Bằng Lái Xe B, C1, C Đồng Nai | Trân Đặng',
    seoDescription:
      'Dạy lái xe Đồng Nai, học lái xe Đồng Nai các hạng B, C1, C. Tư vấn tận tâm cùng Trân Đặng (0908 818 330), liên kết đào tạo Hải Vân tại Biên Hòa, Long Thành, Nhơn Trạch.',
    keywords: [
      'dạy lái xe Đồng Nai',
      'học lái xe Đồng Nai',
      'học bằng lái xe B Đồng Nai',
      'học bằng lái xe C1 Đồng Nai',
      'học bằng lái xe C Đồng Nai',
    ],
    audienceFocus:
      'Tất cả học viên tại Biên Hòa, Long Thành, Nhơn Trạch và các huyện lân cận ở Đồng Nai đang tìm hiểu điều kiện, hồ sơ và cách chọn hạng bằng phù hợp.',
    courseAdvice: {
      title: 'Phân biệt nhanh 3 hạng bằng phổ biến tại Đồng Nai: B, C1 và C',
      description:
        'Chọn đúng hạng bằng ngay từ đầu giúp bạn tiết kiệm thời gian và chi phí: Hạng B dành cho xe ô tô đến 8 chỗ và xe tải nhỏ; hạng C1 dành cho xe tải đến 7.500 kg (đủ 18 tuổi); hạng C dành cho xe tải nặng trên 7.500 kg (đủ 21 tuổi).',
      recommendedClasses: ['B', 'C1', 'C'],
    },
    localHighlights: [
      {
        title: 'Phủ khắp 3 khu vực trọng điểm Đồng Nai',
        detail:
          'Tập trung tiếp nhận và tư vấn cho học viên tại TP. Biên Hòa, huyện Long Thành và huyện Nhơn Trạch với thông tin nhất quán.',
      },
      {
        title: 'Minh bạch vai trò tư vấn & đào tạo',
        detail:
          'Trân Đặng phụ trách tư vấn, hướng dẫn thủ tục đăng ký; Hải Vân là đơn vị đào tạo liên kết thực hiện giảng dạy theo quy định.',
      },
      {
        title: 'Kho bài viết kinh nghiệm thực tế miễn phí',
        detail:
          'Cập nhật liên tục mẹo thi sa hình, chuẩn bị hồ sơ và kỹ năng chạy đường trường dành riêng cho học viên Đồng Nai.',
      },
    ],
    registrationSteps: [
      'Xem thông tin các khóa B, C1, C hoặc gọi trực tiếp Trân Đặng 0908 818 330.',
      'Chuẩn bị hồ sơ gồm CCCD và giấy khám sức khỏe lái xe hợp lệ.',
      'Nộp hồ sơ đăng ký qua Trân Đặng để xếp khóa tại đơn vị đào tạo liên kết Hải Vân.',
      'Hoàn thành chương trình lý thuyết, mô phỏng, sa hình, DAT và thi sát hạch.',
    ],
    faqs: [
      {
        question: 'Người có hộ khẩu tỉnh khác đang làm việc tại Đồng Nai có đăng ký học được không?',
        answer:
          'Được. Công dân Việt Nam có CCCD hợp lệ và đáp ứng độ tuổi, sức khỏe đều có thể đăng ký học và dự thi sát hạch theo quy định.',
      },
      {
        question: 'Làm sao liên hệ nhanh nhất với thầy Trân Đặng?',
        answer:
          'Bạn có thể gọi trực tiếp số 0908 818 330 hoặc nhắn tin qua Zalo để được phản hồi nhanh trong ngày.',
      },
    ],
  },
];

export function getAreaBySlug(slug: string): LocalAreaContent | undefined {
  return LOCAL_AREAS.find((a) => a.slug === slug);
}
