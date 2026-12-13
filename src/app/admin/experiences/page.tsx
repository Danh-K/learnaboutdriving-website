import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import ExperiencesManager from '@/components/admin/ExperiencesManager';
import { isAdminAuthenticated } from '@/lib/auth';
import { getExperiences } from '@/lib/db';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Quản Lý Kinh Nghiệm | Trân Đặng Admin',
  robots: { index: false, follow: false },
};

export default async function AdminExperiencesPage() {
  if (!(await isAdminAuthenticated())) {
    redirect('/admin');
  }

  const experiences = await getExperiences({ publishedOnly: false });

  return (
    <AdminShell
      title="Quản Lý Kinh Nghiệm"
      subtitle="Đăng tải, chỉnh sửa và xuất bản bài chia sẻ kinh nghiệm học & thi lái xe"
    >
      <ExperiencesManager initialExperiences={experiences} />
    </AdminShell>
  );
}
