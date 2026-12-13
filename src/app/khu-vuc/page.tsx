import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { LOCAL_AREAS } from '@/lib/areas';
import { getSiteSettings } from '@/lib/db';
import { toTelHref } from '@/lib/format';
import { buildMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const settings = await getSiteSettings();
  return buildMetadata({
    title: `Khu Vực Phục Vụ – Biên Hòa, Long Thành, Nhơn Trạch, Đồng Nai | ${settings.displayName}`,
    description:
      'Thông tin tư vấn học lái xe ô tô & xe tải hạng B, C1, C tại Biên Hòa, Long Thành, Nhơn Trạch và tỉnh Đồng Nai cùng Trân Đặng.',
    path: '/khu-vuc',
  });
}

export default async function AreasOverviewPage() {
  const settings = await getSiteSettings();

  return (
    <div className="bg-slate-50">
      <section className="site-page-hero px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-4">
          <Breadcrumbs
            dark
            items={[{ label: 'Trang chủ', href: '/' }, { label: 'Khu vực phục vụ' }]}
          />
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            Khu Vực Phục Vụ Dạy Lái Xe Tại Đồng Nai
          </h1>
          <p className="text-slate-300 max-w-3xl text-base">
            <strong>{settings.displayName}</strong> hỗ trợ tư vấn và tiếp nhận đăng ký học lái xe
            hạng B, C1, C cho học viên tại TP. Biên Hòa, Long Thành, Nhơn Trạch và toàn tỉnh Đồng
            Nai (đơn vị đào tạo liên kết Hải Vân).
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-12 sm:px-6 md:grid-cols-2 lg:px-8">
        {LOCAL_AREAS.map((area) => (
          <article
            key={area.slug}
            className="brand-panel flex flex-col p-6 transition hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(11,31,58,0.12)] sm:p-8"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-[#A87316]">
              Khu vực {area.name}
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1 mb-3">
              <Link href={`/khu-vuc/${area.slug}`} className="hover:text-[#123F73]">
                {area.heroHeading}
              </Link>
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
              {area.heroSummary}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
              <Link
                href={`/khu-vuc/${area.slug}`}
                className="brand-cta-blue rounded-xl px-5 py-2.5 text-sm"
              >
                Xem chi tiết {area.name}
              </Link>
              <a
                href={toTelHref(settings.phone)}
                className="brand-cta-gold rounded-xl px-4 py-2.5 text-sm"
              >
                Gọi {settings.phone}
              </a>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
