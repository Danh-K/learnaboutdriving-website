import type { Metadata } from 'next';
import { getSiteUrl } from '@/lib/business';

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  description,
  path,
  image = '/images/course-b.svg',
  type = 'website',
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const baseUrl = getSiteUrl();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${baseUrl}${normalizedPath === '/' ? '' : normalizedPath}`;
  const ogImage = image.startsWith('http') ? image : `${baseUrl}${image}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      type,
      locale: 'vi_VN',
      siteName: 'Trân Đặng – Dạy lái xe Đồng Nai',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 675,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}
