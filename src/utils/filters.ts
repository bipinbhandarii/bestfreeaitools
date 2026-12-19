import { Article, RouteView, Tool, ToolCategory } from '../types';

export type ToolSortOption = 'popular' | 'rating' | 'name';

export function filterTools(
  tools: Tool[],
  query: string,
  category: ToolCategory = 'All',
  sortBy: ToolSortOption = 'popular'
): Tool[] {
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = tools.filter((tool) => {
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

    const haystack = [
      tool.name,
      tool.category,
      tool.shortDescription,
      tool.description,
      tool.bestFor,
      ...tool.tags,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  const sorted = [...filtered];
  if (sortBy === 'rating') {
    sorted.sort((a, b) => b.rating - a.rating || b.popularity - a.popularity);
  } else if (sortBy === 'name') {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else {
    sorted.sort((a, b) => b.popularity - a.popularity);
  }

  return sorted;
}

export function filterArticles(
  articles: Article[],
  query: string,
  category: string = 'All'
): Article[] {
  const normalizedQuery = query.trim().toLowerCase();
  const normalizedCategory = category.trim().toLowerCase();

  return articles.filter((article) => {
    const matchesCategory =
      normalizedCategory === 'all' ||
      article.category.toLowerCase() === normalizedCategory ||
      article.categoryBadge.toLowerCase() === normalizedCategory;

    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      article.title,
      article.category,
      article.excerpt,
      article.author,
      ...article.sections.map((section) => section.heading),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function routeToHash(route: RouteView): string {
  switch (route.name) {
    case 'home':
      return '#/';
    case 'tools': {
      const params = new URLSearchParams();
      if (route.initialCategory && route.initialCategory !== 'All') {
        params.set('category', route.initialCategory);
      }
      if (route.initialQuery && route.initialQuery.trim()) {
        params.set('q', route.initialQuery.trim());
      }
      const query = params.toString();
      return query ? `#/tools?${query}` : '#/tools';
    }
    case 'tool':
      return `#/tool/${encodeURIComponent(route.slug)}`;
    case 'categories':
      return '#/categories';
    case 'blog': {
      const query = route.initialQuery?.trim();
      return query ? `#/blog?q=${encodeURIComponent(query)}` : '#/blog';
    }
    case 'article':
      return `#/article/${encodeURIComponent(route.slug)}`;
    case 'about':
      return '#/about';
    case 'contact':
      return '#/contact';
    case 'legal':
      return `#/legal/${route.section}`;
  }
}

const VALID_CATEGORIES: ToolCategory[] = [
  'All',
  'Video',
  'Photo',
  'Writing',
  'Students',
  'Logo',
  'Voice',
  'Coding',
];

export function parseHashRoute(hash: string): RouteView {
  const clean = hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart = ''] = clean.split('?');
  const normalizedPath = pathPart.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(queryPart);

  if (normalizedPath === '/') {
    return { name: 'home' };
  }

  if (normalizedPath === '/tools') {
    const rawCat = params.get('category') as ToolCategory | null;
    const category =
      rawCat && VALID_CATEGORIES.includes(rawCat) ? rawCat : undefined;
    const q = params.get('q') || undefined;
    return { name: 'tools', initialCategory: category, initialQuery: q };
  }

  if (normalizedPath.startsWith('/tool/')) {
    const slug = decodeURIComponent(normalizedPath.slice('/tool/'.length));
    if (slug) return { name: 'tool', slug };
  }

  if (normalizedPath === '/categories') {
    return { name: 'categories' };
  }

  if (normalizedPath === '/blog') {
    const q = params.get('q') || undefined;
    return { name: 'blog', initialQuery: q };
  }

  if (normalizedPath.startsWith('/article/')) {
    const slug = decodeURIComponent(normalizedPath.slice('/article/'.length));
    if (slug) return { name: 'article', slug };
  }

  if (normalizedPath === '/about') {
    return { name: 'about' };
  }

  if (normalizedPath === '/contact') {
    return { name: 'contact' };
  }

  if (normalizedPath === '/legal/privacy') {
    return { name: 'legal', section: 'privacy' };
  }
  if (normalizedPath === '/legal/terms') {
    return { name: 'legal', section: 'terms' };
  }
  if (normalizedPath === '/legal/sitemap') {
    return { name: 'legal', section: 'sitemap' };
  }

  return { name: 'home' };
}

export function getPageSeo(
  route: RouteView,
  tools: Tool[],
  articles: Article[]
): { title: string; description: string } {
  const site = 'BestFreeAITools';

  switch (route.name) {
    case 'home':
      return {
        title: `${site} – Find The Best Free AI Tools`,
        description:
          'Discover 100+ free AI tools for students, creators, and business. Compare ratings, free plans, pros, cons, and tutorials updated daily.',
      };
    case 'tools':
      return {
        title:
          route.initialCategory && route.initialCategory !== 'All'
            ? `Free AI ${route.initialCategory} Tools – ${site}`
            : `All Free AI Tools Directory – ${site}`,
        description:
          'Browse, search, and filter free AI tools across video, photo, writing, students, logo, voice, and coding categories.',
      };
    case 'tool': {
      const tool = tools.find((t) => t.slug === route.slug);
      if (!tool) {
        return {
          title: `Tool Not Found – ${site}`,
          description: 'Explore our curated directory of verified free AI tools.',
        };
      }
      return {
        title: `${tool.name} Review, Free Plan & Guide – ${site}`,
        description: `${tool.shortDescription} See free plan details, pros, cons, ratings, and how to use ${tool.name}.`,
      };
    }
    case 'categories':
      return {
        title: `AI Tool Categories – ${site}`,
        description:
          'Browse free AI tools organized by category: Video, Photo, Writing, Students, Logo, Voice, and Coding.',
      };
    case 'blog':
      return {
        title: `AI Guides, Tips & Reviews Blog – ${site}`,
        description:
          'Read beginner-friendly guides, comparisons, and tutorials on getting the most from free AI tools.',
      };
    case 'article': {
      const article = articles.find((a) => a.slug === route.slug);
      if (!article) {
        return {
          title: `Article Not Found – ${site}`,
          description: 'Browse AI guides and tutorials on BestFreeAITools.',
        };
      }
      return {
        title: `${article.title} – ${site}`,
        description: article.excerpt,
      };
    }
    case 'about':
      return {
        title: `About Us – ${site}`,
        description:
          'Learn how bestfreeaitools.online tests, reviews, and curates reliable free AI tools every week.',
      };
    case 'contact':
      return {
        title: `Contact & Submit a Tool – ${site}`,
        description:
          'Get in touch with BestFreeAITools or submit a free AI tool for our editorial directory.',
      };
    case 'legal': {
      const map = {
        privacy: 'Privacy Policy',
        terms: 'Terms of Service',
        sitemap: 'Sitemap',
      };
      return {
        title: `${map[route.section]} – ${site}`,
        description: `Read the ${map[route.section].toLowerCase()} for bestfreeaitools.online.`,
      };
    }
  }
}
