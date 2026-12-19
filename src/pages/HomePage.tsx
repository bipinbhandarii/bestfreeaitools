import React, { useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronRight, Search, Sparkles, X } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import { ALL_CATEGORY_PILLS, CATEGORIES, TOOLS } from '../data/tools';
import { RouteView, ToolCategory } from '../types';
import { filterTools } from '../utils/filters';
import { ArticleCard } from '../components/ArticleCard';
import { CategoryIcon } from '../components/Icons';
import { HeroVisualComposition } from '../components/Illustrations';
import { Newsletter } from '../components/Newsletter';
import { ToolCard } from '../components/ToolCard';

interface HomePageProps {
  onNavigate: (route: RouteView) => void;
}

const POPULAR_SEARCHES = ['ChatGPT', 'Canva AI', 'Runway', 'Leonardo AI', 'Notion AI'];

const CATEGORY_ICON_STYLES: Record<ToolCategory, { bg: string; text: string }> = {
  All: {
    bg: 'bg-blue-100 dark:bg-blue-500/20',
    text: 'text-blue-600 dark:text-blue-300',
  },
  Video: {
    bg: 'bg-violet-100 dark:bg-violet-500/20',
    text: 'text-violet-600 dark:text-violet-300',
  },
  Photo: {
    bg: 'bg-sky-100 dark:bg-sky-500/20',
    text: 'text-sky-600 dark:text-sky-300',
  },
  Writing: {
    bg: 'bg-amber-100 dark:bg-amber-500/20',
    text: 'text-amber-600 dark:text-amber-300',
  },
  Students: {
    bg: 'bg-emerald-100 dark:bg-emerald-500/20',
    text: 'text-emerald-600 dark:text-emerald-300',
  },
  Logo: {
    bg: 'bg-rose-100 dark:bg-rose-500/20',
    text: 'text-rose-600 dark:text-rose-300',
  },
  Voice: {
    bg: 'bg-purple-100 dark:bg-purple-500/20',
    text: 'text-purple-600 dark:text-purple-300',
  },
  Coding: {
    bg: 'bg-indigo-100 dark:bg-indigo-500/20',
    text: 'text-indigo-600 dark:text-indigo-300',
  },
};

export function HomePage({ onNavigate }: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ToolCategory>('All');
  const toolsSectionRef = useRef<HTMLElement>(null);

  const filteredTools = useMemo(
    () => filterTools(TOOLS, searchQuery, activeCategory, 'popular'),
    [searchQuery, activeCategory]
  );

  const latestArticles = useMemo(() => ARTICLES.slice(0, 3), []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toolsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePopularClick = (term: string) => {
    setActiveCategory('All');
    setSearchQuery(term);
    toolsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const resetFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
  };

  const hasFilters = Boolean(searchQuery.trim()) || activeCategory !== 'All';

  return (
    <div>
      {/* Hero Section */}
      <section className="relative hero-surface overflow-x-clip">
        {/* Decorative dot matrix on right edge matching mockup */}
        <div
          className="hidden lg:block hero-dots absolute top-6 right-0 w-24 h-44 pointer-events-none opacity-80"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 lg:pt-14 lg:pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Left Copy & Search */}
            <div className="lg:col-span-7 relative z-10">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-500/15 border border-blue-200/70 dark:border-blue-400/30 text-blue-700 dark:text-blue-300 text-xs font-semibold mb-5">
                <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>100% Free</span>
                <span aria-hidden="true" className="text-blue-400">
                  •
                </span>
                <span>No Sign-Up Required</span>
                <span aria-hidden="true" className="hidden sm:inline text-blue-400">
                  •
                </span>
                <span className="hidden sm:inline">Updated Daily</span>
              </div>

              <h1 className="text-[40px] sm:text-[52px] lg:text-[58px] font-extrabold tracking-tight leading-[1.06] text-slate-950 dark:text-white">
                Find The Best
                <span className="block text-blue-600 dark:text-blue-400">
                  Free AI Tools
                </span>
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
                Discover 100+ free AI tools for students, creators, and business. Updated daily.
              </p>

              {/* Rounded Search Bar */}
              <form
                onSubmit={handleSearchSubmit}
                className="mt-7 max-w-xl flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-700 rounded-2xl p-1.5 pl-4 search-shadow focus-within:ring-2 focus-within:ring-blue-600/30 focus-within:border-blue-600 transition-all"
                role="search"
              >
                <Search className="w-5 h-5 text-slate-400 shrink-0" />
                <label htmlFor="hero-tool-search" className="sr-only">
                  Search AI tools
                </label>
                <input
                  id="hero-tool-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search AI tools..."
                  className="flex-1 min-w-0 bg-transparent py-2.5 text-sm sm:text-[15px] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
                >
                  <Search className="w-4 h-4 hidden sm:block" />
                  <span>Search</span>
                </button>
              </form>

              {/* Popular quick links */}
              <div className="mt-4 flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 gap-y-1.5 text-xs">
                <span className="font-semibold text-slate-500 dark:text-slate-400">
                  Popular:
                </span>
                {POPULAR_SEARCHES.map((term, idx) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => handlePopularClick(term)}
                    className={`font-medium text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 underline-offset-2 hover:underline transition-colors ${
                      idx === POPULAR_SEARCHES.length - 1 ? 'hidden sm:inline' : ''
                    }`}
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Visual Cluster */}
            <div className="hidden lg:block lg:col-span-5">
              <HeroVisualComposition />
            </div>
          </div>

          {/* Category Filter Pills Row */}
          <div className="mt-8 lg:mt-10 flex flex-wrap items-center gap-2 sm:gap-2.5">
            {ALL_CATEGORY_PILLS.map((category) => {
              const isActive = activeCategory === category;
              const style = CATEGORY_ICON_STYLES[category];
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl border text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-950/70 border-blue-600 dark:border-blue-500 text-blue-700 dark:text-blue-300 shadow-xs'
                      : 'bg-white dark:bg-slate-900 border-slate-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-blue-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span
                    className={`w-5 h-5 sm:w-6 sm:h-6 rounded-lg inline-flex items-center justify-center shrink-0 ${style.bg} ${style.text}`}
                  >
                    <CategoryIcon category={category} className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </span>
                  <span>{category}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => onNavigate({ name: 'categories' })}
              className="sm:ml-auto inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 whitespace-nowrap shrink-0"
            >
              <span>View All</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Trending Free AI Tools Section */}
      <section
        ref={toolsSectionRef}
        aria-labelledby="trending-tools-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <h2
              id="trending-tools-heading"
              className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-slate-900 dark:text-white"
            >
              {activeCategory === 'All'
                ? 'Trending Free AI Tools'
                : `Free AI ${activeCategory} Tools`}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {hasFilters
                ? `Showing ${filteredTools.length} ${
                    filteredTools.length === 1 ? 'tool' : 'tools'
                  }${searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ''}`
                : 'Hand-picked free tools loved by creators & students'}
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400"
              >
                Clear filters
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                onNavigate({
                  name: 'tools',
                  initialCategory: activeCategory,
                  initialQuery: searchQuery.trim() || undefined,
                })
              }
              className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 whitespace-nowrap"
            >
              <span>View All Tools</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {filteredTools.length > 0 ? (
          <div
            data-testid="home-tools-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filteredTools.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                onSelect={(slug) => onNavigate({ name: 'tool', slug })}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 py-14 px-6 text-center">
            <p className="text-base font-semibold text-slate-900 dark:text-white">
              No free AI tools match &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Try another keyword or clear your filter to browse all {TOOLS.length} tools.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* Latest Articles Section */}
      <section
        aria-labelledby="latest-articles-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <h2
              id="latest-articles-heading"
              className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-slate-900 dark:text-white"
            >
              Latest Articles
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Tips, guides &amp; reviews to help you use AI better
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate({ name: 'blog' })}
            className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 whitespace-nowrap shrink-0"
          >
            <span>View All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestArticles.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              onSelect={(slug) => onNavigate({ name: 'article', slug })}
            />
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <Newsletter />
    </div>
  );
}
