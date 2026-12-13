import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { getSiteSettings, updateSiteSettings } from '@/lib/db';
import type { SiteSettings } from '@/types';

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Chưa đăng nhập quản trị.' }, { status: 401 });
  }
  const settings = await getSiteSettings();
  return NextResponse.json({ settings });
}

export async function PUT(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Chưa đăng nhập quản trị.' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<SiteSettings>;
    const displayName = (body.displayName ?? '').trim();
    const phone = (body.phone ?? '').trim();

    if (!displayName || !phone) {
      return NextResponse.json(
        { error: 'Tên hiển thị và số điện thoại không được để trống.' },
        { status: 400 }
      );
    }

    const settings = await updateSiteSettings({
      displayName,
      phone,
      address: (body.address ?? '').trim(),
      serviceAreas: (body.serviceAreas ?? '').trim(),
      facebookUrl: (body.facebookUrl ?? '').trim(),
      zaloUrl: (body.zaloUrl ?? '').trim(),
    });

    revalidatePath('/', 'layout');
    return NextResponse.json({ settings });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Không thể lưu cài đặt.' },
      { status: 500 }
    );
  }
}
