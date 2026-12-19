import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { AppRoute, Article } from '../types/directory';
import { filterArticles } from '../utils/directory';
import { ArticleCard } from '../components/ArticleCard';

interface BlogPageProps {
  articles: Article[];
  onNavigate: (route: AppRoute) => void;
}

const blogCategories = ['All', 'Guide', 'Video', 'Photo', 'Writing', 'Voice', 'Logo'];

export function BlogPage({ articles, onNavigate }: BlogPageProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(
    () => filterArticles(articles, query, category),
    [articles, query, category]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          AI Guides, Tips &amp; Reviews
        </h1>
        <p className="mt-2.5 text-base text-slate-600 dark:text-slate-400">
          Practical tutorials and honest roundups showing you how to get the most out of free AI tools.
        </p>
      </div>

      {/* Blog Search & Category Filter */}
      <div className="mt-7 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex w-full max-w-md items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3.5 py-2 shadow-xs focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-900">
          <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
          <label htmlFor="blog-search" className="sr-only">
            Search blog articles
          </label>
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 outline-none dark:text-white"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear blog search"
              className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
          {blogCategories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={active}
                className={`whitespace-nowrap rounded-xl border px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'border-[#2563EB] bg-blue-50 text-[#1D4ED8] dark:border-blue-500 dark:bg-blue-950/70 dark:text-blue-300'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-blue-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center dark:border-slate-700 dark:bg-slate-900/50">
          <p className="text-base font-semibold text-slate-900 dark:text-white">
            No articles matched “{query}”
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
            }}
            className="mt-4 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
          >
            Show All Articles
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <ArticleCard
              key={article.slug}
              article={article}
              onOpen={(slug) => onNavigate({ page: 'article', slug })}
            />
          ))}
        </div>
      )}
    </div>
  );
}
