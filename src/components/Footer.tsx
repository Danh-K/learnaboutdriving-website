'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { TRAINING_PARTNER } from '@/lib/business';
import { toTelHref } from '@/lib/format';
import type { SiteSettings } from '@/types';

export default function Footer({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  if (pathname.startsWith('/admin')) return null;

  return (
    <footer className="border-t border-white/10 bg-[#07172c] pb-24 text-slate-300 md:pb-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4 md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl border border-white/15 bg-white p-0.5">
              <img
                src="/images/logo.jpg"
                alt="Logo đơn vị đào tạo liên kết Hải Vân"
                width={48}
                height={48}
                className="h-full w-full object-contain"
                style={{ clipPath: 'inset(0 0 10% 0)' }}
              />
            </span>
            <h2 className="text-lg font-extrabold text-white">{settings.displayName}</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-300">
            Thầy Trân Đặng tư vấn và tiếp nhận học viên tìm hiểu các hạng B, C1, C; đồng thời kết nối học viên với {TRAINING_PARTNER.name} để được hướng dẫn thông tin đào tạo.
          </p>
          <div className="space-y-2.5 pt-1 text-sm leading-6">
            <p>
              <span className="text-slate-400">Điện thoại tư vấn:</span>{' '}
              <a
                href={toTelHref(settings.phone)}
                className="font-bold text-[#E8C568] hover:underline"
              >
                {settings.phone}
              </a>
            </p>
            {settings.address && (
              <p>
                <span className="text-slate-400">Địa chỉ liên hệ của thầy:</span> {settings.address}
              </p>
            )}
            <p>
              <span className="text-slate-400">Khu vực phục vụ:</span> {settings.serviceAreas}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 pt-2">
            <a
              href={toTelHref(settings.phone)}
              className="rounded-full bg-gradient-to-br from-[#FFF0B0] via-[#E8C568] to-[#A87316] px-4 py-2.5 text-xs font-extrabold text-[#0B1F3A] shadow-[0_6px_18px_rgba(232,197,104,0.16)] transition hover:brightness-105 sm:text-sm"
            >
              Gọi ngay {settings.phone}
            </a>
            {settings.zaloUrl && (
              <a
                href={settings.zaloUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#123F73] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#1b548f] sm:text-sm"
              >
                Chat Zalo
              </a>
            )}
            {settings.facebookUrl && (
              <a
                href={settings.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/15 sm:text-sm"
              >
                Facebook
              </a>
            )}
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-white">
            Thông tin
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/khoa-hoc" className="hover:text-white transition">
                Tất cả khóa học (B, C1, C)
              </Link>
            </li>
            <li>
              <Link href="/#faq" className="transition hover:text-white">Câu hỏi thường gặp</Link>
            </li>
            <li>
              <Link href="/gioi-thieu" className="hover:text-white transition">
                Giới thiệu Trân Đặng
              </Link>
            </li>
            <li>
              <Link href="/lien-he" className="hover:text-white transition">
                Liên hệ đăng ký hồ sơ
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-white">
            Khu vực phục vụ
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/khu-vuc/bien-hoa" className="hover:text-white transition">
                Học lái xe Biên Hòa
              </Link>
            </li>
            <li>
              <Link href="/khu-vuc/long-thanh" className="hover:text-white transition">
                Học lái xe Long Thành
              </Link>
            </li>
            <li>
              <Link href="/khu-vuc/nhon-trach" className="hover:text-white transition">
                Học lái xe Nhơn Trạch
              </Link>
            </li>
            <li>
              <Link href="/khu-vuc/dong-nai" className="hover:text-white transition">
                Dạy lái xe Đồng Nai
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-5 text-center text-xs leading-6 text-slate-400">
        © {new Date().getFullYear()} {settings.displayName} • Tư vấn, tiếp nhận và kết nối học viên tại Đồng Nai.
      </div>
    </footer>
  );
}
