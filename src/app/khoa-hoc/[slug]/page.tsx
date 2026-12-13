import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import RichContent from '@/components/RichContent';
import { LOCAL_AREAS } from '@/lib/areas';
import { getCourseBanner, getSiteUrl, TRAINING_PARTNER } from '@/lib/business';
import { getCourseBySlug, getExperiences, getSiteSettings } from '@/lib/db';
import { buildMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug, { publishedOnly: true });
  if (!course) {
    return buildMetadata({
      title: 'Không tìm thấy khóa học',
      description: 'Khóa học không tồn tại hoặc đang được tạm ẩn.',
      path: `/khoa-hoc/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: course.seoTitle || course.title,
    description: course.seoDescription || course.shortDescription,
    path: `/khoa-hoc/${course.slug}`,
    image: getCourseBanner(course),
  });
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [course, settings, experiences] = await Promise.all([
    getCourseBySlug(slug, { publishedOnly: true }),
    getSiteSettings(),
    getExperiences({ publishedOnly: true }),
  ]);

  if (!course) {
    notFound();
  }

  const baseUrl = getSiteUrl();
  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.seoDescription || course.shortDescription,
    url: `${baseUrl}/khoa-hoc/${course.slug}`,
    provider: {
      '@type': 'Organization',
      name: `${settings.displayName} (Liên kết đào tạo: ${TRAINING_PARTNER.name})`,
      telephone: settings.phone,
    },
  };

  const schemas: Record<string, unknown>[] = [courseSchema];
  if (course.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: course.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    });
  }

  return (
    <div className="bg-slate-50">
      <JsonLd data={schemas} />

      <section className="site-page-hero px-4 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl space-y-4">
          <Breadcrumbs
            dark
            items={[
              { label: 'Trang chủ', href: '/' },
              { label: 'Khóa học', href: '/khoa-hoc' },
              { label: course.title },
            ]}
          />
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-[#E8C568]/70 bg-[#FFF0B0] px-3 py-1 text-xs font-extrabold text-[#0B1F3A]">
              Hạng bằng {course.licenseClass}
            </span>
            <span className="text-xs sm:text-sm text-slate-300">
              {settings.displayName} • Đơn vị đào tạo liên kết {TRAINING_PARTNER.name}
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">{course.title}</h1>
          <p className="text-slate-300 text-base max-w-3xl">{course.shortDescription}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-8 space-y-6">
          <div className="overflow-hidden rounded-2xl border border-[#dfe6ef] bg-[#0B1F3A] shadow-[0_12px_34px_rgba(11,31,58,0.08)]">
            <img
              src={getCourseBanner(course)}
              alt={course.coverImageAlt || course.title}
              width={2048}
              height={2048}
              className="mx-auto aspect-square max-h-[38rem] w-full max-w-[38rem] object-contain"
            />
          </div>

          {course.content && (
            <div className="brand-panel p-6 sm:p-8">
              <RichContent html={course.content} />
            </div>
          )}

          <div className="grid grid-cols-1 gap-5">
            {course.targetAudience && (
              <div className="brand-panel p-6">
                <h2 className="mb-2 text-lg font-extrabold text-[#0B1F3A]">Đối Tượng Phù Hợp</h2>
                <p className="text-sm sm:text-base text-slate-700 whitespace-pre-line">
                  {course.targetAudience}
                </p>
              </div>
            )}

            {course.requirements && (
              <div className="brand-panel p-6">
                <h2 className="mb-2 text-lg font-extrabold text-[#0B1F3A]">Điều Kiện Đăng Ký</h2>
                <p className="text-sm sm:text-base text-slate-700 whitespace-pre-line">
                  {course.requirements}
                </p>
              </div>
            )}

            {course.curriculum && (
              <div className="brand-panel p-6">
                <h2 className="mb-2 text-lg font-extrabold text-[#0B1F3A]">
                  Nội Dung Chương Trình Đào Tạo
                </h2>
                <p className="text-sm sm:text-base text-slate-700 whitespace-pre-line leading-relaxed">
                  {course.curriculum}
                </p>
              </div>
            )}

            {course.documentsRequired && (
              <div className="brand-panel p-6">
                <h2 className="mb-2 text-lg font-extrabold text-[#0B1F3A]">Hồ Sơ Cần Chuẩn Bị</h2>
                <p className="text-sm sm:text-base text-slate-700 whitespace-pre-line leading-relaxed">
                  {course.documentsRequired}
                </p>
              </div>
            )}
          </div>

          {course.faqs.length > 0 && (
            <div className="brand-panel space-y-3 p-6">
              <h2 className="text-lg font-extrabold text-[#0B1F3A]">Câu Hỏi Thường Gặp</h2>
              {course.faqs.map((faq, idx) => (
                <details
                  key={`${faq.question}-${idx}`}
                  className="brand-panel-muted p-4"
                >
                  <summary className="cursor-pointer text-sm font-bold text-[#0B1F3A] sm:text-base">
                    {faq.question}
                  </summary>
                  <p className="text-sm text-slate-600 mt-2">{faq.answer}</p>
                </details>
              ))}
            </div>
          )}

          {/* Internal linking to areas & experiences */}
          <div className="brand-panel space-y-4 p-6">
            <h2 className="text-lg font-extrabold text-[#0B1F3A]">
              Khu Vực &amp; Kinh Nghiệm Liên Quan
            </h2>
            <div className="flex flex-wrap gap-2">
              {LOCAL_AREAS.map((area) => (
                <Link
                  key={area.slug}
                  href={`/khu-vuc/${area.slug}`}
                  className="rounded-full border border-slate-200 bg-[#F7F8FA] px-3.5 py-1.5 text-xs font-bold text-[#123F73] transition hover:border-[#123F73] hover:bg-[#123F73] hover:text-white"
                >
                  {area.shortTitle}
                </Link>
              ))}
            </div>
            {experiences.length > 0 && (
              <ul className="space-y-2 pt-2 border-t border-slate-100 text-sm">
                {experiences.slice(0, 3).map((exp) => (
                  <li key={exp.id}>
                    <Link
                      href={`/kinh-nghiem/${exp.slug}`}
                      className="font-medium text-[#123F73] hover:underline"
                    >
                      • {exp.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="brand-panel sticky top-20 space-y-4 p-6">
            <h2 className="text-lg font-extrabold text-[#0B1F3A]">Thông Tin Khóa Học</h2>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-2 pb-2 border-b border-slate-100">
                <dt className="text-slate-500">Hạng bằng</dt>
                <dd className="font-bold text-slate-900">Hạng {course.licenseClass}</dd>
              </div>
              <div className="flex justify-between gap-2 pb-2 border-b border-slate-100">
                <dt className="text-slate-500">Học phí</dt>
                <dd className="text-right font-bold text-[#76520F]">
                  Liên hệ để nhận mức học phí được xác nhận
                </dd>
              </div>
              {course.duration && (
                <div className="pb-2 border-b border-slate-100">
                  <dt className="text-slate-500 mb-0.5">Thời gian học</dt>
                  <dd className="font-semibold text-slate-900">{course.duration}</dd>
                </div>
              )}
              <div>
                <dt className="text-slate-500 mb-0.5">Tiếp nhận &amp; đào tạo</dt>
                <dd className="text-slate-700 text-xs leading-relaxed">
                  Tư vấn &amp; nhận hồ sơ: <strong>{settings.displayName}</strong>. Đơn vị đào tạo
                  liên kết: <strong>{TRAINING_PARTNER.name}</strong>.
                </dd>
              </div>
            </dl>

            <div className="space-y-2.5 pt-2">
              <a
                href="/lien-he"
                className="brand-cta-gold block w-full rounded-xl py-3 text-center text-sm transition"
              >
                Liên hệ ngay
              </a>
              {settings.zaloUrl && (
                <a
                  href={settings.zaloUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="brand-cta-blue block w-full rounded-xl py-3 text-center text-sm transition"
                >
                  Nhắn Zalo nhận lịch &amp; học phí
                </a>
              )}
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
