import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import RichContent from '@/components/RichContent';
import { LOCAL_AREAS } from '@/lib/areas';
import { getSiteUrl } from '@/lib/business';
import {
  getCourses,
  getExperienceBySlug,
  getExperiences,
  getSiteSettings,
} from '@/lib/db';
import { formatDateVi, toTelHref } from '@/lib/format';
import { buildMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getExperienceBySlug(slug, { publishedOnly: true });
  if (!article) {
    return buildMetadata({
      title: 'Không tìm thấy bài viết',
      description: 'Bài viết không tồn tại hoặc đang ở trạng thái nháp.',
      path: `/kinh-nghiem/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt,
    path: `/kinh-nghiem/${article.slug}`,
    image: article.coverImage,
    type: 'article',
  });
}

export default async function ExperienceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, allExperiences, courses, settings] = await Promise.all([
    getExperienceBySlug(slug, { publishedOnly: true }),
    getExperiences({ publishedOnly: true }),
    getCourses({ publishedOnly: true }),
    getSiteSettings(),
  ]);

  if (!article) {
    notFound();
  }

  const baseUrl = getSiteUrl();
  const relatedArticles = allExperiences.filter((e) => e.id !== article.id).slice(0, 3);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.seoDescription || article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    image: article.coverImage.startsWith('http')
      ? article.coverImage
      : `${baseUrl}${article.coverImage}`,
    author: {
      '@type': 'Person',
      name: settings.displayName,
    },
    mainEntityOfPage: `${baseUrl}/kinh-nghiem/${article.slug}`,
  };

  return (
    <div className="bg-slate-50">
      <JsonLd data={articleSchema} />

      <section className="site-page-hero px-4 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl space-y-4">
          <Breadcrumbs
            dark
            items={[
              { label: 'Trang chủ', href: '/' },
              { label: 'Kinh nghiệm', href: '/kinh-nghiem' },
              { label: article.title },
            ]}
          />
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-300">
            <span className="rounded-full border border-[#E8C568]/70 bg-[#FFF0B0] px-3 py-1 font-bold text-[#0B1F3A]">
              {article.category}
            </span>
            <time dateTime={article.publishedAt}>Đăng ngày {formatDateVi(article.publishedAt)}</time>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">{article.title}</h1>
          {article.excerpt && <p className="text-slate-300 text-base">{article.excerpt}</p>}
        </div>
      </section>

      <article className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <div className="brand-panel overflow-hidden">
          <img
            src={article.coverImage}
            alt={article.coverImageAlt || article.title}
            width={1200}
            height={675}
            className="w-full aspect-video object-cover"
          />
          <div className="p-6 sm:p-8">
            <RichContent html={article.content} />
          </div>
        </div>

        {/* CTA Box */}
        <div className="site-page-hero flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6 sm:p-8">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold">
              Cần giải đáp thêm về hồ sơ &amp; lịch học lái xe Đồng Nai?
            </h2>
            <p className="text-slate-300 text-sm mt-1">
              Liên hệ trực tiếp {settings.displayName} để được tư vấn rõ ràng cho khóa B, C1, C.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={toTelHref(settings.phone)}
              className="brand-cta-gold rounded-xl px-5 py-2.5 text-sm"
            >
              Gọi {settings.phone}
            </a>
            {settings.zaloUrl && (
              <a
                href={settings.zaloUrl}
                target="_blank"
                rel="noreferrer"
                className="brand-cta-blue rounded-xl px-5 py-2.5 text-sm"
              >
                Nhắn Zalo
              </a>
            )}
          </div>
        </div>

        {/* Internal linking: Courses & Areas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="brand-panel space-y-3 p-6">
            <h2 className="text-base font-extrabold text-[#0B1F3A]">Khóa Học Đang Tư Vấn</h2>
            <ul className="space-y-2 text-sm">
              {courses.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/khoa-hoc/${c.slug}`}
                    className="font-semibold text-[#123F73] hover:underline"
                  >
                    → {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="brand-panel space-y-3 p-6">
            <h2 className="text-base font-extrabold text-[#0B1F3A]">Khu Vực Phục Vụ</h2>
            <div className="flex flex-wrap gap-2">
              {LOCAL_AREAS.map((area) => (
                <Link
                  key={area.slug}
                  href={`/khu-vuc/${area.slug}`}
                  className="rounded-full border border-slate-200 bg-[#F7F8FA] px-3 py-1.5 text-xs font-bold text-[#123F73] transition hover:border-[#123F73] hover:bg-[#123F73] hover:text-white"
                >
                  {area.shortTitle}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {relatedArticles.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-[#0B1F3A]">Bài Viết Kinh Nghiệm Khác</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {relatedArticles.map((post) => (
                <Link
                  key={post.id}
                  href={`/kinh-nghiem/${post.slug}`}
                  className="brand-panel flex flex-col rounded-xl p-4 transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span className="mb-1 text-xs font-semibold text-[#123F73]">{post.category}</span>
                  <h3 className="font-bold text-slate-900 text-sm mb-1.5">{post.title}</h3>
                  <span className="text-xs text-slate-500 mt-auto">
                    {formatDateVi(post.publishedAt)}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
