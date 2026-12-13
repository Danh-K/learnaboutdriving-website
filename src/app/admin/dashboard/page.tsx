import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import { isAdminAuthenticated } from '@/lib/auth';
import { getAdminStats } from '@/lib/db';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Tổng Quan Quản Trị | Trân Đặng',
  robots: { index: false, follow: false },
};

export default async function AdminDashboardPage() {
  if (!(await isAdminAuthenticated())) {
    redirect('/admin');
  }

  const stats = await getAdminStats();

  return (
    <AdminShell
      title="Tổng Quan"
      subtitle="Thống kê dữ liệu khóa học và bài viết kinh nghiệm thực tế trên hệ thống"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Khóa học lái xe
          </div>
          <div className="text-4xl font-extrabold text-slate-900">{stats.totalCourses}</div>
          <div className="text-sm text-slate-600">
            Đang hiển thị: <strong className="text-emerald-700">{stats.publishedCourses}</strong> •
            Đang ẩn: <strong>{stats.hiddenCourses}</strong>
          </div>
          <Link
            href="/admin/courses"
            className="inline-block pt-1 text-sm font-bold text-blue-700 hover:underline"
          >
            Quản lý khóa học →
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Bài viết kinh nghiệm
          </div>
          <div className="text-4xl font-extrabold text-slate-900">{stats.totalExperiences}</div>
          <div className="text-sm text-slate-600">
            Đã xuất bản:{' '}
            <strong className="text-emerald-700">{stats.publishedExperiences}</strong> • Nháp/Ẩn:{' '}
            <strong>{stats.draftExperiences}</strong>
          </div>
          <Link
            href="/admin/experiences"
            className="inline-block pt-1 text-sm font-bold text-blue-700 hover:underline"
          >
            Quản lý bài viết kinh nghiệm →
          </Link>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
        <h2 className="text-base font-extrabold text-slate-900">Thao Tác Nhanh</h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/courses"
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold"
          >
            Quản lý khóa học B, C1, C
          </Link>
          <Link
            href="/admin/experiences"
            className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-sm font-bold"
          >
            Viết bài kinh nghiệm mới
          </Link>
          <Link
            href="/admin/settings"
            className="px-4 py-2.5 rounded-xl border border-slate-300 hover:border-slate-900 text-slate-800 text-sm font-bold"
          >
            Cập nhật thông tin liên hệ
          </Link>
        </div>
      </div>
    </AdminShell>
  );
}
