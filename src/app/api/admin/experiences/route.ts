import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { createExperience, getExperiences } from '@/lib/db';
import { slugify, stripHtml } from '@/lib/format';
import { sanitizeRichHtml } from '@/lib/sanitize';
import type { Experience } from '@/types';

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Chưa đăng nhập quản trị.' }, { status: 401 });
  }
  const experiences = await getExperiences({ publishedOnly: false });
  return NextResponse.json({ experiences });
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Chưa đăng nhập quản trị.' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<Experience>;
    const title = (body.title ?? '').trim();
    const content = sanitizeRichHtml(body.content ?? '');

    if (!title || !content) {
      return NextResponse.json(
        { error: 'Vui lòng nhập tiêu đề và nội dung bài viết.' },
        { status: 400 }
      );
    }

    const excerpt = (body.excerpt ?? '').trim() || stripHtml(content).slice(0, 160);
    const experience = await createExperience({
      title,
      slug: slugify(body.slug?.trim() || title),
      coverImage: (body.coverImage ?? '').trim() || '/images/exp-sa-hinh.svg',
      coverImageAlt: (body.coverImageAlt ?? '').trim() || title,
      excerpt,
      content,
      category: (body.category ?? '').trim() || 'Kinh nghiệm học lái',
      publishedAt: (body.publishedAt ?? '').trim() || new Date().toISOString().slice(0, 10),
      seoTitle: (body.seoTitle ?? '').trim() || `${title} | Trân Đặng`,
      seoDescription: (body.seoDescription ?? '').trim() || excerpt || title,
      isPublished: body.isPublished ?? true,
    });

    revalidatePath('/', 'layout');
    revalidatePath('/kinh-nghiem');
    revalidatePath(`/kinh-nghiem/${experience.slug}`);
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ experience }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Không thể tạo bài viết.' },
      { status: 500 }
    );
  }
}
