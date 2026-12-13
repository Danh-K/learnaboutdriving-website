'use client';

import { useMemo, useState } from 'react';
import ConfirmModal from '@/components/admin/ConfirmModal';
import RichTextEditor from '@/components/admin/RichTextEditor';
import { slugify } from '@/lib/format';
import type { Course, CourseFaq, LicenseClass } from '@/types';

interface CoursesManagerProps {
  initialCourses: Course[];
}

const PAGE_SIZE = 10;

interface CourseFormState {
  title: string;
  slug: string;
  licenseClass: LicenseClass;
  coverImage: string;
  coverImageAlt: string;
  shortDescription: string;
  content: string;
  targetAudience: string;
  requirements: string;
  curriculum: string;
  documentsRequired: string;
  duration: string;
  tuitionFee: string;
  faqs: CourseFaq[];
  seoTitle: string;
  seoDescription: string;
  isPublished: boolean;
  sortOrder: number;
}

function emptyCourseForm(): CourseFormState {
  return {
    title: '',
    slug: '',
    licenseClass: 'B',
    coverImage: '/images/course-b.svg',
    coverImageAlt: '',
    shortDescription: '',
    content: '',
    targetAudience: '',
    requirements: '',
    curriculum: '',
    documentsRequired: '',
    duration: '',
    tuitionFee: '',
    faqs: [],
    seoTitle: '',
    seoDescription: '',
    isPublished: true,
    sortOrder: 10,
  };
}

export default function CoursesManager({ initialCourses }: CoursesManagerProps) {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'hidden'>('all');
  const [classFilter, setClassFilter] = useState<'all' | LicenseClass>('all');
  const [page, setPage] = useState(1);

  const [mode, setMode] = useState<'list' | 'form'>('list');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<CourseFormState>(emptyCourseForm());
  const [saving, setSaving] = useState(false);

  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Course | null>(null);
  const [deleting, setDeleting] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return courses.filter((c) => {
      const matchSearch =
        !q || c.title.toLowerCase().includes(q) || c.slug.toLowerCase().includes(q);
      const matchStatus =
        statusFilter === 'all' ||
        (statusFilter === 'published' ? c.isPublished : !c.isPublished);
      const matchClass = classFilter === 'all' || c.licenseClass === classFilter;
      return matchSearch && matchStatus && matchClass;
    });
  }, [courses, search, statusFilter, classFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyCourseForm());
    setNotice(null);
    setMode('form');
  };

  const openEdit = (course: Course) => {
    setEditingId(course.id);
    setForm({
      title: course.title,
      slug: course.slug,
      licenseClass: course.licenseClass,
      coverImage: course.coverImage,
      coverImageAlt: course.coverImageAlt,
      shortDescription: course.shortDescription,
      content: course.content,
      targetAudience: course.targetAudience,
      requirements: course.requirements,
      curriculum: course.curriculum,
      documentsRequired: course.documentsRequired,
      duration: course.duration,
      tuitionFee: course.tuitionFee,
      faqs: course.faqs.length > 0 ? course.faqs : [],
      seoTitle: course.seoTitle,
      seoDescription: course.seoDescription,
      isPublished: course.isPublished,
      sortOrder: course.sortOrder,
    });
    setNotice(null);
    setMode('form');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setNotice(null);

    try {
      const url = editingId ? `/api/admin/courses/${editingId}` : '/api/admin/courses';
      const method = editingId ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { course?: Course; error?: string };
      if (!res.ok || !data.course) {
        throw new Error(data.error || 'Không thể lưu khóa học.');
      }

      if (editingId) {
        setCourses((prev) => prev.map((c) => (c.id === editingId ? data.course! : c)));
        setNotice({ type: 'success', text: 'Đã cập nhật khóa học thành công.' });
      } else {
        setCourses((prev) => [...prev, data.course!]);
        setNotice({ type: 'success', text: 'Đã thêm khóa học mới thành công.' });
      }
      setMode('list');
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Có lỗi khi lưu khóa học.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleToggleVisibility = async (course: Course) => {
    setNotice(null);
    try {
      const res = await fetch(`/api/admin/courses/${course.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isPublished: !course.isPublished }),
      });
      const data = (await res.json()) as { course?: Course; error?: string };
      if (!res.ok || !data.course) {
        throw new Error(data.error || 'Không thể đổi trạng thái hiển thị.');
      }
      setCourses((prev) => prev.map((c) => (c.id === course.id ? data.course! : c)));
      setNotice({
        type: 'success',
        text: data.course.isPublished
          ? `Đã hiển thị khóa học "${data.course.title}".`
          : `Đã ẩn khóa học "${data.course.title}".`,
      });
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Lỗi cập nhật trạng thái.',
      });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setNotice(null);

    try {
      const res = await fetch(`/api/admin/courses/${deleteTarget.id}`, {
        method: 'DELETE',
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Không thể xóa khóa học.');
      }
      setCourses((prev) => prev.filter((c) => c.id !== deleteTarget.id));
      setNotice({ type: 'success', text: `Đã xóa khóa học "${deleteTarget.title}".` });
      setDeleteTarget(null);
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Lỗi xóa khóa học.',
      });
    } finally {
      setDeleting(false);
    }
  };

  const addFaq = () => {
    setForm((prev) => ({ ...prev, faqs: [...prev.faqs, { question: '', answer: '' }] }));
  };

  const updateFaq = (index: number, field: 'question' | 'answer', val: string) => {
    setForm((prev) => ({
      ...prev,
      faqs: prev.faqs.map((faq, idx) => (idx === index ? { ...faq, [field]: val } : faq)),
    }));
  };

  const removeFaq = (index: number) => {
    setForm((prev) => ({
      ...prev,
      faqs: prev.faqs.filter((_, idx) => idx !== index),
    }));
  };

  return (
    <div className="space-y-6">
      {notice && (
        <div
          className={`p-3.5 rounded-xl border text-sm font-medium ${
            notice.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          {notice.text}
        </div>
      )}

      {mode === 'list' ? (
        <>
          <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5 flex-1">
              <input
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Tìm theo tên hoặc slug..."
                className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm min-w-[220px]"
              />
              <select
                value={classFilter}
                onChange={(e) => {
                  setClassFilter(e.target.value as 'all' | LicenseClass);
                  setPage(1);
                }}
                className="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
              >
                <option value="all">Tất cả hạng</option>
                <option value="B">Hạng B</option>
                <option value="C1">Hạng C1</option>
                <option value="C">Hạng C</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value as 'all' | 'published' | 'hidden');
                  setPage(1);
                }}
                className="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
              >
                <option value="all">Tất cả trạng thái</option>
                <option value="published">Đang hiển thị</option>
                <option value="hidden">Đang ẩn</option>
              </select>
            </div>

            <button
              type="button"
              onClick={openCreate}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm"
            >
              + Thêm khóa học
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            {paginated.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-500">
                Chưa có khóa học phù hợp bộ lọc.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="py-3 px-4">Khóa học</th>
                      <th className="py-3 px-4">Hạng</th>
                      <th className="py-3 px-4">Học phí</th>
                      <th className="py-3 px-4">Trạng thái</th>
                      <th className="py-3 px-4 text-right">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {paginated.map((course) => (
                      <tr key={course.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4">
                          <div className="font-bold text-slate-900">{course.title}</div>
                          <div className="text-xs text-slate-500">/khoa-hoc/{course.slug}</div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-xs font-bold">
                            {course.licenseClass}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-700">
                          {course.tuitionFee || 'Liên hệ nhận học phí'}
                        </td>
                        <td className="py-3 px-4">
                          <button
                            type="button"
                            onClick={() => handleToggleVisibility(course)}
                            className={`px-2.5 py-1 rounded-full text-xs font-bold border ${
                              course.isPublished
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                                : 'bg-slate-100 border-slate-300 text-slate-600'
                            }`}
                          >
                            {course.isPublished ? 'Đang hiển thị' : 'Đang ẩn'}
                          </button>
                        </td>
                        <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => openEdit(course)}
                            className="px-3 py-1.5 rounded-lg border border-slate-300 hover:border-slate-900 text-xs font-bold text-slate-800"
                          >
                            Sửa
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(course)}
                            className="px-3 py-1.5 rounded-lg border border-red-200 text-xs font-bold text-red-700 hover:bg-red-50"
                          >
                            Xóa
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {totalPages > 1 && (
              <div className="border-t border-slate-200 px-4 py-3 flex items-center justify-between text-xs text-slate-600">
                <span>
                  Trang {safePage} / {totalPages} ({filtered.length} khóa học)
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setPage((p) => p - 1)}
                    className="px-3 py-1 rounded-lg border border-slate-300 disabled:opacity-40"
                  >
                    Trước
                  </button>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => setPage((p) => p + 1)}
                    className="px-3 py-1 rounded-lg border border-slate-300 disabled:opacity-40"
                  >
                    Sau
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      ) : (
        <form
          onSubmit={handleSave}
          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6"
        >
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <h2 className="text-lg font-extrabold text-slate-900">
              {editingId ? 'Chỉnh Sửa Khóa Học' : 'Thêm Khóa Học Mới'}
            </h2>
            <button
              type="button"
              onClick={() => setMode('list')}
              className="px-3.5 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              ← Quay lại danh sách
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Tên khóa học <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Slug URL</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  placeholder="vd: hoc-bang-lai-xe-b-dong-nai"
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setForm({ ...form, slug: slugify(form.title) })}
                  className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800"
                >
                  Tạo slug
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Hạng bằng</label>
              <select
                value={form.licenseClass}
                onChange={(e) => setForm({ ...form, licenseClass: e.target.value as LicenseClass })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
              >
                <option value="B">Hạng B</option>
                <option value="C1">Hạng C1</option>
                <option value="C">Hạng C</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Học phí (tùy chọn)
              </label>
              <input
                type="text"
                value={form.tuitionFee}
                onChange={(e) => setForm({ ...form, tuitionFee: e.target.value })}
                placeholder="Để trống để hiển thị: Liên hệ nhận học phí"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Hình ảnh đại diện (URL)
              </label>
              <input
                type="text"
                value={form.coverImage}
                onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Alt text ảnh đại diện
              </label>
              <input
                type="text"
                value={form.coverImageAlt}
                onChange={(e) => setForm({ ...form, coverImageAlt: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Thời gian học</label>
              <input
                type="text"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div className="flex items-center gap-3 pt-6">
              <input
                id="course-published"
                type="checkbox"
                checked={form.isPublished}
                onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                className="w-4 h-4 rounded"
              />
              <label htmlFor="course-published" className="text-sm font-semibold text-slate-800">
                Hiển thị khóa học công khai (cho phép Google index)
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Mô tả ngắn</label>
            <textarea
              rows={2}
              value={form.shortDescription}
              onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Nội dung chi tiết
            </label>
            <RichTextEditor
              value={form.content}
              onChange={(html) => setForm({ ...form, content: html })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Đối tượng phù hợp
              </label>
              <textarea
                rows={3}
                value={form.targetAudience}
                onChange={(e) => setForm({ ...form, targetAudience: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Điều kiện đăng ký
              </label>
              <textarea
                rows={3}
                value={form.requirements}
                onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Nội dung chương trình đào tạo
              </label>
              <textarea
                rows={4}
                value={form.curriculum}
                onChange={(e) => setForm({ ...form, curriculum: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Hồ sơ cần chuẩn bị
              </label>
              <textarea
                rows={4}
                value={form.documentsRequired}
                onChange={(e) => setForm({ ...form, documentsRequired: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div className="space-y-3 border-t border-slate-200 pt-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-slate-900">Câu hỏi thường gặp (FAQ)</h3>
              <button
                type="button"
                onClick={addFaq}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800"
              >
                + Thêm câu hỏi
              </button>
            </div>
            {form.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
              >
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) => updateFaq(idx, 'question', e.target.value)}
                    placeholder="Câu hỏi"
                    className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => removeFaq(idx)}
                    className="px-3 py-2 rounded-lg text-xs font-bold text-red-700 hover:bg-red-50"
                  >
                    Xóa
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={faq.answer}
                  onChange={(e) => updateFaq(idx, 'answer', e.target.value)}
                  placeholder="Câu trả lời"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-slate-200 pt-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                SEO Title ({form.seoTitle.length} ký tự)
              </label>
              <input
                type="text"
                value={form.seoTitle}
                onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                SEO Description ({form.seoDescription.length} ký tự)
              </label>
              <input
                type="text"
                value={form.seoDescription}
                onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-bold text-sm"
            >
              {saving ? 'Đang lưu...' : editingId ? 'Lưu cập nhật' : 'Tạo khóa học'}
            </button>
            <button
              type="button"
              onClick={() => setMode('list')}
              className="px-5 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50"
            >
              Hủy
            </button>
          </div>
        </form>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Xác nhận xóa khóa học"
        message={`Bạn chắc chắn muốn xóa khóa học "${deleteTarget?.title ?? ''}"? Hành động này không thể hoàn tác.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
