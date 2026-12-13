import { NextRequest, NextResponse } from 'next/server';
import { saveConsultation } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      fullName?: string;
      phone?: string;
      licenseClass?: string;
      area?: string;
      note?: string;
    };

    const fullName = (body.fullName ?? '').trim();
    const phone = (body.phone ?? '').trim();

    if (!fullName || phone.replace(/\D/g, '').length < 9) {
      return NextResponse.json(
        { error: 'Vui lòng nhập họ tên và số điện thoại hợp lệ.' },
        { status: 400 }
      );
    }

    await saveConsultation({
      fullName,
      phone,
      licenseClass: (body.licenseClass ?? 'B').trim(),
      area: (body.area ?? 'Đồng Nai').trim(),
      note: (body.note ?? '').trim(),
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Không thể gửi yêu cầu lúc này. Vui lòng gọi trực tiếp 0908 818 330.' },
      { status: 500 }
    );
  }
}
