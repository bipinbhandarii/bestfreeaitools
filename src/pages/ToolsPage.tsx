import { useEffect, useMemo, useState } from 'react';
import { Bookmark, Search, SlidersHorizontal, X } from 'lucide-react';
import type { AppRoute, CategoryId, SortOption, Tool } from '../types/directory';
import { ALL_CATEGORY_IDS } from '../data/categories';
import { filterTools, sortTools } from '../utils/directory';
import { CategoryIcon, getCategoryIconColor } from '../components/CategoryIcon';
import { ToolCard } from '../components/ToolCard';

interface ToolsPageProps {
  tools: Tool[];
  initialCategory?: CategoryId;
  initialQuery?: string;
  bookmarks: string[];
  onToggleBookmark: (slug: string) => void;
  onNavigate: (route: AppRoute) => void;
}

export function ToolsPage({
  tools,
  initialCategory = 'All',
  initialQuery = '',
  bookmarks,
  onToggleBookmark,
  onNavigate,
}: ToolsPageProps) {
  const [category, setCategory] = useState<CategoryId>(initialCategory);
  const [query, setQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<SortOption>('rating');
  const [savedOnly, setSavedOnly] = useState(false);

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const visibleTools = useMemo(() => {
    const filtered = filterTools(tools, category, query);
    const narrowed = savedOnly
      ? filtered.filter((tool) => bookmarks.includes(tool.slug))
      : filtered;
    return sortTools(narrowed, sortBy);
  }, [tools, category, query, sortBy, savedOnly, bookmarks]);

  const resetAll = () => {
    setCategory('All');
    setQuery('');
    setSortBy('rating');
    setSavedOnly(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          {category === 'All' ? 'All Free AI Tools' : `Free ${category} AI Tools`}
        </h1>
        <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
          Compare {tools.length} verified free AI tools by category, rating, and everyday limits.
        </p>
      </div>

      {/* Controls */}
      <div className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 max-w-xl items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3.5 py-2 shadow-xs focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-900">
          <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
          <label htmlFor="directory-search" className="sr-only">
            Filter AI tools
          </label>
          <input
            id="directory-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by tool name, feature, or category..."
            className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 outline-none dark:text-white"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search text"
              className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setSavedOnly((prev) => !prev)}
            aria-pressed={savedOnly}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
              savedOnly
                ? 'border-[#2563EB] bg-blue-50 text-[#1D4ED8] dark:border-blue-500 dark:bg-blue-950/70 dark:text-blue-300'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${savedOnly ? 'fill-current' : ''}`} />
            <span>Saved ({bookmarks.length})</span>
          </button>

          <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900">
            <SlidersHorizontal className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <label htmlFor="sort-select" className="sr-only">
              Sort tools
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-transparent font-medium text-slate-700 outline-none dark:text-slate-200 cursor-pointer"
            >
              <option value="rating">Highest Rated</option>
              <option value="reviews">Most Reviewed</option>
              <option value="name">Name (A–Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible">
        {ALL_CATEGORY_IDS.map((cat) => {
          const isActive = category === cat;
          const tint = getCategoryIconColor(cat);
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={isActive}
              className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'border-[#2563EB] bg-blue-50 text-[#1D4ED8] dark:border-blue-500 dark:bg-blue-950/70 dark:text-blue-300'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-blue-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <span className={`flex h-5 w-5 items-center justify-center rounded-md ${tint.bg} ${tint.text}`}>
                <CategoryIcon category={cat} className="h-3 w-3" />
              </span>
              <span>{cat}</span>
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-slate-500 tabular-nums dark:text-slate-400">
        Showing {visibleTools.length} {visibleTools.length === 1 ? 'tool' : 'tools'}
      </p>

      {visibleTools.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center dark:border-slate-700 dark:bg-slate-900/50">
          <p className="text-base font-semibold text-slate-900 dark:text-white">
            {savedOnly && bookmarks.length === 0
              ? 'No bookmarked tools yet'
              : 'No tools match your current filters'}
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {savedOnly && bookmarks.length === 0
              ? 'Open any tool card and click Save to keep a quick shortlist here.'
              : 'Try removing a search term or switching back to All categories.'}
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-5 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleTools.map((tool) => (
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
    </div>
  );
}
