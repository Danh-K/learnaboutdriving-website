import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { deleteExperience, getExperienceById, updateExperience } from '@/lib/db';
import { sanitizeRichHtml } from '@/lib/sanitize';
import type { Experience } from '@/types';

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Chưa đăng nhập quản trị.' }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const existing = await getExperienceById(id);
    if (!existing) {
      return NextResponse.json({ error: 'Không tìm thấy bài viết.' }, { status: 404 });
    }

    const body = (await request.json()) as Partial<Experience>;
    const patch: Partial<Experience> = {};

    if (body.title !== undefined) {
      const t = body.title.trim();
      if (!t) {
        return NextResponse.json({ error: 'Tiêu đề không được để trống.' }, { status: 400 });
      }
      patch.title = t;
    }
    if (body.slug !== undefined) patch.slug = body.slug.trim();
    if (body.coverImage !== undefined) patch.coverImage = body.coverImage.trim();
    if (body.coverImageAlt !== undefined) patch.coverImageAlt = body.coverImageAlt.trim();
    if (body.excerpt !== undefined) patch.excerpt = body.excerpt.trim();
    if (body.content !== undefined) patch.content = sanitizeRichHtml(body.content);
    if (body.category !== undefined) patch.category = body.category.trim();
    if (body.publishedAt !== undefined) patch.publishedAt = body.publishedAt.trim();
    if (body.seoTitle !== undefined) patch.seoTitle = body.seoTitle.trim();
    if (body.seoDescription !== undefined) patch.seoDescription = body.seoDescription.trim();
    if (typeof body.isPublished === 'boolean') patch.isPublished = body.isPublished;

    const updated = await updateExperience(id, patch);
    if (!updated) {
      return NextResponse.json({ error: 'Không thể cập nhật bài viết.' }, { status: 404 });
    }

    revalidatePath('/', 'layout');
    revalidatePath('/kinh-nghiem');
    revalidatePath(`/kinh-nghiem/${existing.slug}`);
    revalidatePath(`/kinh-nghiem/${updated.slug}`);
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ experience: updated });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Lỗi cập nhật bài viết.' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Chưa đăng nhập quản trị.' }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const existing = await getExperienceById(id);
    if (!existing) {
      return NextResponse.json({ error: 'Không tìm thấy bài viết.' }, { status: 404 });
    }

    const ok = await deleteExperience(id);
    if (!ok) {
      return NextResponse.json({ error: 'Không thể xóa bài viết.' }, { status: 500 });
    }

    revalidatePath('/', 'layout');
    revalidatePath('/kinh-nghiem');
    revalidatePath(`/kinh-nghiem/${existing.slug}`);
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Lỗi xóa bài viết.' },
      { status: 500 }
    );
  }
}
