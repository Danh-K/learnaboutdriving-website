'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { toTelHref } from '@/lib/format';
import type { SiteSettings } from '@/types';

const NAV_ITEMS = [
  { href: '/#khoa-hoc', label: 'Khóa học' },
  { href: '/khu-vuc', label: 'Khu vực' },
  { href: '/#faq', label: 'Câu hỏi thường gặp' },
];

export default function Navbar({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (pathname.startsWith('/admin')) return null;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 shadow-[0_8px_24px_rgba(11,31,58,0.06)] backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0"
          onClick={() => setMobileOpen(false)}
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl border border-slate-200 bg-white p-0.5">
            <img
              src="/images/logo.jpg"
              alt="Logo đơn vị đào tạo liên kết Hải Vân"
              width={48}
              height={48}
              className="h-full w-full object-contain"
              style={{ clipPath: 'inset(0 0 10% 0)' }}
            />
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-extrabold tracking-tight text-[#0B1F3A] sm:text-base">
              {settings.displayName}
            </span>
            <span className="mt-1 block text-[10px] font-semibold tracking-[0.12em] text-slate-500 sm:text-[11px]">
              TƯ VẤN HỌC LÁI XE • ĐỒNG NAI
            </span>
          </div>
        </Link>

        <nav aria-label="Điều hướng chính" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = item.href === '/khu-vuc'
              ? pathname.startsWith(item.href)
              : item.href === '/#khoa-hoc' && pathname === '/khoa-hoc';
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
                  active
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-[#0B1F3A]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={toTelHref(settings.phone)}
            className="hidden items-center gap-2 rounded-full bg-[#0B1F3A] px-4 py-2.5 text-sm font-bold text-white shadow-[0_6px_18px_rgba(11,31,58,0.18)] transition hover:bg-[#123F73] sm:inline-flex"
          >
            <span aria-hidden="true" className="text-[#E8C568]">☎</span>
            <span>{settings.phone}</span>
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-lg font-bold text-[#0B1F3A] lg:hidden"
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Menu di động"
          className="space-y-1 border-t border-slate-200 bg-white px-4 py-3 shadow-lg lg:hidden"
        >
          {NAV_ITEMS.map((item) => {
            const active = item.href === '/khu-vuc' && pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-lg px-3.5 py-2.5 text-sm font-semibold ${
                  active ? 'bg-[#0B1F3A] text-white' : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-2 flex gap-2">
            <a
              href={toTelHref(settings.phone)}
              className="flex-1 rounded-xl bg-[#0B1F3A] py-3 text-center text-sm font-bold text-white"
            >
              Gọi {settings.phone}
            </a>
            {settings.zaloUrl && (
              <a
                href={settings.zaloUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 rounded-xl bg-[#123F73] py-3 text-center text-sm font-bold text-white"
              >
                Nhắn Zalo
              </a>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
