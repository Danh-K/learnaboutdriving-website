import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import ConsultationForm from '@/components/ConsultationForm';
import JsonLd from '@/components/JsonLd';
import { getAreaBySlug, LOCAL_AREAS } from '@/lib/areas';
import { getCourseBanner, getSiteUrl, TRAINING_PARTNER } from '@/lib/business';
import { getCourses, getExperiences, getSiteSettings } from '@/lib/db';
import { toTelHref } from '@/lib/format';
import { buildMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) {
    return buildMetadata({
      title: 'Không tìm thấy khu vực',
      description: 'Khu vực bạn tìm kiếm không tồn tại.',
      path: `/khu-vuc/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: area.seoTitle,
    description: area.seoDescription,
    path: `/khu-vuc/${area.slug}`,
  });
}

export default async function LocalAreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) {
    notFound();
  }

  const [settings, courses, experiences] = await Promise.all([
    getSiteSettings(),
    getCourses({ publishedOnly: true }),
    getExperiences({ publishedOnly: true }),
  ]);

  const matchedCourses = courses.filter((c) =>
    area.courseAdvice.recommendedClasses.includes(c.licenseClass)
  );
  const otherAreas = LOCAL_AREAS.filter((a) => a.slug !== area.slug);
  const baseUrl = getSiteUrl();

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: area.heroHeading,
    description: area.seoDescription,
    url: `${baseUrl}/khu-vuc/${area.slug}`,
    areaServed: area.name,
    provider: {
      '@type': 'LocalBusiness',
      name: settings.displayName,
      telephone: settings.phone,
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: area.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  return (
    <div className="bg-slate-50">
      <JsonLd data={[serviceSchema, faqSchema]} />

      <section className="site-page-hero px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-4">
          <Breadcrumbs
            dark
            items={[
              { label: 'Trang chủ', href: '/' },
              { label: 'Khu vực phục vụ', href: '/khu-vuc' },
              { label: area.name },
            ]}
          />
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            {area.heroHeading}
          </h1>
          <p className="text-slate-200 text-base sm:text-lg max-w-3xl leading-relaxed">
            {area.heroSummary}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={toTelHref(settings.phone)}
              className="brand-cta-gold rounded-xl px-6 py-3 text-sm transition sm:text-base"
            >
              ☎ Gọi ngay {settings.phone}
            </a>
            {settings.zaloUrl && (
              <a
                href={settings.zaloUrl}
                target="_blank"
                rel="noreferrer"
                className="brand-cta-blue rounded-xl px-6 py-3 text-sm transition sm:text-base"
              >
                Nhắn Zalo Trân Đặng
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        {/* Local context & course advice */}
        <div className="brand-panel space-y-4 p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-[#0B1F3A] sm:text-2xl">
            {area.courseAdvice.title}
          </h2>
          <p className="text-slate-700 leading-relaxed">{area.courseAdvice.description}</p>
          <div className="brand-panel-muted p-4 text-sm text-slate-700">
            <strong>Đối tượng học viên tiêu biểu tại {area.name}:</strong> {area.audienceFocus}
          </div>
          <p className="text-xs sm:text-sm text-slate-500">
            Lưu ý minh bạch: <strong>{settings.displayName}</strong> là người trực tiếp tư vấn và
            tiếp nhận đăng ký học viên; đơn vị đào tạo liên kết là{' '}
            <strong>{TRAINING_PARTNER.name}</strong>.
          </p>
        </div>

        {/* Highlights tailored to this area */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {area.localHighlights.map((item) => (
            <div
              key={item.title}
              className="brand-panel p-6"
            >
              <h3 className="mb-2 text-base font-extrabold text-[#0B1F3A]">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Courses available */}
        <div className="space-y-4">
          <h2 className="text-xl font-extrabold text-[#0B1F3A] sm:text-2xl">
            Các Khóa Học Phù Hợp Tại {area.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {matchedCourses.map((course) => (
              <div
                key={course.id}
                className="brand-panel flex flex-col overflow-hidden"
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
                <div className="flex flex-1 flex-col p-5">
                  <span className="mb-2 self-start rounded-full border border-[#E8C568]/70 bg-[#FFF9E8] px-2.5 py-1 text-xs font-bold text-[#76520F]">
                    Hạng {course.licenseClass}
                  </span>
                  <h3 className="mb-2 text-base font-extrabold text-[#0B1F3A]">
                  <Link href={`/khoa-hoc/${course.slug}`} className="hover:text-[#123F73]">
                    {course.title}
                  </Link>
                  </h3>
                  <p className="mb-3 flex-1 text-sm text-slate-600">{course.shortDescription}</p>
                  <div className="mb-3 text-xs font-semibold text-[#76520F]">
                    Liên hệ để nhận mức học phí được xác nhận
                  </div>
                  <Link
                    href={`/khoa-hoc/${course.slug}`}
                    className="brand-cta-blue inline-flex min-h-11 items-center justify-center rounded-xl px-3 text-center text-sm"
                  >
                    Chi tiết hạng {course.licenseClass}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Steps & FAQ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="brand-panel space-y-3 p-6">
            <h2 className="text-lg font-extrabold text-[#0B1F3A]">
              Quy Trình Đăng Ký Tại {area.name}
            </h2>
            <ol className="list-decimal pl-5 space-y-2.5 text-sm text-slate-700">
              {area.registrationSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="brand-panel space-y-3 p-6">
            <h2 className="text-lg font-extrabold text-[#0B1F3A]">
              Hỏi Đáp Học Lái Xe {area.name}
            </h2>
            {area.faqs.map((faq) => (
              <details
                key={faq.question}
                className="brand-panel-muted p-4"
              >
                <summary className="cursor-pointer text-sm font-bold text-[#0B1F3A]">
                  {faq.question}
                </summary>
                <p className="text-sm text-slate-600 mt-2">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>

        {/* Consultation form */}
        <ConsultationForm
          settings={settings}
          defaultArea={area.name}
          heading={`Đăng ký tư vấn học lái xe tại ${area.name}`}
        />

        {/* Internal links to other areas and articles */}
        <div className="brand-panel grid grid-cols-1 gap-6 p-6 md:grid-cols-2">
          <div>
            <h3 className="font-extrabold text-slate-900 text-base mb-3">
              Khu Vực Phục Vụ Khác Tại Đồng Nai
            </h3>
            <div className="flex flex-wrap gap-2">
              {otherAreas.map((other) => (
                <Link
                  key={other.slug}
                  href={`/khu-vuc/${other.slug}`}
                  className="rounded-full border border-slate-200 bg-[#F7F8FA] px-3.5 py-2 text-xs font-bold text-[#123F73] transition hover:border-[#123F73] hover:bg-[#123F73] hover:text-white"
                >
                  {other.shortTitle}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-extrabold text-slate-900 text-base mb-3">
              Kinh Nghiệm Học &amp; Thi Hữu Ích
            </h3>
            <ul className="space-y-1.5 text-sm">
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
          </div>
        </div>
      </section>
    </div>
  );
}
