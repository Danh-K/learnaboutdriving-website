import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { createCourse, getCourses } from '@/lib/db';
import { slugify } from '@/lib/format';
import { sanitizeRichHtml } from '@/lib/sanitize';
import type { Course, CourseFaq, LicenseClass } from '@/types';

const VALID_CLASSES: LicenseClass[] = ['B', 'C1', 'C'];

function normalizeFaqs(raw: unknown): CourseFaq[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => ({
      question: String((item as CourseFaq)?.question ?? '').trim(),
      answer: String((item as CourseFaq)?.answer ?? '').trim(),
    }))
    .filter((item) => item.question.length > 0 && item.answer.length > 0);
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Chưa đăng nhập quản trị.' }, { status: 401 });
  }
  const courses = await getCourses({ publishedOnly: false });
  return NextResponse.json({ courses });
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Chưa đăng nhập quản trị.' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<Course>;
    const title = (body.title ?? '').trim();
    if (!title) {
      return NextResponse.json({ error: 'Vui lòng nhập tên khóa học.' }, { status: 400 });
    }

    const licenseClass: LicenseClass = VALID_CLASSES.includes(body.licenseClass as LicenseClass)
      ? (body.licenseClass as LicenseClass)
      : 'B';

    const fallbackCover =
      licenseClass === 'C1'
        ? '/images/course-c1.svg'
        : licenseClass === 'C'
          ? '/images/course-c.svg'
          : '/images/course-b.svg';

    const shortDescription = (body.shortDescription ?? '').trim();
    const course = await createCourse({
      title,
      slug: slugify(body.slug?.trim() || title),
      licenseClass,
      coverImage: (body.coverImage ?? '').trim() || fallbackCover,
      coverImageAlt: (body.coverImageAlt ?? '').trim() || title,
      shortDescription,
      content: sanitizeRichHtml(body.content ?? ''),
      targetAudience: (body.targetAudience ?? '').trim(),
      requirements: (body.requirements ?? '').trim(),
      curriculum: (body.curriculum ?? '').trim(),
      documentsRequired: (body.documentsRequired ?? '').trim(),
      duration: (body.duration ?? '').trim(),
      tuitionFee: (body.tuitionFee ?? '').trim(),
      faqs: normalizeFaqs(body.faqs),
      seoTitle: (body.seoTitle ?? '').trim() || `${title} | Trân Đặng – Dạy lái xe`,
      seoDescription: (body.seoDescription ?? '').trim() || shortDescription || title,
      isPublished: body.isPublished ?? true,
      sortOrder: Number.isFinite(Number(body.sortOrder)) ? Number(body.sortOrder) : 10,
    });

    revalidatePath('/', 'layout');
    revalidatePath('/khoa-hoc');
    revalidatePath(`/khoa-hoc/${course.slug}`);
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ course }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Không thể tạo khóa học.' },
      { status: 500 }
    );
  }
}
