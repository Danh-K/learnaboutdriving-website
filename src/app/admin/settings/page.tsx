import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import SettingsManager from '@/components/admin/SettingsManager';
import { isAdminAuthenticated } from '@/lib/auth';
import { getSiteSettings } from '@/lib/db';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Cài Đặt Liên Hệ | Trân Đặng Admin',
  robots: { index: false, follow: false },
};

export default async function AdminSettingsPage() {
  if (!(await isAdminAuthenticated())) {
    redirect('/admin');
  }

  const settings = await getSiteSettings();

  return (
    <AdminShell
      title="Thông Tin Liên Hệ"
      subtitle="Chỉnh sửa tên hiển thị, số điện thoại, địa chỉ liên hệ, khu vực phục vụ, Facebook và Zalo"
    >
      <SettingsManager initialSettings={settings} />
    </AdminShell>
  );
}
