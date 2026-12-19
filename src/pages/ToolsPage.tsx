import React, { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { ALL_CATEGORY_PILLS, TOOLS } from '../data/tools';
import { RouteView, ToolCategory } from '../types';
import { filterTools, ToolSortOption } from '../utils/filters';
import { ToolCard } from '../components/ToolCard';
import { Newsletter } from '../components/Newsletter';

interface ToolsPageProps {
  initialCategory?: ToolCategory;
  initialQuery?: string;
  onNavigate: (route: RouteView) => void;
}

export function ToolsPage({
  initialCategory = 'All',
  initialQuery = '',
  onNavigate,
}: ToolsPageProps) {
  const [category, setCategory] = useState<ToolCategory>(initialCategory);
  const [query, setQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<ToolSortOption>('popular');

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const filtered = useMemo(
    () => filterTools(TOOLS, query, category, sortBy),
    [query, category, sortBy]
  );

  return (
    <div>
      <section className="hero-surface border-b border-slate-200/70 dark:border-slate-800/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            All Free AI Tools Directory
          </h1>
          <p className="mt-2.5 text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            Browse verified free AI tools by category, compare ratings, and open any tool to inspect free plan limits, pros, cons, and step-by-step guides.
          </p>

          {/* Search & Sort Controls */}
          <div className="mt-7 flex flex-col md:flex-row gap-3">
            <div className="flex-1 flex items-center gap-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 shadow-xs focus-within:ring-2 focus-within:ring-blue-600/30 focus-within:border-blue-600">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <label htmlFor="directory-search" className="sr-only">
                Filter AI tools
              </label>
              <input
                id="directory-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by tool name or category..."
                className="flex-1 min-w-0 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear directory search"
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 shrink-0">
              <SlidersHorizontal className="w-4 h-4 text-slate-400" />
              <label htmlFor="tools-sort" className="text-xs font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap">
                Sort by:
              </label>
              <select
                id="tools-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as ToolSortOption)}
                className="bg-transparent text-sm font-semibold text-slate-900 dark:text-white focus:outline-none"
              >
                <option value="popular" className="dark:bg-slate-900">Most Popular</option>
                <option value="rating" className="dark:bg-slate-900">Highest Rated</option>
                <option value="name" className="dark:bg-slate-900">Name (A–Z)</option>
              </select>
            </div>
          </div>

          {/* Category filter pills */}
          <div className="mt-5 flex flex-wrap gap-2">
            {ALL_CATEGORY_PILLS.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold border transition-colors ${
                    active
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-5 text-sm font-medium text-slate-600 dark:text-slate-400">
          Showing <strong className="text-slate-900 dark:text-white tabular-nums">{filtered.length}</strong>{' '}
          {filtered.length === 1 ? 'tool' : 'tools'}
          {category !== 'All' && (
            <span>
              {' '}
              in <strong className="text-blue-600 dark:text-blue-400">{category}</strong>
            </span>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                onSelect={(slug) => onNavigate({ name: 'tool', slug })}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 py-14 text-center">
            <p className="text-base font-semibold text-slate-900 dark:text-white">
              No matching tools found
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
              className="mt-4 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
            >
              Show All Tools
            </button>
          </div>
        )}
      </section>

      <Newsletter />
    </div>
  );
}
