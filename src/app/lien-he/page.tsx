import Breadcrumbs from '@/components/Breadcrumbs';
import ConsultationForm from '@/components/ConsultationForm';
import JsonLd from '@/components/JsonLd';
import { getSiteUrl, TRAINING_PARTNER } from '@/lib/business';
import { getSiteSettings } from '@/lib/db';
import { toTelHref } from '@/lib/format';
import { buildMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const settings = await getSiteSettings();
  return buildMetadata({
    title: `Liên Hệ ${settings.displayName} – ${settings.phone} | Tư Vấn Học Lái Xe Đồng Nai`,
    description: `Liên hệ trực tiếp ${settings.displayName} qua số điện thoại ${settings.phone} hoặc Zalo để đăng ký học lái xe hạng B, C1, C tại Biên Hòa, Long Thành, Nhơn Trạch, Đồng Nai.`,
    path: '/lien-he',
  });
}

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const baseUrl = getSiteUrl();

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `Liên hệ ${settings.displayName}`,
    url: `${baseUrl}/lien-he`,
    mainEntity: {
      '@type': 'LocalBusiness',
      name: settings.displayName,
      telephone: settings.phone,
      areaServed: settings.serviceAreas,
    },
  };

  return (
    <div className="bg-slate-50">
      <JsonLd data={contactSchema} />

      <section className="site-page-hero px-4 py-14 sm:py-20">
        <div className="relative mx-auto max-w-7xl space-y-5">
          <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border border-[#E8C568]/15" aria-hidden="true" />
          <Breadcrumbs
            dark
            items={[{ label: 'Trang chủ', href: '/' }, { label: 'Liên hệ' }]}
          />
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#E8C568]">
            Luôn sẵn sàng hỗ trợ bạn
          </p>
          <h1 className="text-3xl font-extrabold sm:text-5xl">
            Liên Hệ {settings.displayName}
          </h1>
          <p className="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Trao đổi trực tiếp về hạng bằng, hồ sơ, học phí và lịch học tại {settings.serviceAreas}.
            Thầy Trân sẽ giúp bạn tìm thông tin phù hợp trước khi đăng ký.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8 lg:px-8">
        <aside className="relative isolate overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#123F73] to-[#0B1F3A] p-6 text-white shadow-[0_24px_70px_rgba(11,31,58,0.18)] sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full border border-[#E8C568]/20" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-28 -left-20 -z-10 h-72 w-72 rounded-full border border-white/10" aria-hidden="true" />
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E8C568]/25 bg-white/[0.06] px-3 py-1.5 text-xs font-bold text-[#FFF0B0]">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            Tư vấn trực tiếp
          </div>
          <h2 className="text-2xl font-extrabold sm:text-3xl">Kết nối với thầy Trân</h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Chọn cách thuận tiện nhất để hỏi thông tin khóa học.
          </p>

          <div className="mt-7 space-y-3">
            <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#E8C568]/15 text-lg text-[#FFF0B0]" aria-hidden="true">☎</span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Người tư vấn</p>
                <p className="mt-0.5 font-bold text-white">{settings.displayName}</p>
                <a href={toTelHref(settings.phone)} className="mt-1 inline-block text-lg font-extrabold text-[#FFF0B0] hover:underline">
                  {settings.phone}
                </a>
              </div>
            </div>
            {settings.address && (
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-lg text-[#FFF0B0]" aria-hidden="true">⌖</span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Địa chỉ liên hệ</p>
                  <p className="mt-1 text-sm font-semibold leading-6 text-white">{settings.address}</p>
                </div>
              </div>
            )}
            <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-lg text-[#FFF0B0]" aria-hidden="true">◎</span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Khu vực hỗ trợ</p>
                <p className="mt-1 text-sm font-semibold leading-6 text-white">{settings.serviceAreas}</p>
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            <a href={toTelHref(settings.phone)} className="brand-cta-gold inline-flex min-h-12 items-center justify-center rounded-xl px-4 text-sm">
              Gọi {settings.phone}
            </a>
            {settings.zaloUrl && (
              <a href={settings.zaloUrl} target="_blank" rel="noreferrer" className="brand-cta-blue inline-flex min-h-12 items-center justify-center rounded-xl px-4 text-sm">
                Nhắn Zalo
              </a>
            )}
          </div>
          {settings.facebookUrl && (
            <a href={settings.facebookUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex w-full min-h-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] px-4 text-sm font-bold text-white transition hover:bg-white/10">
              Facebook Trân Đặng
            </a>
          )}
          <p className="mt-6 border-t border-white/10 pt-5 text-xs leading-5 text-slate-400">
            Đơn vị đào tạo liên kết: <span className="font-semibold text-slate-200">{TRAINING_PARTNER.name}</span>
          </p>
        </aside>

        <div className="self-start">
          <ConsultationForm settings={settings} heading="Để lại thông tin, thầy sẽ liên hệ" />
        </div>
      </section>
    </div>
  );
}
