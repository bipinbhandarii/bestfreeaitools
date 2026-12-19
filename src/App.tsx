import React, { useCallback, useEffect, useState } from 'react';
import { ARTICLES } from './data/articles';
import { TOOLS } from './data/tools';
import { RouteView } from './types';
import { getPageSeo, parseHashRoute, routeToHash } from './utils/filters';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SearchModal } from './components/SearchModal';
import { AboutPage } from './pages/AboutPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { BlogPage } from './pages/BlogPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { ToolsPage } from './pages/ToolsPage';

const THEME_KEY = 'bfat_theme';
const BOOKMARKS_KEY = 'bfat_bookmarks';

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

export default function App() {
  const [route, setRoute] = useState<RouteView>(() =>
    parseHashRoute(window.location.hash)
  );
  const [searchOpen, setSearchOpen] = useState(false);

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const [bookmarkedSlugs, setBookmarkedSlugs] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  // Listen to hash changes (browser back/forward or external link)
  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Global Cmd/Ctrl+K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Dynamic SEO metadata per route
  useEffect(() => {
    const seo = getPageSeo(route, TOOLS, ARTICLES);
    document.title = seo.title;
    setMetaContent('meta[name="description"]', seo.description);
    setMetaContent('meta[property="og:title"]', seo.title);
    setMetaContent('meta[property="og:description"]', seo.description);
    setMetaContent('meta[name="twitter:title"]', seo.title);
    setMetaContent('meta[name="twitter:description"]', seo.description);
  }, [route]);

  const navigate = useCallback((next: RouteView) => {
    const nextHash = routeToHash(next);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(next);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const toggleBookmark = useCallback((slug: string) => {
    setBookmarkedSlugs((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((item) => item !== slug)
        : [...prev, slug];
      try {
        localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-150">
      <Header
        route={route}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        {route.name === 'home' && <HomePage onNavigate={navigate} />}
        {route.name === 'tools' && (
          <ToolsPage
            initialCategory={route.initialCategory}
            initialQuery={route.initialQuery}
            onNavigate={navigate}
          />
        )}
        {route.name === 'tool' && (
          <ToolDetailPage
            slug={route.slug}
            bookmarkedSlugs={bookmarkedSlugs}
            onToggleBookmark={toggleBookmark}
            onNavigate={navigate}
          />
        )}
        {route.name === 'categories' && <CategoriesPage onNavigate={navigate} />}
        {route.name === 'blog' && (
          <BlogPage initialQuery={route.initialQuery} onNavigate={navigate} />
        )}
        {route.name === 'article' && (
          <ArticleDetailPage slug={route.slug} onNavigate={navigate} />
        )}
        {route.name === 'about' && <AboutPage onNavigate={navigate} />}
        {route.name === 'contact' && <ContactPage />}
        {route.name === 'legal' && (
          <LegalPage section={route.section} onNavigate={navigate} />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectTool={(slug) => navigate({ name: 'tool', slug })}
        onSelectArticle={(slug) => navigate({ name: 'article', slug })}
      />
    </div>
  );
}
