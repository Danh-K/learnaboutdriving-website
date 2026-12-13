export type LicenseClass = 'B' | 'C1' | 'C';

export interface CourseFaq {
  question: string;
  answer: string;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  licenseClass: LicenseClass;
  coverImage: string;
  coverImageAlt: string;
  shortDescription: string;
  content: string;
  targetAudience: string;
  requirements: string;
  curriculum: string;
  documentsRequired: string;
  duration: string;
  tuitionFee: string;
  faqs: CourseFaq[];
  seoTitle: string;
  seoDescription: string;
  isPublished: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface Experience {
  id: string;
  title: string;
  slug: string;
  coverImage: string;
  coverImageAlt: string;
  excerpt: string;
  content: string;
  category: string;
  publishedAt: string;
  seoTitle: string;
  seoDescription: string;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SiteSettings {
  displayName: string;
  phone: string;
  address: string;
  serviceAreas: string;
  facebookUrl: string;
  zaloUrl: string;
  updatedAt: string;
}

export interface ConsultationSubmission {
  id: string;
  fullName: string;
  phone: string;
  licenseClass: string;
  area: string;
  note: string;
  createdAt: string;
}
