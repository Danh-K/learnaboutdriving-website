import type { MetadataRoute } from 'next';
import { LOCAL_AREAS } from '@/lib/areas';
import { getSiteUrl } from '@/lib/business';
import { getCourses, getExperiences } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const [courses, experiences] = await Promise.all([
    getCourses({ publishedOnly: true }),
    getExperiences({ publishedOnly: true }),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/gioi-thieu', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/khoa-hoc', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/kinh-nghiem', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/khu-vuc', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/lien-he', priority: 0.8, changeFrequency: 'monthly' },
  ].map((item) => ({
    url: `${baseUrl}${item.path}`,
    lastModified: new Date(),
    changeFrequency: item.changeFrequency as MetadataRoute.Sitemap[number]['changeFrequency'],
    priority: item.priority,
  }));

  const areaRoutes: MetadataRoute.Sitemap = LOCAL_AREAS.map((area) => ({
    url: `${baseUrl}/khu-vuc/${area.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  const courseRoutes: MetadataRoute.Sitemap = courses.map((course) => ({
    url: `${baseUrl}/khoa-hoc/${course.slug}`,
    lastModified: new Date(course.updatedAt || course.createdAt),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const experienceRoutes: MetadataRoute.Sitemap = experiences.map((exp) => ({
    url: `${baseUrl}/kinh-nghiem/${exp.slug}`,
    lastModified: new Date(exp.updatedAt || exp.publishedAt),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [...staticRoutes, ...areaRoutes, ...courseRoutes, ...experienceRoutes];
}
