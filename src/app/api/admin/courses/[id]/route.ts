import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { deleteCourse, getCourseById, updateCourse } from '@/lib/db';
import { sanitizeRichHtml } from '@/lib/sanitize';
import type { Course, CourseFaq, LicenseClass } from '@/types';

const VALID_CLASSES: LicenseClass[] = ['B', 'C1', 'C'];

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Chưa đăng nhập quản trị.' }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const existing = await getCourseById(id);
    if (!existing) {
      return NextResponse.json({ error: 'Không tìm thấy khóa học.' }, { status: 404 });
    }

    const body = (await request.json()) as Partial<Course>;
    const patch: Partial<Course> = {};

    if (body.title !== undefined) {
      const t = body.title.trim();
      if (!t) {
        return NextResponse.json({ error: 'Tên khóa học không được để trống.' }, { status: 400 });
      }
      patch.title = t;
    }
    if (body.slug !== undefined) patch.slug = body.slug.trim();
    if (body.licenseClass !== undefined && VALID_CLASSES.includes(body.licenseClass)) {
      patch.licenseClass = body.licenseClass;
    }
    if (body.coverImage !== undefined) patch.coverImage = body.coverImage.trim();
    if (body.coverImageAlt !== undefined) patch.coverImageAlt = body.coverImageAlt.trim();
    if (body.shortDescription !== undefined) patch.shortDescription = body.shortDescription.trim();
    if (body.content !== undefined) patch.content = sanitizeRichHtml(body.content);
    if (body.targetAudience !== undefined) patch.targetAudience = body.targetAudience.trim();
    if (body.requirements !== undefined) patch.requirements = body.requirements.trim();
    if (body.curriculum !== undefined) patch.curriculum = body.curriculum.trim();
    if (body.documentsRequired !== undefined) patch.documentsRequired = body.documentsRequired.trim();
    if (body.duration !== undefined) patch.duration = body.duration.trim();
    if (body.tuitionFee !== undefined) patch.tuitionFee = body.tuitionFee.trim();
    if (Array.isArray(body.faqs)) {
      patch.faqs = body.faqs
        .map((f: CourseFaq) => ({
          question: String(f?.question ?? '').trim(),
          answer: String(f?.answer ?? '').trim(),
        }))
        .filter((f) => f.question && f.answer);
    }
    if (body.seoTitle !== undefined) patch.seoTitle = body.seoTitle.trim();
    if (body.seoDescription !== undefined) patch.seoDescription = body.seoDescription.trim();
    if (typeof body.isPublished === 'boolean') patch.isPublished = body.isPublished;
    if (body.sortOrder !== undefined && Number.isFinite(Number(body.sortOrder))) {
      patch.sortOrder = Number(body.sortOrder);
    }

    const updated = await updateCourse(id, patch);
    if (!updated) {
      return NextResponse.json({ error: 'Không thể cập nhật khóa học.' }, { status: 404 });
    }

    revalidatePath('/', 'layout');
    revalidatePath('/khoa-hoc');
    revalidatePath(`/khoa-hoc/${existing.slug}`);
    revalidatePath(`/khoa-hoc/${updated.slug}`);
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ course: updated });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Lỗi cập nhật khóa học.' },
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
    const existing = await getCourseById(id);
    if (!existing) {
      return NextResponse.json({ error: 'Không tìm thấy khóa học.' }, { status: 404 });
    }

    const ok = await deleteCourse(id);
    if (!ok) {
      return NextResponse.json({ error: 'Không thể xóa khóa học.' }, { status: 500 });
    }

    revalidatePath('/', 'layout');
    revalidatePath('/khoa-hoc');
    revalidatePath(`/khoa-hoc/${existing.slug}`);
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Lỗi xóa khóa học.' },
      { status: 500 }
    );
  }
}
