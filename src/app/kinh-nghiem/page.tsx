import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { getExperiences, getSiteSettings } from '@/lib/db';
import { formatDateVi, toTelHref } from '@/lib/format';
import { buildMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const settings = await getSiteSettings();
  return buildMetadata({
    title: `Kinh Nghiệm Học Lái Xe & Thi Sát Hạch Đồng Nai | ${settings.displayName}`,
    description:
      'Chia sẻ kinh nghiệm học lái xe ô tô, mẹo thi sa hình 11 bài, chuẩn bị hồ sơ và chạy đường trường thực tế cho học viên tại Biên Hòa, Long Thành, Nhơn Trạch.',
    path: '/kinh-nghiem',
  });
}

export default async function ExperiencesPage({
  searchParams,
}: {
  searchParams: Promise<{ 'danh-muc'?: string; q?: string }>;
}) {
  const params = await searchParams;
  const selectedCategory = (params['danh-muc'] ?? '').trim();
  const query = (params.q ?? '').trim().toLowerCase();

  const [settings, allExperiences] = await Promise.all([
    getSiteSettings(),
    getExperiences({ publishedOnly: true }),
  ]);

  const categories = Array.from(new Set(allExperiences.map((e) => e.category).filter(Boolean)));
  const filtered = allExperiences.filter((item) => {
    const matchCategory = !selectedCategory || item.category === selectedCategory;
    const matchQuery =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.excerpt.toLowerCase().includes(query);
    return matchCategory && matchQuery;
  });

  return (
    <div className="bg-slate-50">
      <section className="site-page-hero px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-4">
          <Breadcrumbs
            dark
            items={[{ label: 'Trang chủ', href: '/' }, { label: 'Kinh nghiệm lái xe' }]}
          />
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            Kinh Nghiệm Học Lái Xe &amp; Thi Sát Hạch
          </h1>
          <p className="text-slate-300 max-w-3xl text-base">
            Tổng hợp hướng dẫn hồ sơ, mẹo thi lý thuyết – mô phỏng – sa hình và kỹ năng chạy đường
            trường dành cho học viên tại Đồng Nai.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <Link
              href="/kinh-nghiem"
              className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
                !selectedCategory
                  ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-[#123F73] hover:text-[#123F73]'
              }`}
            >
              Tất cả bài viết
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat}
                href={`/kinh-nghiem?danh-muc=${encodeURIComponent(cat)}`}
                className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
                  selectedCategory === cat
                    ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-[#123F73] hover:text-[#123F73]'
                }`}
              >
                {cat}
              </Link>
            ))}
          </div>

          <form action="/kinh-nghiem" method="get" className="flex gap-2">
            {selectedCategory && (
              <input type="hidden" name="danh-muc" value={selectedCategory} />
            )}
            <input
              type="search"
              name="q"
              defaultValue={params.q ?? ''}
              placeholder="Tìm bài viết..."
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#E8C568]"
            />
            <button
              type="submit"
              className="brand-cta-blue rounded-xl px-4 py-2 text-sm"
            >
              Tìm
            </button>
          </form>
        </div>

        {filtered.length === 0 ? (
          <div className="brand-panel space-y-3 p-10 text-center">
            <p className="text-slate-700 font-semibold">Không tìm thấy bài viết phù hợp.</p>
            <Link
              href="/kinh-nghiem"
              className="brand-cta-blue inline-block rounded-xl px-5 py-2.5 text-sm"
            >
              Xem tất cả bài viết
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post) => (
              <article
                key={post.id}
                className="brand-panel flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(11,31,58,0.12)]"
              >
                <Link href={`/kinh-nghiem/${post.slug}`} className="block aspect-video bg-[#0B1F3A]">
                  <img
                    src={post.coverImage}
                    alt={post.coverImageAlt || post.title}
                    width={1200}
                    height={675}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span className="font-semibold text-[#123F73]">{post.category}</span>
                    <time dateTime={post.publishedAt}>{formatDateVi(post.publishedAt)}</time>
                  </div>
                  <h2 className="text-lg font-extrabold text-slate-900 mb-2">
                    <Link href={`/kinh-nghiem/${post.slug}`} className="hover:text-[#123F73]">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-slate-600 line-clamp-3 flex-1 mb-4">{post.excerpt}</p>
                  <Link
                    href={`/kinh-nghiem/${post.slug}`}
                    className="text-sm font-bold text-[#123F73] hover:underline"
                  >
                    Đọc chi tiết →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="site-page-hero flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6 sm:p-8">
          <div>
            <h2 className="text-xl font-extrabold">Cần tư vấn đăng ký học lái xe tại Đồng Nai?</h2>
            <p className="text-slate-300 text-sm mt-1">
              Gọi trực tiếp {settings.displayName} để được giải đáp hồ sơ và lịch học nhanh nhất.
            </p>
          </div>
          <div className="flex gap-3">
            <a
              href={toTelHref(settings.phone)}
              className="brand-cta-gold rounded-xl px-5 py-2.5 text-sm"
            >
              Gọi {settings.phone}
            </a>
            <Link
              href="/khoa-hoc"
              className="rounded-xl border border-white/20 bg-white/[0.06] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Xem khóa học
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
