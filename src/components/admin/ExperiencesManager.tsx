'use client';

import { useMemo, useState } from 'react';
import ConfirmModal from '@/components/admin/ConfirmModal';
import RichTextEditor from '@/components/admin/RichTextEditor';
import { formatDateVi, slugify } from '@/lib/format';
import type { Experience } from '@/types';

interface ExperiencesManagerProps {
  initialExperiences: Experience[];
}

const PAGE_SIZE = 10;

interface ExperienceFormState {
  title: string;
  slug: string;
  coverImage: string;
  coverImageAlt: string;
  excerpt: string;
  content: string;
  category: string;
  publishedAt: string;
  seoTitle: string;
  seoDescription: string;
  isPublished: boolean;
}

function emptyExperienceForm(): ExperienceFormState {
  return {
    title: '',
    slug: '',
    coverImage: '/images/exp-sa-hinh.svg',
    coverImageAlt: '',
    excerpt: '',
    content: '<p></p>',
    category: 'Kinh nghiệm học lái',
    publishedAt: new Date().toISOString().slice(0, 10),
    seoTitle: '',
    seoDescription: '',
    isPublished: true,
  };
}

export default function ExperiencesManager({ initialExperiences }: ExperiencesManagerProps) {
  const [items, setItems] = useState<Experience[]>(initialExperiences);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [page, setPage] = useState(1);

  const [mode, setMode] = useState<'list' | 'form'>('list');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ExperienceFormState>(emptyExperienceForm());
  const [saving, setSaving] = useState(false);

  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Experience | null>(null);
  const [deleting, setDeleting] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q);
      const matchStatus =
        statusFilter === 'all' ||
        (statusFilter === 'published' ? item.isPublished : !item.isPublished);
      return matchSearch && matchStatus;
    });
  }, [items, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyExperienceForm());
    setNotice(null);
    setMode('form');
  };

  const openEdit = (item: Experience) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      slug: item.slug,
      coverImage: item.coverImage,
      coverImageAlt: item.coverImageAlt,
      excerpt: item.excerpt,
      content: item.content,
      category: item.category,
      publishedAt: item.publishedAt.slice(0, 10),
      seoTitle: item.seoTitle,
      seoDescription: item.seoDescription,
      isPublished: item.isPublished,
    });
    setNotice(null);
    setMode('form');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setNotice(null);

    try {
      const url = editingId ? `/api/admin/experiences/${editingId}` : '/api/admin/experiences';
      const method = editingId ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { experience?: Experience; error?: string };
      if (!res.ok || !data.experience) {
        throw new Error(data.error || 'Không thể lưu bài viết.');
      }

      if (editingId) {
        setItems((prev) => prev.map((x) => (x.id === editingId ? data.experience! : x)));
        setNotice({ type: 'success', text: 'Đã cập nhật bài viết thành công.' });
      } else {
        setItems((prev) => [data.experience!, ...prev]);
        setNotice({ type: 'success', text: 'Đã tạo bài viết mới thành công.' });
      }
      setMode('list');
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Lỗi lưu bài viết.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (item: Experience) => {
    setNotice(null);
    try {
      const res = await fetch(`/api/admin/experiences/${item.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isPublished: !item.isPublished }),
      });
      const data = (await res.json()) as { experience?: Experience; error?: string };
      if (!res.ok || !data.experience) {
        throw new Error(data.error || 'Không thể cập nhật trạng thái.');
      }
      setItems((prev) => prev.map((x) => (x.id === item.id ? data.experience! : x)));
      setNotice({
        type: 'success',
        text: data.experience.isPublished
          ? `Đã xuất bản "${data.experience.title}".`
          : `Đã ẩn bài viết "${data.experience.title}".`,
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
      const res = await fetch(`/api/admin/experiences/${deleteTarget.id}`, {
        method: 'DELETE',
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Không thể xóa bài viết.');
      }
      setItems((prev) => prev.filter((x) => x.id !== deleteTarget.id));
      setNotice({ type: 'success', text: `Đã xóa bài viết "${deleteTarget.title}".` });
      setDeleteTarget(null);
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Lỗi xóa bài viết.',
      });
    } finally {
      setDeleting(false);
    }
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
                placeholder="Tìm theo tiêu đề hoặc danh mục..."
                className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm min-w-[240px]"
              />
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value as 'all' | 'published' | 'draft');
                  setPage(1);
                }}
                className="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
              >
                <option value="all">Tất cả trạng thái</option>
                <option value="published">Đã xuất bản</option>
                <option value="draft">Đang ẩn / Nháp</option>
              </select>
            </div>

            <button
              type="button"
              onClick={openCreate}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm"
            >
              + Thêm bài viết
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            {paginated.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-500">
                Chưa có bài viết phù hợp bộ lọc.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="py-3 px-4">Bài viết</th>
                      <th className="py-3 px-4">Danh mục</th>
                      <th className="py-3 px-4">Ngày đăng</th>
                      <th className="py-3 px-4">Trạng thái</th>
                      <th className="py-3 px-4 text-right">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {paginated.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4">
                          <div className="font-bold text-slate-900">{item.title}</div>
                          <div className="text-xs text-slate-500">/kinh-nghiem/{item.slug}</div>
                        </td>
                        <td className="py-3 px-4 text-slate-700">{item.category}</td>
                        <td className="py-3 px-4 text-slate-600">{formatDateVi(item.publishedAt)}</td>
                        <td className="py-3 px-4">
                          <button
                            type="button"
                            onClick={() => handleTogglePublish(item)}
                            className={`px-2.5 py-1 rounded-full text-xs font-bold border ${
                              item.isPublished
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                                : 'bg-slate-100 border-slate-300 text-slate-600'
                            }`}
                          >
                            {item.isPublished ? 'Đã xuất bản' : 'Nháp / Ẩn'}
                          </button>
                        </td>
                        <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => openEdit(item)}
                            className="px-3 py-1.5 rounded-lg border border-slate-300 hover:border-slate-900 text-xs font-bold text-slate-800"
                          >
                            Sửa
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(item)}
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
                  Trang {safePage} / {totalPages} ({filtered.length} bài viết)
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
              {editingId ? 'Chỉnh Sửa Bài Viết Kinh Nghiệm' : 'Thêm Bài Viết Kinh Nghiệm'}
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
                Tiêu đề bài viết <span className="text-red-600">*</span>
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
                  placeholder="vd: kinh-nghiem-thi-sa-hinh"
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
              <label className="block text-sm font-semibold text-slate-700 mb-1">Danh mục</label>
              <input
                type="text"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                placeholder="Thi sát hạch / Hồ sơ & Thủ tục / Kinh nghiệm học lái"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Ngày đăng</label>
              <input
                type="date"
                value={form.publishedAt}
                onChange={(e) => setForm({ ...form, publishedAt: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Ảnh đại diện (URL)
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
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Mô tả ngắn</label>
            <textarea
              rows={2}
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Nội dung bài viết <span className="text-red-600">*</span>
            </label>
            <RichTextEditor
              value={form.content}
              onChange={(html) => setForm({ ...form, content: html })}
            />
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

          <div className="flex items-center gap-3">
            <input
              id="exp-published"
              type="checkbox"
              checked={form.isPublished}
              onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
              className="w-4 h-4 rounded"
            />
            <label htmlFor="exp-published" className="text-sm font-semibold text-slate-800">
              Xuất bản bài viết (bỏ chọn để lưu nháp / ẩn khỏi Google)
            </label>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-bold text-sm"
            >
              {saving ? 'Đang lưu...' : editingId ? 'Lưu bài viết' : 'Đăng bài viết'}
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
        title="Xác nhận xóa bài viết"
        message={`Bạn chắc chắn muốn xóa bài viết "${deleteTarget?.title ?? ''}"? Hành động này không thể hoàn tác.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
