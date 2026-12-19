export type ToolCategory =
  | 'All'
  | 'Video'
  | 'Photo'
  | 'Writing'
  | 'Students'
  | 'Logo'
  | 'Voice'
  | 'Coding';

export interface Tool {
  id: string;
  slug: string;
  name: string;
  category: Exclude<ToolCategory, 'All'>;
  tags: string[];
  shortDescription: string;
  description: string;
  rating: number;
  reviewCount: string;
  popularity: number;
  freeLabel: string;
  websiteUrl: string;
  verified: boolean;
  trending: boolean;
  freePlanDetails: string[];
  pros: string[];
  cons: string[];
  howToUse: string[];
  bestFor: string;
  accentBg: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  category: string;
  categoryBadge: 'GUIDE' | 'VIDEO' | 'PHOTO' | 'VOICE' | 'LOGO' | 'CODING';
  excerpt: string;
  author: string;
  authorRole: string;
  authorInitials: string;
  authorColor: string;
  date: string;
  readTime: string;
  featured: boolean;
  illustrationKey: 'students' | 'video' | 'photo' | 'voice' | 'logo' | 'coding';
  sections: ArticleSection[];
  relatedToolSlugs: string[];
}

export interface CategoryMeta {
  id: Exclude<ToolCategory, 'All'>;
  label: string;
  description: string;
  iconBg: string;
  iconColor: string;
}

export type RouteView =
  | { name: 'home' }
  | { name: 'tools'; initialCategory?: ToolCategory; initialQuery?: string }
  | { name: 'tool'; slug: string }
  | { name: 'categories' }
  | { name: 'blog'; initialQuery?: string }
  | { name: 'article'; slug: string }
  | { name: 'about' }
  | { name: 'contact' }
  | { name: 'legal'; section: 'privacy' | 'terms' | 'sitemap' };
