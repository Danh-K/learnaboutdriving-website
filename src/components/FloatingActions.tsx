'use client';

import { usePathname } from 'next/navigation';
import { toTelHref } from '@/lib/format';
import type { SiteSettings } from '@/types';

export default function FloatingActions({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  if (pathname.startsWith('/admin')) return null;

  return (
    <>
      {/* Mobile sticky bottom CTA bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex items-center gap-2.5 border-t border-slate-200 bg-white/95 px-3 py-2.5 shadow-[0_-4px_20px_rgba(11,31,58,0.12)] backdrop-blur md:hidden">
        <a
          href={toTelHref(settings.phone)}
          className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-br from-[#FFF0B0] via-[#E8C568] to-[#A87316] py-3 text-sm font-extrabold text-[#0B1F3A] shadow-[0_4px_14px_rgba(168,115,22,0.2)]"
        >
          <span aria-hidden="true">☎</span>
          <span>Gọi {settings.phone}</span>
        </a>
        {settings.zaloUrl && (
          <a
            href={settings.zaloUrl}
            target="_blank"
            rel="noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-[#123F73] py-3 text-sm font-extrabold text-white shadow-sm"
          >
            <span>Nhắn Zalo</span>
          </a>
        )}
      </div>

      {/* Desktop floating quick contact buttons */}
      <div className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-2.5 md:flex">
        <a
          href={toTelHref(settings.phone)}
          aria-label={`Gọi tư vấn ${settings.phone}`}
          className="flex items-center gap-2.5 rounded-full bg-gradient-to-br from-[#FFF0B0] via-[#E8C568] to-[#A87316] py-2.5 pl-3.5 pr-4 text-sm font-extrabold text-[#0B1F3A] shadow-[0_8px_24px_rgba(168,115,22,0.24)] transition hover:-translate-y-0.5 hover:brightness-105"
        >
          <span className="w-7 h-7 rounded-full bg-slate-950 text-amber-400 flex items-center justify-center text-xs">
            ☎
          </span>
          <span>Gọi {settings.phone}</span>
        </a>
        {settings.zaloUrl && (
          <a
            href={settings.zaloUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Nhắn Zalo Trân Đặng"
            className="flex items-center gap-2.5 rounded-full bg-[#123F73] py-2.5 pl-3.5 pr-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#1b548f]"
          >
            <span className="w-7 h-7 rounded-full bg-white text-blue-700 flex items-center justify-center text-[10px] font-extrabold">
              Zalo
            </span>
            <span>Tư vấn qua Zalo</span>
          </a>
        )}
      </div>
    </>
  );
}
