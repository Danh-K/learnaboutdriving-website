import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { TRAINING_PARTNER } from '@/lib/business';
import { getSiteSettings } from '@/lib/db';
import { toTelHref } from '@/lib/format';
import { buildMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const settings = await getSiteSettings();
  return buildMetadata({
    title: `Giới Thiệu ${settings.displayName} – Tư Vấn Học Lái Xe Đồng Nai`,
    description: `Tìm hiểu về ${settings.displayName}: người trực tiếp tư vấn và tiếp nhận đăng ký học lái xe B, C1, C tại Biên Hòa, Long Thành, Nhơn Trạch. Đơn vị đào tạo liên kết Hải Vân.`,
    path: '/gioi-thieu',
  });
}

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <div className="bg-slate-50">
      <section className="site-page-hero px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-4">
          <Breadcrumbs
            dark
            items={[{ label: 'Trang chủ', href: '/' }, { label: 'Giới thiệu' }]}
          />
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            Giới Thiệu {settings.displayName}
          </h1>
          <p className="text-slate-300 max-w-3xl text-base sm:text-lg">
            Tư vấn tận tâm, thông tin rõ ràng cho học viên học lái xe ô tô &amp; xe tải hạng B, C1,
            C tại Biên Hòa, Long Thành, Nhơn Trạch và tỉnh Đồng Nai.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="brand-panel space-y-4 p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-[#0B1F3A] sm:text-2xl">
            Vai Trò Tư Vấn &amp; Đơn Vị Đào Tạo Liên Kết
          </h2>
          <p className="text-slate-700 leading-relaxed">
            <strong>{settings.displayName}</strong> là người trực tiếp tư vấn khóa học, giải đáp điều
            kiện đăng ký, hướng dẫn chuẩn bị giấy tờ hồ sơ và tiếp nhận đăng ký học viên tại khu vực
            Đồng Nai.
          </p>
          <p className="text-slate-700 leading-relaxed">
            Đơn vị đào tạo liên kết trực tiếp tổ chức giảng dạy và đào tạo theo quy định là{' '}
            <strong>{TRAINING_PARTNER.name}</strong>. Chúng tôi luôn trình bày minh bạch vai trò giữa
            tư vấn tiếp nhận hồ sơ và đơn vị đào tạo để học viên yên tâm ngay từ bước tìm hiểu đầu
            tiên.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="brand-panel space-y-3 p-6">
            <h2 className="text-lg font-extrabold text-[#0B1F3A]">Quy Trình Hỗ Trợ Học Viên</h2>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-700">
              <li>Tư vấn chọn đúng hạng bằng (B, C1 hoặc C) theo nhu cầu sử dụng thực tế.</li>
              <li>Hướng dẫn kiểm tra CCCD, giấy khám sức khỏe trước khi nộp hồ sơ.</li>
              <li>Tiếp nhận hồ sơ và sắp xếp khóa học tại đơn vị đào tạo liên kết Hải Vân.</li>
              <li>Hỗ trợ thông tin lịch học lý thuyết, thực hành sa hình – đường trường và ngày thi.</li>
            </ol>
          </div>

          <div className="brand-panel space-y-3 p-6">
            <h2 className="text-lg font-extrabold text-[#0B1F3A]">Khu Vực Phục Vụ Chính</h2>
            <p className="text-sm text-slate-700">
              Hỗ trợ tiếp nhận hồ sơ và tư vấn học viên tại:{' '}
              <strong>{settings.serviceAreas}</strong>.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Link
                href="/khu-vuc/bien-hoa"
                className="rounded-full border border-slate-200 bg-[#F7F8FA] px-3 py-1.5 text-xs font-bold text-[#123F73] hover:border-[#123F73]"
              >
                Biên Hòa
              </Link>
              <Link
                href="/khu-vuc/long-thanh"
                className="rounded-full border border-slate-200 bg-[#F7F8FA] px-3 py-1.5 text-xs font-bold text-[#123F73] hover:border-[#123F73]"
              >
                Long Thành
              </Link>
              <Link
                href="/khu-vuc/nhon-trach"
                className="rounded-full border border-slate-200 bg-[#F7F8FA] px-3 py-1.5 text-xs font-bold text-[#123F73] hover:border-[#123F73]"
              >
                Nhơn Trạch
              </Link>
              <Link
                href="/khu-vuc/dong-nai"
                className="rounded-full border border-slate-200 bg-[#F7F8FA] px-3 py-1.5 text-xs font-bold text-[#123F73] hover:border-[#123F73]"
              >
                Đồng Nai
              </Link>
            </div>
            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href={toTelHref(settings.phone)}
                className="brand-cta-gold rounded-xl px-5 py-2.5 text-sm"
              >
                Gọi {settings.phone}
              </a>
              <Link
                href="/khoa-hoc"
                className="brand-cta-blue rounded-xl px-5 py-2.5 text-sm"
              >
                Xem các khóa học
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
