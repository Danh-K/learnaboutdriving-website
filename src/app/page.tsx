import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { LOCAL_AREAS } from '@/lib/areas';
import { getCourseBanner, getSiteUrl, TRAINING_PARTNER } from '@/lib/business';
import { getCourses, getSiteSettings } from '@/lib/db';
import { toTelHref } from '@/lib/format';
import { buildMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

const COURSE_OVERVIEW = [
  {
    licenseClass: 'B',
    title: 'Học lái xe hạng B',
    description: 'Tìm hiểu khóa học ô tô hạng B và trao đổi lựa chọn phù hợp với nhu cầu của bạn.',
    image: '/images/khoa-hoc-b.png',
  },
  {
    licenseClass: 'C1',
    title: 'Học lái xe hạng C1',
    description: 'Nhận tư vấn thông tin khóa học xe tải hạng C1 và các bước đăng ký ban đầu.',
    image: '/images/khoa-hoc-c1.png',
  },
  {
    licenseClass: 'C',
    title: 'Học lái xe hạng C',
    description: 'Trao đổi cùng thầy Trân để tìm hiểu khóa học xe tải hạng C.',
    image: '/images/khoa-hoc-c.png',
  },
] as const;

const REGISTRATION_STEPS = [
  {
    number: '01',
    title: 'Liên hệ thầy Trân',
    description: 'Gọi điện để trao đổi trực tiếp về nhu cầu học lái xe của bạn.',
  },
  {
    number: '02',
    title: 'Trao đổi nhu cầu & hồ sơ',
    description: 'Cùng tìm hiểu hạng bằng quan tâm và thông tin hồ sơ ban đầu.',
  },
  {
    number: '03',
    title: 'Nhận thông tin lịch phù hợp',
    description: 'Hỏi lịch hiện tại để xem thông tin nào phù hợp với kế hoạch của bạn.',
  },
  {
    number: '04',
    title: 'Kết nối đơn vị đào tạo',
    description: `Thầy Trân hướng dẫn kết nối với ${TRAINING_PARTNER.name} để tìm hiểu thông tin đào tạo.`,
  },
] as const;

const HOME_FAQS = [
  {
    question: 'Tôi sẽ trao đổi với ai khi cần tư vấn học lái xe?',
    answer:
      'Bạn liên hệ trực tiếp thầy Trân Đặng qua số 0908 818 330. Thầy là giáo viên lái xe, tư vấn và tiếp nhận học viên, đồng thời hỗ trợ kết nối với Trung tâm Sát hạch Lái xe Hải Vân.',
  },
  {
    question: 'Hiện thầy Trân tư vấn những hạng bằng nào?',
    answer: 'Thầy đang tư vấn các hạng B, C1 và C. Bạn có thể gọi để trao đổi hạng bằng phù hợp với nhu cầu.',
  },
  {
    question: 'Thầy tiếp nhận nhu cầu ở những khu vực nào?',
    answer: 'Thầy tiếp nhận nhu cầu học viên tại Biên Hòa, Long Thành và Nhơn Trạch, Đồng Nai.',
  },
  {
    question: 'Làm sao để hỏi học phí và lịch học hiện tại?',
    answer:
      'Học phí và lịch học có thể thay đổi theo thông tin khóa học. Hãy gọi thầy Trân để nhận mức học phí được xác nhận và hỏi lịch hiện tại.',
  },
  {
    question: 'Chưa từng lái xe thì có thể bắt đầu học được không?',
    answer:
      'Được. Bạn có thể bắt đầu từ những thao tác cơ bản và được hướng dẫn lộ trình học phù hợp trước khi thực hành sa hình, đường trường.',
  },
  {
    question: 'Tôi cần chuẩn bị giấy tờ gì để đăng ký?',
    answer:
      'Thông thường cần căn cước công dân và giấy khám sức khỏe dành cho người lái xe. Thầy Trân sẽ hướng dẫn hồ sơ cụ thể theo hạng bằng và quy định tại thời điểm đăng ký.',
  },
  {
    question: 'Nên chọn học bằng B, C1 hay C?',
    answer:
      'Hạng B phù hợp nhu cầu lái ô tô phổ thông; C1 dành cho nhu cầu lái xe tải đến 7.500 kg; hạng C phù hợp xe tải nặng hơn. Hãy trao đổi loại xe bạn cần lái để được gợi ý chính xác.',
  },
  {
    question: 'Lịch học có phù hợp với người đi làm không?',
    answer:
      'Lịch cụ thể tùy khóa đào tạo và kế hoạch của đơn vị liên kết. Bạn có thể trao đổi trước về thời gian rảnh để được kiểm tra lịch hiện có.',
  },
] as const;

export async function generateMetadata() {
  const settings = await getSiteSettings();
  return buildMetadata({
    title: `${settings.displayName} | Tư vấn học lái xe B, C1, C tại Đồng Nai`,
    description:
      'Thầy Trân Đặng tư vấn và tiếp nhận học viên học lái xe ô tô, xe tải hạng B, C1, C tại Biên Hòa, Long Thành, Nhơn Trạch. Kết nối với Trung tâm Sát hạch Lái xe Hải Vân.',
    path: '/',
    image: '/images/khoa-hoc-b.png',
  });
}

export default async function HomePage() {
  const [settings, courses] = await Promise.all([getSiteSettings(), getCourses({ publishedOnly: true })]);
  const baseUrl = getSiteUrl();

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: settings.displayName,
    description:
      'Tư vấn và tiếp nhận học viên học lái xe hạng B, C1, C tại Biên Hòa, Long Thành, Nhơn Trạch, Đồng Nai.',
    url: baseUrl,
    telephone: settings.phone,
    areaServed: ['Biên Hòa', 'Long Thành', 'Nhơn Trạch', 'Đồng Nai'],
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  return (
    <>
      <JsonLd data={[localBusinessSchema, faqSchema]} />

      <section className="relative isolate overflow-hidden bg-[#0B1F3A] text-white">
        <div className="hero-grid absolute inset-0 -z-10 opacity-30" aria-hidden="true" />
        <div className="absolute -right-36 -top-44 -z-10 h-[34rem] w-[34rem] rounded-full border border-[#E8C568]/15" aria-hidden="true" />
        <div className="absolute -right-16 -top-24 -z-10 h-[26rem] w-[26rem] rounded-full border border-[#E8C568]/20" aria-hidden="true" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-20 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:py-24">
          <div className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E8C568]/30 bg-white/[0.06] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.17em] text-[#FFF0B0] sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E8C568] shadow-[0_0_10px_rgba(232,197,104,0.8)]" />
              Tư vấn &amp; tiếp nhận học viên tại Đồng Nai
            </div>
            <h1 className="max-w-3xl text-[2.65rem] font-semibold leading-[1.12] tracking-[-0.045em] sm:text-6xl lg:text-[4.25rem]">
              Học lái xe
              <span className="mt-1 block bg-gradient-to-r from-[#FFF0B0] via-[#E8C568] to-[#C28A2C] bg-clip-text text-transparent">
                ô tô &amp; xe tải
              </span>
              <span className="mt-3 block text-[1rem] font-medium tracking-normal text-white/70 sm:text-xl">
                tại Biên Hòa, Long Thành, Nhơn Trạch
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-[15px] leading-7 text-slate-300 sm:text-base sm:leading-8">
              Thầy Trân Đặng tư vấn, tiếp nhận học viên các hạng B, C1, C và hỗ trợ kết nối với
              Trung tâm Sát hạch Lái xe Hải Vân.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="/lien-he"
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#FFF0B0] via-[#E8C568] to-[#A87316] px-7 text-sm font-extrabold text-[#0B1F3A] shadow-[0_10px_30px_rgba(168,115,22,0.23)] transition hover:-translate-y-0.5 hover:brightness-105 sm:text-base"
              >
                <span aria-hidden="true">☎</span>
                Gọi tư vấn {settings.phone}
              </a>
              <a
                href="#khoa-hoc"
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] px-7 text-sm font-bold text-white transition hover:border-white/40 hover:bg-white/10 sm:text-base"
              >
                Tìm hiểu khóa học
                <span aria-hidden="true" className="ml-2 text-[#E8C568]">↓</span>
              </a>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-slate-300 sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <span className="text-[#E8C568]" aria-hidden="true">✦</span> Tư vấn trực tiếp cùng thầy Trân
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-[#E8C568]" aria-hidden="true">✦</span> Kết nối đào tạo Hải Vân
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[34rem]">
            <div className="absolute -inset-4 rounded-[2rem] border border-[#E8C568]/15 sm:-inset-6" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[1.65rem] border border-white/15 bg-gradient-to-br from-[#123F73] to-[#0B1F3A] px-6 py-8 text-center shadow-[0_32px_90px_rgba(0,0,0,0.34)] sm:px-8 sm:py-10">
              <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full border border-[#E8C568]/15" aria-hidden="true" />
              <div className="absolute -left-20 bottom-0 h-56 w-56 rounded-full border border-white/10" aria-hidden="true" />
              <div className="relative mx-auto h-64 w-52 rounded-t-[8rem] rounded-b-[5rem] border border-[#E8C568]/70 bg-gradient-to-b from-[#E8C568]/20 to-white/5 p-2 shadow-[0_0_38px_rgba(232,197,104,0.18)] sm:h-72 sm:w-56">
                <img
                  src="/images/thay-tran-dang.jpg"
                  alt="Thầy Trân Đặng"
                  width={896}
                  height={1152}
                  className="h-full w-full rounded-t-[7.5rem] rounded-b-[4.5rem] border-2 border-[#0B1F3A] object-cover object-[50%_20%]"
                />
              </div>
              <div className="relative mt-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E8C568]">
                  Người tư vấn &amp; tiếp nhận học viên
                </p>
                <p className="mt-1 text-2xl font-bold text-white sm:text-3xl">Thầy Trân Đặng</p>
                <p className="mt-1 text-sm text-slate-300">Giáo viên lái xe • Tư vấn các hạng B, C1, C</p>
              </div>
              <div className="relative mx-auto mt-6 flex w-fit items-center gap-3 rounded-full border border-white/10 bg-white/[0.06] py-2 pl-2 pr-4 text-left">
                <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-white/20 bg-white">
                  <img src="/images/logo.jpg" alt="" width={40} height={40} className="h-full w-full object-contain" style={{ clipPath: 'inset(0 0 10% 0)' }} />
                </span>
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">Đơn vị đào tạo kết nối</span>
                  <span className="block text-sm font-bold text-white">{TRAINING_PARTNER.name}</span>
                </span>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-2 rounded-2xl border border-white/10 bg-[#102c4d]/95 px-4 py-3 shadow-xl backdrop-blur sm:-left-8 sm:px-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Tư vấn các hạng</p>
              <p className="mt-1 text-sm font-extrabold tracking-[0.2em] text-[#FFF0B0]">B <span className="text-white/35">/</span> C1 <span className="text-white/35">/</span> C</p>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E8C568]/50 to-transparent" aria-hidden="true" />
      </section>

      <section id="khoa-hoc" className="scroll-mt-24 bg-[#F7F8FA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#A87316]">Tìm hiểu khóa học</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0B1F3A] sm:text-4xl">
              Chọn hạng bằng bạn quan tâm
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
              Trao đổi trực tiếp để tìm hiểu thông tin khóa học, học phí và lịch hiện tại.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {COURSE_OVERVIEW.map((overview) => {
              const course = courses.find((item) => item.licenseClass === overview.licenseClass);
              return (
                <article
                  key={overview.licenseClass}
                  className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_12px_36px_rgba(11,31,58,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(11,31,58,0.11)]"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={course ? getCourseBanner(course) : overview.image}
                      alt={`Minh họa ${overview.title.toLowerCase()}`}
                      width={2048}
                      height={2048}
                      className="aspect-square w-full bg-[#0B1F3A] object-contain"
                    />
                    <span className="absolute left-4 top-4 rounded-full border border-[#FFF0B0]/40 bg-[#0B1F3A]/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#FFF0B0] shadow-lg">
                      Hạng {overview.licenseClass}
                    </span>
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg font-bold text-[#0B1F3A]">{overview.title}</h3>
                    <p className="mt-2 min-h-[3.5rem] text-sm leading-6 text-slate-600">
                      {overview.description}
                    </p>
                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                      <span className="text-xs font-semibold text-slate-500">Học phí: liên hệ để nhận xác nhận</span>
                      <a
                        href="/lien-he"
                        className="inline-flex shrink-0 items-center gap-1.5 text-sm font-extrabold text-[#123F73] transition hover:text-[#A87316]"
                        aria-label={`Liên hệ hỏi khóa hạng ${overview.licenseClass}`}
                      >
                        Liên hệ <span aria-hidden="true">→</span>
                      </a>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      {course ? (
                        <Link
                          href={`/khoa-hoc/${course.slug}`}
                          className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#123F73] px-3 text-center text-xs font-extrabold text-white shadow-sm transition hover:bg-[#0B1F3A] sm:text-sm"
                        >
                          Chi tiết hạng {overview.licenseClass}
                        </Link>
                      ) : (
                        <a
                          href={toTelHref(settings.phone)}
                          className="brand-cta-blue inline-flex min-h-11 items-center justify-center rounded-xl px-3 text-center text-xs sm:text-sm"
                        >
                          Hỏi khóa học
                        </a>
                      )}
                      <a
                        href="/lien-he"
                        className="brand-cta-gold inline-flex min-h-11 items-center justify-center rounded-xl px-3 text-center text-xs sm:text-sm"
                      >
                        Liên hệ
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-100 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#A87316]">Các bước đăng ký</p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-[#0B1F3A] sm:text-4xl">
                Bắt đầu từ một cuộc trao đổi rõ ràng
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                Thầy Trân giúp bạn tìm hiểu thông tin ban đầu và kết nối với đơn vị đào tạo Hải Vân.
              </p>
              <a
                href={toTelHref(settings.phone)}
                className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#123F73] hover:text-[#A87316]"
              >
                Gọi thầy Trân {settings.phone} <span aria-hidden="true">↗</span>
              </a>
            </div>
            <ol className="grid gap-3 sm:grid-cols-2">
              {REGISTRATION_STEPS.map((step) => (
                <li key={step.number} className="rounded-2xl border border-slate-200 bg-[#F7F8FA] p-5 sm:p-6">
                  <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-full border border-[#E8C568]/60 bg-[#FFF9E8] px-2 text-xs font-extrabold tracking-wider text-[#8A5E13]">
                    {step.number}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#0B1F3A]">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="khu-vuc" className="scroll-mt-24 bg-[#0B1F3A] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#E8C568]">Khu vực tiếp nhận nhu cầu</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Tư vấn tại Đồng Nai</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-300">
              Đang tìm hiểu khóa học ở khu vực khác? Gọi thầy Trân để trao đổi thêm.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {LOCAL_AREAS.filter((area) => area.slug !== 'dong-nai').map((area, index) => (
              <Link
                key={area.slug}
                href={`/khu-vuc/${area.slug}`}
                className="group rounded-2xl border border-white/10 bg-white/[0.045] p-5 transition hover:border-[#E8C568]/40 hover:bg-white/[0.08] sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                    Khu vực 0{index + 1}
                  </span>
                  <span className="text-lg text-[#E8C568] transition group-hover:translate-x-1" aria-hidden="true">↗</span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-white">{area.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Tìm hiểu thông tin tư vấn học lái xe tại {area.name}.
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 bg-[#F7F8FA] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16 lg:px-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#A87316]">Giải đáp trước khi đăng ký</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-[#0B1F3A] sm:text-4xl">
              Câu hỏi thường gặp
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Cần thêm thông tin về hạng bằng, học phí hoặc lịch hiện tại? Thầy Trân sẵn sàng trao đổi cùng bạn.
            </p>
            <a
              href={toTelHref(settings.phone)}
              className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0B1F3A] px-6 text-sm font-bold text-white transition hover:bg-[#123F73]"
            >
              Gọi {settings.phone}
            </a>
          </div>
          <div className="space-y-3">
            {HOME_FAQS.map((faq, index) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(11,31,58,0.035)] open:border-[#E8C568]/70 sm:px-6"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold leading-6 text-[#0B1F3A] marker:hidden sm:text-base">
                  <span>{faq.question}</span>
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#F7F8FA] text-base font-medium text-[#A87316] transition group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-3 pr-8 text-sm leading-7 text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="lien-he" className="scroll-mt-24 bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#123F73] to-[#0B1F3A] px-6 py-9 text-white shadow-[0_24px_70px_rgba(11,31,58,0.2)] sm:px-10 sm:py-12 lg:px-14">
          <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-[#E8C568]/20" aria-hidden="true" />
          <div className="absolute -right-5 -top-12 h-52 w-52 rounded-full border border-[#E8C568]/15" aria-hidden="true" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#E8C568]">Liên hệ thầy Trân Đặng</p>
              <h2 className="mt-3 max-w-2xl text-2xl font-semibold leading-tight sm:text-3xl">
                Cùng trao đổi về khóa học phù hợp với bạn
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
                Gọi để hỏi thông tin các hạng B, C1, C, mức học phí được xác nhận và lịch học hiện tại.
              </p>
            </div>
            <a
              href={toTelHref(settings.phone)}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#FFF0B0] via-[#E8C568] to-[#A87316] px-7 text-sm font-extrabold text-[#0B1F3A] shadow-[0_10px_28px_rgba(168,115,22,0.22)] transition hover:-translate-y-0.5 hover:brightness-105 sm:text-base"
            >
              <span aria-hidden="true">☎</span> Gọi {settings.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
