import { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  RefreshCw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import type { AppRoute, Article, CategoryId, SortOption, Tool } from '../types/directory';
import { ALL_CATEGORY_IDS } from '../data/categories';
import { filterTools, sortTools } from '../utils/directory';
import { HeroIllustration } from '../components/HeroIllustration';
import { CategoryIcon, getCategoryIconColor } from '../components/CategoryIcon';
import { ToolCard } from '../components/ToolCard';
import { ArticleCard } from '../components/ArticleCard';
import { CompareStrip } from '../components/CompareStrip';
import { NewsletterBanner } from '../components/NewsletterBanner';

interface HomePageProps {
  tools: Tool[];
  articles: Article[];
  bookmarks: string[];
  onToggleBookmark: (slug: string) => void;
  onNavigate: (route: AppRoute) => void;
}

const popularTerms = ['ChatGPT', 'Canva AI', 'Leonardo AI', 'Runway', 'Perplexity'];

export function HomePage({
  tools,
  articles,
  bookmarks,
  onToggleBookmark,
  onNavigate,
}: HomePageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('rating');
  const resultsRef = useRef<HTMLElement>(null);

  const filteredTools = useMemo(() => {
    const matched = filterTools(tools, selectedCategory, searchQuery);
    return sortTools(matched, sortBy);
  }, [tools, selectedCategory, searchQuery, sortBy]);

  const latestArticles = useMemo(() => articles.slice(0, 3), [articles]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePopularClick = (term: string) => {
    setSelectedCategory('All');
    setSearchQuery(term);
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const clearFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSortBy('rating');
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-bg-light border-b border-slate-100 dark:border-slate-900">
        <div className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.12fr_0.88fr]">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/80 bg-white/90 px-3.5 py-1 text-xs font-semibold text-[#1D4ED8] shadow-xs dark:border-blue-800/70 dark:bg-slate-900/90 dark:text-blue-300">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>100% Free</span>
                <span aria-hidden="true">·</span>
                <span>No Sign-Up Required</span>
                <span aria-hidden="true">·</span>
                <span>Updated Daily</span>
              </div>

              <h1 className="mt-5 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-[56px] dark:text-white">
                Find The Best{' '}
                <span className="block bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] bg-clip-text text-transparent dark:from-blue-400 dark:to-sky-300">
                  Free AI Tools
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                Discover 100+ free AI tools for students, creators, and business. Updated daily.
              </p>

              {/* Rounded Search Bar */}
              <form
                onSubmit={handleSearchSubmit}
                className="mt-7 max-w-2xl"
                role="search"
                aria-label="Search free AI tools"
              >
                <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-[0_14px_36px_-12px_rgba(37,99,235,0.22)] transition-shadow focus-within:border-[#2563EB] focus-within:ring-4 focus-within:ring-blue-500/15 dark:border-slate-700 dark:bg-slate-900">
                  <Search
                    className="ml-3 h-5 w-5 shrink-0 text-slate-400"
                    aria-hidden="true"
                  />
                  <label htmlFor="hero-search-input" className="sr-only">
                    Search AI tools
                  </label>
                  <input
                    id="hero-search-input"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search AI tools..."
                    className="w-full bg-transparent py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none sm:text-base dark:text-white"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer"
                  >
                    <Search className="hidden h-4 w-4 sm:inline" aria-hidden="true" />
                    <span>Search</span>
                  </button>
                </div>
              </form>

              {/* Popular quick links */}
              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Popular:
                </span>
                {popularTerms.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => handlePopularClick(term)}
                    className="rounded-lg bg-white/85 px-2.5 py-1 font-medium text-slate-600 ring-1 ring-slate-200/80 transition-colors hover:bg-blue-50 hover:text-[#2563EB] hover:ring-blue-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700 dark:hover:bg-slate-800 dark:hover:text-blue-400 cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            <HeroIllustration onOpenTool={(slug) => onNavigate({ page: 'tool', slug })} />
          </div>

          {/* Category Filter Pills Row */}
          <div className="mt-8 lg:mt-5">
            <div
              role="group"
              aria-label="Filter tools by category"
              className="no-scrollbar flex items-center gap-2.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible"
            >
              {ALL_CATEGORY_IDS.map((category) => {
                const isActive = selectedCategory === category;
                const tint = getCategoryIconColor(category);
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={isActive}
                    className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border px-3.5 py-2.5 text-sm font-semibold transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      isActive
                        ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-md shadow-blue-600/20 dark:border-blue-500 dark:bg-blue-600'
                        : 'border-slate-200 bg-white text-slate-700 shadow-xs hover:border-blue-200 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700'
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-lg ${
                        isActive ? 'bg-white/20 text-white' : `${tint.bg} ${tint.text}`
                      }`}
                    >
                      <CategoryIcon category={category} className="h-3.5 w-3.5" />
                    </span>
                    <span>{category}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => onNavigate({ page: 'categories' })}
                className="ml-auto hidden items-center gap-1 whitespace-nowrap px-2 py-2 text-sm font-semibold text-slate-600 transition-colors hover:text-[#2563EB] xl:inline-flex dark:text-slate-300 dark:hover:text-blue-400 cursor-pointer"
              >
                <span>View All</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Free AI Tools Grid */}
      <section
        ref={resultsRef}
        aria-labelledby="trending-tools-heading"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="trending-tools-heading"
              className="text-2xl font-bold tracking-tight text-slate-950 sm:text-[28px] dark:text-white"
            >
              Trending Free AI Tools
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {selectedCategory === 'All' && !searchQuery.trim()
                ? 'Hand-picked free tools loved by creators & students'
                : `Showing ${filteredTools.length} matching ${
                    filteredTools.length === 1 ? 'tool' : 'tools'
                  }${selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}${
                    searchQuery.trim() ? ` for “${searchQuery.trim()}”` : ''
                  }`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm shadow-xs dark:border-slate-700 dark:bg-slate-900">
              <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <label htmlFor="home-sort-select" className="sr-only">
                Sort tools
              </label>
              <select
                id="home-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-transparent text-xs font-semibold text-slate-700 outline-none dark:text-slate-200 cursor-pointer"
              >
                <option value="rating">Top Rated</option>
                <option value="reviews">Most Reviewed</option>
                <option value="name">Name (A–Z)</option>
              </select>
            </div>

            {(selectedCategory !== 'All' || searchQuery.trim()) && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-sm font-medium text-slate-500 underline underline-offset-4 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white cursor-pointer"
              >
                Clear filters
              </button>
            )}

            <a
              href="/tools"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({
                  page: 'tools',
                  category: selectedCategory,
                  query: searchQuery || undefined,
                });
              }}
              className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] dark:text-blue-400"
            >
              <span>View All Tools</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {filteredTools.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center dark:border-slate-700 dark:bg-slate-900/50">
            <p className="text-base font-semibold text-slate-900 dark:text-white">
              No free AI tools matched your search
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Try a broader keyword like “video”, “writing”, or reset your category filter.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 inline-flex items-center rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
            >
              Show All 12 Tools
            </button>
          </div>
        ) : (
          <div
            data-testid="tools-grid"
            className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                isBookmarked={bookmarks.includes(tool.slug)}
                onToggleBookmark={onToggleBookmark}
                onOpen={(slug) => onNavigate({ page: 'tool', slug })}
              />
            ))}
          </div>
        )}
      </section>

      {/* Quick Free Plan Comparison Strip */}
      <CompareStrip
        tools={tools}
        onOpenTool={(slug) => onNavigate({ page: 'tool', slug })}
      />

      {/* Latest Articles Section */}
      <section
        aria-labelledby="latest-articles-heading"
        className="border-y border-slate-100 bg-slate-50/70 py-14 dark:border-slate-900 dark:bg-slate-900/40"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2
                id="latest-articles-heading"
                className="text-2xl font-bold tracking-tight text-slate-950 sm:text-[28px] dark:text-white"
              >
                Latest Articles
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Tips, guides &amp; reviews to help you use free AI tools better
              </p>
            </div>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'blog' });
              }}
              className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] dark:text-blue-400"
            >
              <span>View All Articles</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {latestArticles.map((article) => (
              <ArticleCard
                key={article.slug}
                article={article}
                onOpen={(slug) => onNavigate({ page: 'article', slug })}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why BestFreeAITools Value Row */}
      <section
        aria-label="Why readers trust BestFreeAITools"
        className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] dark:bg-blue-950/70 dark:text-blue-300">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Verified Free Tiers
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Every listing documents real daily limits, credit resets, and watermark notes clearly.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-300">
              <BookOpenCheck className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Honest Pros &amp; Cons
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Clear strengths, practical limitations, and quick step-by-step usage guides on every tool.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-300">
              <RefreshCw className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Save Your Shortlist
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Bookmark your favorite tools without an account—your list stays ready in this browser.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Banner */}
      <NewsletterBanner />
    </div>
  );
}
