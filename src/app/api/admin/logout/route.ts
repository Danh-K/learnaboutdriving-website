import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE_NAME, isHttpsRequest } from '@/lib/auth';

export async function POST(request: NextRequest) {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttpsRequest(request),
    path: '/',
    maxAge: 0,
  });
  return response;
}
