export type CategoryId =
  | 'All'
  | 'Video'
  | 'Photo'
  | 'Writing'
  | 'Students'
  | 'Logo'
  | 'Voice'
  | 'Coding';

export interface CategoryInfo {
  id: Exclude<CategoryId, 'All'>;
  name: Exclude<CategoryId, 'All'>;
  description: string;
  accentBg: string;
  accentText: string;
  darkAccentBg: string;
  darkAccentText: string;
}

export interface Tool {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: Exclude<CategoryId, 'All'>;
  tags: Exclude<CategoryId, 'All'>[];
  rating: number;
  reviewCount: string;
  freeLabel: string;
  websiteUrl: string;
  verified: boolean;
  trending: boolean;
  freePlanDetails: {
    summary: string;
    limits: string[];
    creditCardRequired: boolean;
  };
  pros: string[];
  cons: string[];
  howToUse: {
    title: string;
    detail: string;
  }[];
  bestFor: string;
  updatedAt: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: string;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  authorInitials: string;
  authorColor: string;
  date: string;
  readTime: string;
  coverVariant: 'students' | 'video' | 'photo' | 'writing' | 'voice' | 'logo';
  relatedToolSlugs: string[];
  sections: ArticleSection[];
}

export type SortOption = 'rating' | 'reviews' | 'name';

export type AppRoute =
  | { page: 'home' }
  | { page: 'tools'; category?: CategoryId; query?: string }
  | { page: 'tool'; slug: string }
  | { page: 'categories' }
  | { page: 'blog' }
  | { page: 'article'; slug: string }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'privacy' }
  | { page: 'terms' };

export interface SeoMeta {
  title: string;
  description: string;
  path: string;
  jsonLd?: Record<string, unknown>;
}
