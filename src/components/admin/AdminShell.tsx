'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';

const SIDEBAR_LINKS = [
  { href: '/admin/dashboard', label: 'Tổng quan' },
  { href: '/admin/courses', label: 'Khóa học' },
  { href: '/admin/experiences', label: 'Kinh nghiệm' },
  { href: '/admin/settings', label: 'Cài đặt' },
];

export default function AdminShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
    } finally {
      router.push('/admin');
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-slate-950 text-slate-200 flex flex-col shrink-0">
        <div className="p-5 border-b border-slate-800 flex items-center justify-between md:block">
          <div className="flex items-center gap-2.5">
            <img
              src="/images/logo-trandang.svg"
              alt="Trân Đặng"
              width={36}
              height={36}
              className="w-9 h-9 rounded-lg"
            />
            <div>
              <div className="font-extrabold text-white text-sm">Trân Đặng Admin</div>
              <div className="text-[11px] text-slate-400">Quản trị nội dung</div>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="md:hidden px-3 py-1.5 rounded-lg bg-slate-800 text-xs font-bold text-white"
          >
            {loggingOut ? '...' : 'Đăng xuất'}
          </button>
        </div>

        <nav
          aria-label="Menu quản trị"
          className="p-3 flex md:flex-col gap-1.5 overflow-x-auto"
        >
          {SIDEBAR_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition ${
                  active
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex flex-col gap-2 p-4 mt-auto border-t border-slate-800">
          <Link
            href="/"
            target="_blank"
            className="w-full text-center py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition"
          >
            Xem website công khai ↗
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full py-2 rounded-xl bg-red-600/20 hover:bg-red-600/30 border border-red-500/30 text-red-200 text-xs font-bold transition"
          >
            {loggingOut ? 'Đang đăng xuất...' : 'Đăng xuất'}
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <header className="bg-white border-b border-slate-200 px-5 sm:px-8 py-4">
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">{title}</h1>
          {subtitle && <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{subtitle}</p>}
        </header>
        <div className="p-5 sm:p-8 max-w-6xl">{children}</div>
      </div>
    </div>
  );
}
