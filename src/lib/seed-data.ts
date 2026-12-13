import { DEFAULT_SITE_SETTINGS } from '@/lib/business';
import type { Course, Experience, SiteSettings } from '@/types';

export const SEED_SITE_SETTINGS: SiteSettings = {
  ...DEFAULT_SITE_SETTINGS,
};

export const SEED_COURSES: Course[] = [
  {
    id: 'course-b',
    title: 'Khóa học lái xe ô tô hạng B (Số tự động & Số sàn)',
    slug: 'hoc-bang-lai-xe-b-dong-nai',
    licenseClass: 'B',
    coverImage: '/images/khoa-hoc-b.png',
    coverImageAlt: 'Thông tin khóa học bằng lái xe ô tô hạng B tại Hải Vân',
    shortDescription:
      'Đào tạo lái xe ô tô đến 8 chỗ ngồi và xe tải nhỏ theo quy định mới. Tư vấn lộ trình học linh hoạt cho học viên tại Biên Hòa, Long Thành, Nhơn Trạch.',
    content: `<p>Khóa học bằng lái xe <strong>hạng B</strong> phù hợp cho học viên có nhu cầu lái xe gia đình, xe cá nhân hoặc chạy dịch vụ phổ thông tại khu vực Đồng Nai (Biên Hòa, Long Thành, Nhơn Trạch).</p>
<h2>Quy trình tiếp nhận &amp; đào tạo rõ ràng</h2>
<p>Học viên đăng ký trực tiếp qua <strong>Trân Đặng</strong> để được tư vấn chọn hình thức học phù hợp (số tự động hoặc số sàn), hướng dẫn chuẩn bị hồ sơ đầy đủ ngay từ đầu và sắp xếp theo học cùng <strong>đơn vị đào tạo liên kết Hải Vân</strong>.</p>
<ul>
  <li>Hướng dẫn ôn tập lý thuyết và mô phỏng tình huống giao thông dễ hiểu, bám sát bộ đề sát hạch.</li>
  <li>Thực hành lái xe cơ bản đến nâng cao: làm quen sa hình 11 bài thi và chạy đường trường thực tế.</li>
  <li>Chủ động trao đổi lịch học phù hợp cho người đi làm hoặc bận rộn cuối tuần.</li>
</ul>`,
    targetAudience:
      'Người có nhu cầu lái xe ô tô gia đình, nhân viên văn phòng, chủ hộ kinh doanh hoặc người chạy xe dịch vụ tại Biên Hòa, Long Thành, Nhơn Trạch và các khu vực lân cận Đồng Nai.',
    requirements:
      'Công dân Việt Nam hoặc người nước ngoài cư trú hợp pháp từ đủ 18 tuổi trở lên (tính đến ngày dự sát hạch), đủ điều kiện sức khỏe lái xe hạng B theo quy định.',
    curriculum:
      '1. Học lý thuyết luật giao thông đường bộ & 120 tình huống mô phỏng.\n2. Thực hành kỹ năng điều khiển xe cơ bản trên sân tập.\n3. Luyện tập 11 bài thi sa hình chuẩn sát hạch.\n4. Chạy đường trường thực tế (DAT) và ghép xe trong đô thị.\n5. Thi thử đánh giá trước kỳ sát hạch chính thức.',
    documentsRequired:
      '• Căn cước công dân (CCCD) bản gốc để đối chiếu và sao y.\n• Giấy khám sức khỏe dành cho người lái xe theo mẫu quy định.\n• Ảnh thẻ nền xanh/trắng theo hướng dẫn khi làm hồ sơ.\n• Đơn đăng ký học lái xe (được hướng dẫn điền khi nộp hồ sơ).',
    duration: 'Theo lịch khóa đào tạo liên kết Hải Vân (tư vấn lịch cụ thể khi đăng ký)',
    tuitionFee: '',
    faqs: [
      {
        question: 'Học bằng lái xe hạng B mất bao lâu thì thi?',
        answer:
          'Thời gian đào tạo phụ thuộc lịch khai giảng và tiến độ hoàn thành số giờ thực hành, chạy đường trường theo quy định của từng khóa. Liên hệ Trân Đặng qua số 0908 818 330 để được báo lịch khóa gần nhất.',
      },
      {
        question: 'Người chưa từng cầm vô lăng có học được bằng B không?',
        answer:
          'Hoàn toàn được. Chương trình bắt đầu từ thao tác làm quen xe cơ bản, đánh lái, phanh, giữ làn trước khi vào sa hình và đường trường.',
      },
      {
        question: 'Học phí khóa hạng B bao gồm những gì?',
        answer:
          'Mức học phí có thể thay đổi tùy thời điểm và hình thức học (số tự động hay số sàn). Vui lòng gọi hoặc nhắn Zalo Trân Đặng để nhận bảng học phí minh bạch và chi tiết từng khoản.',
      },
    ],
    seoTitle: 'Học Bằng Lái Xe B Đồng Nai – Tư Vấn Trân Đặng | Biên Hòa, Long Thành, Nhơn Trạch',
    seoDescription:
      'Đăng ký học bằng lái xe ô tô hạng B tại Đồng Nai (Biên Hòa, Long Thành, Nhơn Trạch). Trân Đặng tư vấn tận tâm, liên kết đào tạo Hải Vân, hỗ trợ hồ sơ nhanh.',
    isPublished: true,
    sortOrder: 1,
    createdAt: '2026-01-10T08:00:00.000Z',
    updatedAt: '2026-01-10T08:00:00.000Z',
  },
  {
    id: 'course-c1',
    title: 'Khóa học lái xe tải hạng C1',
    slug: 'hoc-bang-lai-xe-c1-dong-nai',
    licenseClass: 'C1',
    coverImage: '/images/khoa-hoc-c1.png',
    coverImageAlt: 'Thông tin khóa học bằng lái xe tải hạng C1 tại Hải Vân',
    shortDescription:
      'Lựa chọn tối ưu cho tài xế xe tải nhỏ và trung bình đến 7.500 kg tại các khu công nghiệp Biên Hòa, Long Thành, Nhơn Trạch.',
    content: `<p>Bằng lái xe <strong>hạng C1</strong> đáp ứng nhu cầu điều khiển xe tải có khối lượng toàn bộ theo thiết kế đến 7.500 kg và các loại xe quy định của hạng B.</p>
<h2>Phù hợp nhu cầu vận tải tại Đồng Nai</h2>
<p>Đồng Nai tập trung nhiều khu công nghiệp lớn tại Biên Hòa, Long Thành, Nhơn Trạch. Sở hữu bằng C1 giúp học viên mở rộng cơ hội nghề nghiệp lái xe giao nhận, kho vận hoặc tự vận chuyển hàng hóa cho cơ sở kinh doanh.</p>
<ul>
  <li>Tư vấn chi tiết sự khác biệt giữa bằng B, C1 và C để học viên chọn đúng hạng bằng cần dùng.</li>
  <li>Hướng dẫn chuẩn bị hồ sơ khám sức khỏe đúng chuẩn hạng C1.</li>
  <li>Đào tạo thực hành bài bản tại đơn vị liên kết Hải Vân.</li>
</ul>`,
    targetAudience:
      'Người làm nghề giao nhận hàng hóa, tài xế xe tải nhẹ/trung bình tại các KCN Biên Hòa, Long Thành, Nhơn Trạch hoặc chủ cơ sở kinh doanh cần tự vận chuyển hàng.',
    requirements:
      'Đủ 18 tuổi trở lên tính đến ngày dự sát hạch, có CCCD hợp lệ và giấy khám sức khỏe đạt chuẩn lái xe hạng C1.',
    curriculum:
      '1. Lý thuyết luật giao thông đường bộ & kỹ năng an toàn vận tải.\n2. Thực hành làm quen xe tải, căn chỉnh gương chiếu hậu và điểm mù.\n3. Luyện sa hình xe tải với các bài ghép chuồng, dốc cầu, hàng đinh.\n4. Chạy đường trường thực tế xử lý tải trọng và phanh an toàn.',
    documentsRequired:
      '• Căn cước công dân (CCCD) bản gốc và bản sao.\n• Giấy khám sức khỏe lái xe hạng C1 theo quy định hiện hành.\n• Ảnh thẻ theo hướng dẫn của tư vấn viên.\n• Hồ sơ đăng ký học lái xe (Trân Đặng hướng dẫn hoàn thiện).',
    duration: 'Theo kế hoạch khóa đào tạo liên kết Hải Vân',
    tuitionFee: '',
    faqs: [
      {
        question: 'Nên học bằng C1 hay bằng C?',
        answer:
          'Nếu bạn chủ yếu chạy xe tải đến 7,5 tấn hoặc muốn học nhanh gọn phục vụ giao hàng nội tỉnh, C1 rất phù hợp. Nếu cần lái xe tải nặng trên 7,5 tấn, bạn nên chọn hạng C.',
      },
      {
        question: 'Tôi ở Nhơn Trạch hoặc Long Thành đăng ký học C1 như thế nào?',
        answer:
          'Bạn chỉ cần gọi hoặc nhắn Zalo 0908 818 330 gặp Trân Đặng để được kiểm tra hồ sơ, tư vấn lịch khai giảng và sắp xếp đăng ký thuận tiện nhất.',
      },
    ],
    seoTitle: 'Học Bằng Lái Xe C1 Đồng Nai – Dạy Lái Xe Tải Nhẹ | Trân Đặng',
    seoDescription:
      'Tư vấn học bằng lái xe tải hạng C1 tại Đồng Nai, Biên Hòa, Long Thành, Nhơn Trạch. Trân Đặng hỗ trợ hồ sơ chuẩn xác, liên kết đào tạo cùng Hải Vân.',
    isPublished: true,
    sortOrder: 2,
    createdAt: '2026-01-12T08:00:00.000Z',
    updatedAt: '2026-01-12T08:00:00.000Z',
  },
  {
    id: 'course-c',
    title: 'Khóa học lái xe tải nặng hạng C',
    slug: 'hoc-bang-lai-xe-c-dong-nai',
    licenseClass: 'C',
    coverImage: '/images/khoa-hoc-c.png',
    coverImageAlt: 'Thông tin khóa học bằng lái xe tải hạng C tại Hải Vân',
    shortDescription:
      'Đào tạo lái xe tải nặng trên 7.500 kg dành cho tài xế chuyên nghiệp, vận tải đường dài và xe công trình tại Đồng Nai.',
    content: `<p>Khóa học bằng lái xe <strong>hạng C</strong> dành cho học viên đủ 21 tuổi trở lên có định hướng hành nghề lái xe tải trọng lớn, vận chuyển hàng hóa liên tỉnh hoặc xe công trình.</p>
<h2>Định hướng vững tay lái xe tải lớn</h2>
<p>Với đặc thù kích thước xe lớn và tầm quan sát rộng, quá trình đào tạo tập trung vào kỹ năng căn đường, lùi chuồng, xử lý đèo dốc và giữ khoảng cách an toàn. <strong>Trân Đặng</strong> hỗ trợ tư vấn lộ trình, thủ tục hồ sơ từ bước đầu, kết nối học viên vào khóa đào tạo của <strong>đơn vị liên kết Hải Vân</strong>.</p>`,
    targetAudience:
      'Tài xế vận tải chuyên nghiệp, người lái xe tải nặng trên 7.500 kg, xe ben, xe công trình khu vực Biên Hòa, Long Thành, Nhơn Trạch và toàn tỉnh Đồng Nai.',
    requirements:
      'Công dân đủ 21 tuổi trở lên tính đến ngày dự sát hạch, có CCCD hợp lệ và đáp ứng tiêu chuẩn sức khỏe lái xe hạng C.',
    curriculum:
      '1. Lý thuyết quy tắc giao thông & nghiệp vụ vận tải hàng hóa.\n2. Thực hành điều khiển xe tải hạng nặng, kỹ thuật sang số & phanh hơi/phanh tải.\n3. Luyện tập bài thi sa hình hạng C.\n4. Thực hành đường trường (DAT) đủ số giờ và quãng đường quy định.',
    documentsRequired:
      '• Căn cước công dân (CCCD) còn hiệu lực.\n• Giấy khám sức khỏe dành cho người lái xe hạng C.\n• Ảnh thẻ và phiếu đăng ký theo mẫu hướng dẫn.',
    duration: 'Theo quy định chương trình đào tạo hạng C của đơn vị liên kết Hải Vân',
    tuitionFee: '',
    faqs: [
      {
        question: 'Bao nhiêu tuổi được đăng ký học bằng C?',
        answer:
          'Học viên phải đủ 21 tuổi trở lên tính đến ngày dự thi sát hạch để đủ điều kiện thi lấy bằng lái xe hạng C.',
      },
      {
        question: 'Học phí bằng C hiện nay là bao nhiêu?',
        answer:
          'Học phí được cập nhật theo từng đợt tuyển sinh. Vui lòng liên hệ trực tiếp Trân Đặng qua số 0908 818 330 để nhận thông tin học phí chính xác nhất.',
      },
    ],
    seoTitle: 'Học Bằng Lái Xe C Đồng Nai – Đào Tạo Lái Xe Tải Hạng C | Trân Đặng',
    seoDescription:
      'Đăng ký học bằng lái xe tải hạng C tại Đồng Nai (Biên Hòa, Long Thành, Nhơn Trạch). Tư vấn trực tiếp cùng Trân Đặng – 0908 818 330, đơn vị đào tạo liên kết Hải Vân.',
    isPublished: true,
    sortOrder: 3,
    createdAt: '2026-01-15T08:00:00.000Z',
    updatedAt: '2026-01-15T08:00:00.000Z',
  },
];

export const SEED_EXPERIENCES: Experience[] = [
  {
    id: 'exp-sa-hinh',
    title: 'Kinh nghiệm thi sa hình 11 bài đạt điểm cao cho người mới học lái xe',
    slug: 'kinh-nghiem-thi-sa-hinh-11-bai',
    coverImage: '/images/exp-sa-hinh.svg',
    coverImageAlt: 'Kinh nghiệm thi sa hình 11 bài học lái xe ô tô tại Đồng Nai',
    excerpt:
      'Tổng hợp các lỗi dễ bị trừ điểm khi thi sa hình như dừng non, quên xi nhan, chạm vạch chip và cách giữ tâm lý ổn định trong phòng thi.',
    content: `<p>Bài thi sa hình là phần khiến nhiều học viên lo lắng nhất khi thi sát hạch bằng lái xe. Thực tế, nếu nắm vững nguyên tắc căn điểm và giữ tốc độ chậm đều, bạn hoàn toàn có thể đạt từ 90–100 điểm.</p>
<h2>1. Giữ tốc độ chậm và ổn định ngay từ vạch xuất phát</h2>
<p>Đừng vội vàng tăng ga khi nghe hiệu lệnh xuất phát. Hãy bật xi nhan trái đúng lúc, nhả côn/phanh nhẹ nhàng để xe lăn bánh từ từ và tắt xi nhan ngay sau khi qua vạch báo.</p>
<h2>2. Những lỗi mất điểm oan thường gặp</h2>
<ul>
  <li><strong>Quên bật hoặc tắt xi nhan:</strong> Các điểm xuất phát, rẽ trái/phải, qua ngã tư và kết thúc đều bị trừ 5 điểm nếu thiếu tín hiệu đèn.</li>
  <li><strong>Dừng xe chưa tới hoặc quá vạch người đi bộ:</strong> Nên tập trung quan sát điểm canh cố định theo đúng tư thế ngồi của bạn.</li>
  <li><strong>Vượt quá thời gian bài ghép ngang, ghép dọc:</strong> Nếu lỡ vào sai góc, hãy bình tĩnh sửa lái gọn trước khi lùi sát vạch.</li>
</ul>
<h2>3. Lời khuyên từ quá trình hướng dẫn học viên</h2>
<p>Trước ngày thi, hãy chỉnh gương chiếu hậu thấp xuống vừa đủ thấy bánh sau và vạch sơn. Tâm lý thoải mái giúp bạn phản xạ tốt hơn rất nhiều so với việc cố học vẹt.</p>`,
    category: 'Thi sát hạch',
    publishedAt: '2026-02-10',
    seoTitle: 'Kinh Nghiệm Thi Sa Hình 11 Bài Đạt Điểm Cao | Trân Đặng',
    seoDescription:
      'Chia sẻ kinh nghiệm thi sa hình 11 bài cho học viên học lái xe ô tô tại Đồng Nai. Tránh lỗi trừ điểm trực tiếp và tự tin vượt qua kỳ sát hạch.',
    isPublished: true,
    createdAt: '2026-02-10T08:00:00.000Z',
    updatedAt: '2026-02-10T08:00:00.000Z',
  },
  {
    id: 'exp-ho-so',
    title: 'Chuẩn bị hồ sơ học lái xe tại Đồng Nai cần những giấy tờ gì?',
    slug: 'chuan-bi-ho-so-hoc-lai-xe-dong-nai',
    coverImage: '/images/exp-ho-so.svg',
    coverImageAlt: 'Hướng dẫn chuẩn bị hồ sơ học lái xe tại Biên Hòa, Long Thành, Nhơn Trạch',
    excerpt:
      'Danh sách giấy tờ cần thiết khi đăng ký học bằng B, C1, C tại Biên Hòa, Long Thành, Nhơn Trạch giúp nộp hồ sơ một lần là xong.',
    content: `<p>Nhiều học viên ở Biên Hòa, Long Thành và Nhơn Trạch thường mất nhiều lần đi lại chỉ vì thiếu giấy khám sức khỏe đúng mẫu hoặc ảnh thẻ chưa đạt chuẩn. Dưới đây là checklist gọn nhẹ bạn nên chuẩn bị trước khi đăng ký.</p>
<h2>1. Giấy tờ tùy thân</h2>
<p>Bạn cần chuẩn bị <strong>Căn cước công dân (CCCD)</strong> còn thời hạn sử dụng, rõ thông tin và hình ảnh để đối chiếu khi lập hồ sơ nhập học.</p>
<h2>2. Giấy khám sức khỏe người lái xe</h2>
<ul>
  <li>Khám tại cơ sở y tế đủ thẩm quyền cấp giấy khám sức khỏe lái xe theo quy định.</li>
  <li>Kiểm tra đúng hạng bằng muốn học (B, C1 hoặc C) ghi trên phiếu khám sức khỏe.</li>
</ul>
<h2>3. Hỗ trợ kiểm tra hồ sơ trước khi nộp</h2>
<p>Khi liên hệ trực tiếp <strong>Trân Đặng (0908 818 330)</strong>, bạn sẽ được rà soát trước toàn bộ giấy tờ để tránh sai sót thông tin trước khi chuyển hồ sơ về đơn vị đào tạo liên kết Hải Vân.</p>`,
    category: 'Hồ sơ & Thủ tục',
    publishedAt: '2026-02-18',
    seoTitle: 'Hồ Sơ Học Lái Xe Đồng Nai Cần Gì? Hướng Dẫn Chi Tiết | Trân Đặng',
    seoDescription:
      'Hướng dẫn chuẩn bị hồ sơ đăng ký học lái xe B, C1, C tại Đồng Nai, Biên Hòa, Long Thành, Nhơn Trạch nhanh gọn, tránh thiếu sót giấy tờ.',
    isPublished: true,
    createdAt: '2026-02-18T08:00:00.000Z',
    updatedAt: '2026-02-18T08:00:00.000Z',
  },
  {
    id: 'exp-so-tu-dong',
    title: 'Nên học bằng lái xe B số tự động hay số sàn khi mới bắt đầu?',
    slug: 'nen-hoc-bang-b-so-tu-dong-hay-so-san',
    coverImage: '/images/exp-so-tu-dong.svg',
    coverImageAlt: 'So sánh học bằng lái xe B số tự động và số sàn tại Đồng Nai',
    excerpt:
      'Phân tích ưu nhược điểm giữa bằng B số tự động và số sàn dựa trên nhu cầu đi lại tại Biên Hòa, Long Thành, Nhơn Trạch.',
    content: `<p>Câu hỏi phổ biến nhất của học viên khi gọi tư vấn học bằng B là: <em>“Em nên học số tự động hay số sàn?”</em>. Câu trả lời phụ thuộc vào loại xe bạn dự định lái sau khi có bằng.</p>
<h2>Khi nào nên chọn số tự động?</h2>
<ul>
  <li>Chủ yếu lái xe gia đình, xe cá nhân đời mới (hầu hết xe gia đình hiện nay đều là số tự động).</li>
  <li>Không phải phối hợp chân côn nên đỡ tắt máy ngang dốc, thao tác nhẹ nhàng hơn khi kẹt xe ở khu vực Biên Hòa hay Quốc lộ 51.</li>
</ul>
<h2>Khi nào nên chọn số sàn?</h2>
<ul>
  <li>Bạn dự định lái được cả xe số sàn lẫn xe số tự động trong công việc.</li>
  <li>Gia đình hoặc công ty đang sử dụng xe số sàn hoặc xe bán tải/xe tải nhỏ số sàn.</li>
</ul>
<p>Nếu còn phân vân, bạn có thể nhắn Zalo hoặc gọi <strong>0908 818 330</strong> để Trân Đặng tư vấn cụ thể theo mục đích sử dụng thực tế của bạn.</p>`,
    category: 'Kinh nghiệm học lái',
    publishedAt: '2026-03-01',
    seoTitle: 'Nên Học Bằng B Số Tự Động Hay Số Sàn? Tư Vấn Học Viên Đồng Nai',
    seoDescription:
      'So sánh chi tiết bằng lái xe hạng B số tự động và số sàn giúp học viên tại Biên Hòa, Long Thành, Nhơn Trạch chọn đúng khóa học phù hợp.',
    isPublished: true,
    createdAt: '2026-03-01T08:00:00.000Z',
    updatedAt: '2026-03-01T08:00:00.000Z',
  },
  {
    id: 'exp-duong-truong',
    title: 'Kinh nghiệm chạy đường trường DAT an toàn và tự tin cho học viên mới',
    slug: 'kinh-nghiem-chay-duong-truong-dat-an-toan',
    coverImage: '/images/exp-duong-truong.svg',
    coverImageAlt: 'Kinh nghiệm chạy đường trường DAT học lái xe Đồng Nai',
    excerpt:
      'Cách giữ khoảng cách, quan sát gương, vượt xe an toàn và làm quen lưu lượng xe tải trên các tuyến đường Đồng Nai khi tập DAT.',
    content: `<p>Chạy đường trường (DAT) là giai đoạn giúp học viên chuyển từ sân tập ra giao thông thực tế. Tại khu vực Đồng Nai với nhiều tuyến quốc lộ và khu công nghiệp, việc giữ bình tĩnh và đọc tình huống từ xa là kỹ năng then chốt.</p>
<h2>1. Nhìn xa và giữ khoảng cách an toàn</h2>
<p>Đừng chỉ nhìn đuôi xe ngay phía trước. Hãy quan sát trước 2–3 xe để chủ động rà phanh sớm, đặc biệt khi đi gần xe tải hoặc xe container.</p>
<h2>2. Làm chủ làn đường và điểm mù</h2>
<ul>
  <li>Bật tín hiệu xi nhan trước khi chuyển làn ít nhất 3 giây và liếc gương trước khi đánh lái.</li>
  <li>Không chạy song song quá lâu bên hông xe tải lớn.</li>
  <li>Luôn giữ hai tay trên vô lăng ở vị trí 9 giờ – 3 giờ để phản xạ chính xác.</li>
</ul>`,
    category: 'Kinh nghiệm học lái',
    publishedAt: '2026-03-08',
    seoTitle: 'Kinh Nghiệm Chạy Đường Trường DAT An Toàn Cho Người Mới | Trân Đặng',
    seoDescription:
      'Hướng dẫn kỹ năng chạy đường trường DAT an toàn, quan sát gương và giữ làn đường cho học viên học lái xe tại Đồng Nai.',
    isPublished: true,
    createdAt: '2026-03-08T08:00:00.000Z',
    updatedAt: '2026-03-08T08:00:00.000Z',
  },
];
