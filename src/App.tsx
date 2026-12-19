import { TOOLS } from './data/tools';
import { ARTICLES } from './data/articles';
import { useRouter } from './hooks/useRouter';
import { useTheme } from './hooks/useTheme';
import { useBookmarks } from './hooks/useBookmarks';
import { useSeo } from './hooks/useSeo';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ToolsPage } from './pages/ToolsPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { BlogPage } from './pages/BlogPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

export default function App() {
  const { route, navigate } = useRouter();
  const { isDark, toggleTheme } = useTheme();
  const { bookmarks, toggleBookmark, isBookmarked } = useBookmarks();

  useSeo(route, TOOLS, ARTICLES);

  const handleQuickSearch = (query: string) => {
    navigate({ page: 'tools', query });
  };

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return (
          <HomePage
            tools={TOOLS}
            articles={ARTICLES}
            bookmarks={bookmarks}
            onToggleBookmark={toggleBookmark}
            onNavigate={navigate}
          />
        );
      case 'tools':
        return (
          <ToolsPage
            tools={TOOLS}
            initialCategory={route.category}
            initialQuery={route.query}
            bookmarks={bookmarks}
            onToggleBookmark={toggleBookmark}
            onNavigate={navigate}
          />
        );
      case 'tool': {
        const tool = TOOLS.find((item) => item.slug === route.slug);
        return (
          <ToolDetailPage
            tool={tool}
            allTools={TOOLS}
            isBookmarked={tool ? isBookmarked(tool.slug) : false}
            onToggleBookmark={toggleBookmark}
            onNavigate={navigate}
          />
        );
      }
      case 'categories':
        return <CategoriesPage tools={TOOLS} onNavigate={navigate} />;
      case 'blog':
        return <BlogPage articles={ARTICLES} onNavigate={navigate} />;
      case 'article': {
        const article = ARTICLES.find((item) => item.slug === route.slug);
        return (
          <ArticleDetailPage
            article={article}
            allArticles={ARTICLES}
            tools={TOOLS}
            onNavigate={navigate}
          />
        );
      }
      case 'about':
        return (
          <AboutPage
            toolCount={TOOLS.length}
            articleCount={ARTICLES.length}
            onNavigate={navigate}
          />
        );
      case 'contact':
        return <ContactPage />;
      case 'privacy':
        return <LegalPage type="privacy" />;
      case 'terms':
        return <LegalPage type="terms" />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900 transition-colors duration-150 dark:bg-slate-950 dark:text-slate-100">
      <Header
        route={route}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onNavigate={navigate}
        onQuickSearch={handleQuickSearch}
      />

      <main className="flex-1">{renderPage()}</main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
