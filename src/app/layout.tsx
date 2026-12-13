import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import FloatingActions from '@/components/FloatingActions';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { getSiteUrl } from '@/lib/business';
import { getSiteSettings } from '@/lib/db';
import './globals.css';

export const dynamic = 'force-dynamic';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const baseUrl = getSiteUrl();

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: `${settings.displayName} | Học Lái Xe Ô Tô & Xe Tải Đồng Nai`,
      template: `%s`,
    },
    description:
      'Học lái xe ô tô & xe tải hạng B, C1, C tại Biên Hòa, Long Thành, Nhơn Trạch, Đồng Nai. Trân Đặng trực tiếp tư vấn và tiếp nhận đăng ký, đơn vị đào tạo liên kết Hải Vân.',
    icons: {
      icon: '/images/logo.jpg',
      shortcut: '/images/logo.jpg',
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  return (
    <html lang="vi" className={plusJakartaSans.variable}>
      <body className={plusJakartaSans.className}>
        <Navbar settings={settings} />
        <main className="min-h-[75vh]">{children}</main>
        <Footer settings={settings} />
        <FloatingActions settings={settings} />
      </body>
    </html>
  );
}
