import type { AppRoute, Article, CategoryId, SeoMeta, SortOption, Tool } from '../types/directory';

export function parseReviewCount(label: string): number {
  const cleaned = label.trim().toLowerCase();
  if (cleaned.endsWith('k')) {
    return parseFloat(cleaned.slice(0, -1)) * 1000;
  }
  if (cleaned.endsWith('m')) {
    return parseFloat(cleaned.slice(0, -1)) * 1_000_000;
  }
  const num = parseFloat(cleaned);
  return Number.isNaN(num) ? 0 : num;
}

export function filterTools(
  tools: Tool[],
  category: CategoryId = 'All',
  query = ''
): Tool[] {
  const normalizedQuery = query.trim().toLowerCase();

  return tools.filter((tool) => {
    const matchesCategory =
      category === 'All' ||
      tool.category === category ||
      tool.tags.includes(category);

    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      tool.name.toLowerCase().includes(normalizedQuery) ||
      tool.category.toLowerCase().includes(normalizedQuery) ||
      tool.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery)) ||
      tool.tagline.toLowerCase().includes(normalizedQuery) ||
      tool.description.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function sortTools(tools: Tool[], sortBy: SortOption): Tool[] {
  const copy = [...tools];
  if (sortBy === 'name') {
    return copy.sort((a, b) => a.name.localeCompare(b.name));
  }
  if (sortBy === 'reviews') {
    return copy.sort(
      (a, b) => parseReviewCount(b.reviewCount) - parseReviewCount(a.reviewCount)
    );
  }
  return copy.sort((a, b) => {
    if (b.rating !== a.rating) {
      return b.rating - a.rating;
    }
    return parseReviewCount(b.reviewCount) - parseReviewCount(a.reviewCount);
  });
}

export function filterArticles(
  articles: Article[],
  query = '',
  category = 'All'
): Article[] {
  const q = query.trim().toLowerCase();
  const cat = category.trim().toLowerCase();

  return articles.filter((article) => {
    const matchesCategory =
      cat === 'all' || !cat || article.category.toLowerCase() === cat;
    if (!matchesCategory) return false;
    if (!q) return true;

    return (
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.category.toLowerCase().includes(q) ||
      article.author.toLowerCase().includes(q)
    );
  });
}

export function getCategoryToolCount(
  tools: Tool[],
  category: Exclude<CategoryId, 'All'>
): number {
  return tools.filter(
    (tool) => tool.category === category || tool.tags.includes(category)
  ).length;
}

export function getRelatedTools(tools: Tool[], tool: Tool, limit = 3): Tool[] {
  const others = tools.filter((item) => item.slug !== tool.slug);
  const scored = others.map((candidate) => {
    let score = 0;
    if (candidate.category === tool.category) score += 3;
    for (const tag of candidate.tags) {
      if (tag === tool.category || tool.tags.includes(tag)) {
        score += 1;
      }
    }
    return { candidate, score };
  });

  return scored
    .sort((a, b) => b.score - a.score || b.candidate.rating - a.candidate.rating)
    .slice(0, limit)
    .map((entry) => entry.candidate);
}

export function getToolsBySlugs(tools: Tool[], slugs: string[]): Tool[] {
  const map = new Map(tools.map((tool) => [tool.slug, tool]));
  return slugs
    .map((slug) => map.get(slug))
    .filter((tool): tool is Tool => Boolean(tool));
}

export function validateEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) {
    return 'Please enter your email address.';
  }
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!pattern.test(trimmed)) {
    return 'Please enter a valid email address.';
  }
  return null;
}

export interface ContactFormValues {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  const emailError = validateEmail(values.email);
  if (emailError) {
    errors.email = emailError;
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please include a short message (at least 10 characters).';
  }
  return errors;
}

const VALID_CATEGORIES = new Set<CategoryId>([
  'All',
  'Video',
  'Photo',
  'Writing',
  'Students',
  'Logo',
  'Voice',
  'Coding',
]);

export function parseRoute(pathname: string, search = ''): AppRoute {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);

  if (cleanPath === '/' || cleanPath === '/home') {
    return { page: 'home' };
  }
  if (cleanPath === '/tools') {
    const rawCat = params.get('category') as CategoryId | null;
    const category = rawCat && VALID_CATEGORIES.has(rawCat) ? rawCat : undefined;
    const query = params.get('q') ?? undefined;
    return { page: 'tools', category, query };
  }
  if (cleanPath.startsWith('/tool/')) {
    const slug = decodeURIComponent(cleanPath.slice('/tool/'.length));
    return slug ? { page: 'tool', slug } : { page: 'tools' };
  }
  if (cleanPath === '/categories') {
    return { page: 'categories' };
  }
  if (cleanPath === '/blog') {
    return { page: 'blog' };
  }
  if (cleanPath.startsWith('/blog/')) {
    const slug = decodeURIComponent(cleanPath.slice('/blog/'.length));
    return slug ? { page: 'article', slug } : { page: 'blog' };
  }
  if (cleanPath === '/about') {
    return { page: 'about' };
  }
  if (cleanPath === '/contact') {
    return { page: 'contact' };
  }
  if (cleanPath === '/privacy') {
    return { page: 'privacy' };
  }
  if (cleanPath === '/terms') {
    return { page: 'terms' };
  }

  return { page: 'home' };
}

export function buildPath(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'tools': {
      const params = new URLSearchParams();
      if (route.category && route.category !== 'All') {
        params.set('category', route.category);
      }
      if (route.query && route.query.trim()) {
        params.set('q', route.query.trim());
      }
      const qs = params.toString();
      return qs ? `/tools?${qs}` : '/tools';
    }
    case 'tool':
      return `/tool/${encodeURIComponent(route.slug)}`;
    case 'categories':
      return '/categories';
    case 'blog':
      return '/blog';
    case 'article':
      return `/blog/${encodeURIComponent(route.slug)}`;
    case 'about':
      return '/about';
    case 'contact':
      return '/contact';
    case 'privacy':
      return '/privacy';
    case 'terms':
      return '/terms';
  }
}

export function buildSeoMeta(
  route: AppRoute,
  tools: Tool[],
  articles: Article[]
): SeoMeta {
  const path = buildPath(route);
  const baseUrl = 'https://bestfreeaitools.online';

  switch (route.page) {
    case 'home':
      return {
        title: 'BestFreeAITools – Find The Best Free AI Tools',
        description:
          'Discover 100+ free AI tools for students, creators, and business. Compare ratings, free plans, pros, cons, and guides updated daily.',
        path,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'BestFreeAITools',
          url: baseUrl,
          description:
            'Discover 100+ free AI tools for students, creators, and business. Updated daily.',
        },
      };
    case 'tools':
      return {
        title: route.category && route.category !== 'All'
          ? `Best Free ${route.category} AI Tools – BestFreeAITools`
          : 'All Free AI Tools Directory – BestFreeAITools',
        description:
          'Search, filter, and compare free AI tools across video, photo, writing, students, logo, voice, and coding categories.',
        path,
      };
    case 'tool': {
      const tool = tools.find((item) => item.slug === route.slug);
      if (!tool) {
        return {
          title: 'Tool Not Found – BestFreeAITools',
          description: 'Explore our curated directory of free AI tools.',
          path,
        };
      }
      return {
        title: `${tool.name} Review & Free Plan – BestFreeAITools`,
        description: `${tool.tagline} Compare free plan limits, pros, cons, and step-by-step instructions for ${tool.name}.`,
        path,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: tool.name,
          applicationCategory: tool.category,
          operatingSystem: 'Web',
          description: tool.description,
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: tool.rating,
            reviewCount: Math.round(parseReviewCount(tool.reviewCount)),
          },
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
      };
    }
    case 'categories':
      return {
        title: 'AI Tool Categories – BestFreeAITools',
        description:
          'Browse free AI tools organized by category: Video, Photo, Writing, Students, Logo, Voice, and Coding.',
        path,
      };
    case 'blog':
      return {
        title: 'AI Guides, Tips & Reviews Blog – BestFreeAITools',
        description:
          'Read practical tutorials, comparisons, and free AI tool roundups for students, creators, and small businesses.',
        path,
      };
    case 'article': {
      const article = articles.find((item) => item.slug === route.slug);
      if (!article) {
        return {
          title: 'Article Not Found – BestFreeAITools',
          description: 'Read practical free AI guides and tool reviews.',
          path,
        };
      }
      return {
        title: `${article.title} – BestFreeAITools`,
        description: article.excerpt,
        path,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.excerpt,
          author: {
            '@type': 'Person',
            name: article.author,
          },
        },
      };
    }
    case 'about':
      return {
        title: 'About BestFreeAITools – Our Mission & Review Process',
        description:
          'Learn how bestfreeaitools.online tests, rates, and updates free AI tools for students, creators, and teams.',
        path,
      };
    case 'contact':
      return {
        title: 'Contact & Submit a Tool – BestFreeAITools',
        description:
          'Submit a free AI tool for review, report an outdated free tier, or send feedback to the BestFreeAITools team.',
        path,
      };
    case 'privacy':
      return {
        title: 'Privacy Policy – BestFreeAITools',
        description: 'Read how BestFreeAITools handles your privacy and local browser preferences.',
        path,
      };
    case 'terms':
      return {
        title: 'Terms of Use – BestFreeAITools',
        description: 'Terms and guidelines for browsing BestFreeAITools.',
        path,
      };
  }
}
