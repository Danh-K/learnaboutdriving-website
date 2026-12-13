import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { getCourseBanner, TRAINING_PARTNER } from '@/lib/business';
import { getCourses, getSiteSettings } from '@/lib/db';
import { buildMetadata } from '@/lib/seo';
import type { LicenseClass } from '@/types';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const settings = await getSiteSettings();
  return buildMetadata({
    title: `Khóa Học Lái Xe Ô Tô & Xe Tải B, C1, C Đồng Nai | ${settings.displayName}`,
    description: `Danh sách khóa học bằng lái xe hạng B, C1, C tại Biên Hòa, Long Thành, Nhơn Trạch, Đồng Nai. Tư vấn trực tiếp cùng Trân Đặng (${settings.phone}), đào tạo liên kết ${TRAINING_PARTNER.name}.`,
    path: '/khoa-hoc',
  });
}

const CLASS_FILTERS: { label: string; value: 'ALL' | LicenseClass }[] = [
  { label: 'Tất cả hạng bằng', value: 'ALL' },
  { label: 'Hạng B', value: 'B' },
  { label: 'Hạng C1', value: 'C1' },
  { label: 'Hạng C', value: 'C' },
];

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ hang?: string }>;
}) {
  const params = await searchParams;
  const activeClass = (['B', 'C1', 'C'].includes((params.hang ?? '').toUpperCase())
    ? (params.hang ?? '').toUpperCase()
    : 'ALL') as 'ALL' | LicenseClass;

  const [settings, allCourses] = await Promise.all([
    getSiteSettings(),
    getCourses({ publishedOnly: true }),
  ]);

  const courses =
    activeClass === 'ALL'
      ? allCourses
      : allCourses.filter((c) => c.licenseClass === activeClass);

  return (
    <div className="bg-slate-50">
      <section className="site-page-hero px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-4">
          <Breadcrumbs
            dark
            items={[{ label: 'Trang chủ', href: '/' }, { label: 'Khóa học lái xe' }]}
          />
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            Khóa Học Lái Xe Ô Tô &amp; Xe Tải (Hạng B, C1, C)
          </h1>
          <p className="text-slate-300 max-w-3xl text-base">
            Tư vấn đăng ký và chuẩn bị hồ sơ cho học viên tại Biên Hòa, Long Thành, Nhơn Trạch –
            Đồng Nai. Chương trình đào tạo được thực hiện cùng đơn vị liên kết{' '}
            <strong>{TRAINING_PARTNER.name}</strong>.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CLASS_FILTERS.map((item) => {
              const isActive = activeClass === item.value;
              const href = item.value === 'ALL' ? '/khoa-hoc' : `/khoa-hoc?hang=${item.value}`;
              return (
                <Link
                  key={item.value}
                  href={href}
                  className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
                    isActive
                      ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-[#123F73] hover:text-[#123F73]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <a
            href="/lien-he"
            className="text-sm font-bold text-[#8A5E13] hover:underline"
          >
            Cần tư vấn nhanh? Liên hệ →
          </a>
        </div>

        {courses.length === 0 ? (
          <div className="brand-panel space-y-3 p-10 text-center">
            <p className="text-slate-700 font-semibold">
              Hiện chưa có khóa học thuộc bộ lọc này đang hiển thị.
            </p>
            <Link
              href="/khoa-hoc"
              className="brand-cta-blue inline-block rounded-xl px-5 py-2.5 text-sm"
            >
              Xem tất cả khóa học
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {courses.map((course) => (
              <article
                key={course.id}
                className="brand-panel flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(11,31,58,0.12)]"
              >
                <Link href={`/khoa-hoc/${course.slug}`} className="block aspect-square bg-[#0B1F3A]">
                  <img
                    src={getCourseBanner(course)}
                    alt={course.coverImageAlt || course.title}
                    width={2048}
                    height={2048}
                    className="h-full w-full object-contain"
                  />
                </Link>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="rounded-full border border-[#E8C568]/70 bg-[#FFF9E8] px-2.5 py-1 text-xs font-bold text-[#76520F]">
                      Hạng {course.licenseClass}
                    </span>
                    <span className="text-right text-xs font-semibold text-[#76520F]">
                      Liên hệ để nhận mức học phí được xác nhận
                    </span>
                  </div>
                  <h2 className="text-lg font-extrabold text-slate-900 mb-2">
                    <Link href={`/khoa-hoc/${course.slug}`} className="hover:text-[#123F73]">
                      {course.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-slate-600 line-clamp-3 flex-1 mb-4">
                    {course.shortDescription}
                  </p>
                  <div className="mt-auto grid grid-cols-2 gap-2 border-t border-slate-100 pt-4">
                    <Link
                      href={`/khoa-hoc/${course.slug}`}
                      className="brand-cta-blue inline-flex min-h-11 items-center justify-center rounded-xl px-3 text-center text-xs sm:text-sm"
                    >
                      Chi tiết hạng {course.licenseClass}
                    </Link>
                    <a
                      href="/lien-he"
                      className="brand-cta-gold inline-flex min-h-11 items-center justify-center rounded-xl px-3 text-center text-xs sm:text-sm"
                    >
                      Liên hệ
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
