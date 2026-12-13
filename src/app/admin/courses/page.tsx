import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import CoursesManager from '@/components/admin/CoursesManager';
import { isAdminAuthenticated } from '@/lib/auth';
import { getCourses } from '@/lib/db';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Quản Lý Khóa Học | Trân Đặng Admin',
  robots: { index: false, follow: false },
};

export default async function AdminCoursesPage() {
  if (!(await isAdminAuthenticated())) {
    redirect('/admin');
  }

  const courses = await getCourses({ publishedOnly: false });

  return (
    <AdminShell
      title="Quản Lý Khóa Học"
      subtitle="Thêm, sửa, xóa và bật/tắt hiển thị các khóa học hạng B, C1, C"
    >
      <CoursesManager initialCourses={courses} />
    </AdminShell>
  );
}
