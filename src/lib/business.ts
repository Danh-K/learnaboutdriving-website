import type { LicenseClass, SiteSettings } from '@/types';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  displayName: 'Trân Đặng – Dạy lái xe',
  phone: '0908 818 330',
  address: 'C459a, tổ 17, khu phố 29, phường Long Bình, TP Đồng Nai',
  serviceAreas: 'Biên Hòa, Long Thành, Nhơn Trạch, Đồng Nai',
  facebookUrl: '',
  zaloUrl: 'https://zalo.me/0908818330',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

export const TRAINING_PARTNER = {
  name: 'Hải Vân',
  roleDescription:
    'Trân Đặng là người trực tiếp tư vấn, hướng dẫn hồ sơ và tiếp nhận đăng ký học viên. Đơn vị đào tạo liên kết tổ chức giảng dạy và sát hạch là Hải Vân.',
} as const;

const COURSE_BANNERS: Record<
  LicenseClass,
  { legacy: string; banner: string }
> = {
  B: { legacy: '/images/course-b.svg', banner: '/images/khoa-hoc-b.png' },
  C1: { legacy: '/images/course-c1.svg', banner: '/images/khoa-hoc-c1.png' },
  C: { legacy: '/images/course-c.svg', banner: '/images/khoa-hoc-c.png' },
};

export function getCourseBanner(course: {
  licenseClass: LicenseClass;
  coverImage: string;
}): string {
  const banner = COURSE_BANNERS[course.licenseClass];
  return !course.coverImage || course.coverImage === banner.legacy
    ? banner.banner
    : course.coverImage;
}

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || 'https://trandangdaylaixe.com';
  return raw.replace(/\/+$/, '');
}
