import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import { RouteView } from '../types';
import { filterArticles } from '../utils/filters';
import { ArticleCard } from '../components/ArticleCard';
import { Newsletter } from '../components/Newsletter';

interface BlogPageProps {
  initialQuery?: string;
  onNavigate: (route: RouteView) => void;
}

const BLOG_CATEGORIES = ['All', 'Guide', 'Video', 'Photo', 'Voice', 'Logo', 'Coding'];

export function BlogPage({ initialQuery = '', onNavigate }: BlogPageProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState('All');

  const filtered = useMemo(
    () => filterArticles(ARTICLES, query, category),
    [query, category]
  );

  return (
    <div>
      <section className="hero-surface border-b border-slate-200/70 dark:border-slate-800/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            AI Guides, Tips &amp; Reviews
          </h1>
          <p className="mt-2.5 text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            Practical tutorials, honest comparisons, and curated tool lists to help you get better results with free AI tools.
          </p>

          <div className="mt-7 max-w-xl flex items-center gap-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 shadow-xs focus-within:ring-2 focus-within:ring-blue-600/30 focus-within:border-blue-600">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <label htmlFor="blog-search" className="sr-only">
              Search blog articles
            </label>
            <input
              id="blog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="flex-1 min-w-0 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear article search"
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {BLOG_CATEGORIES.map((cat) => {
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

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                onSelect={(slug) => onNavigate({ name: 'article', slug })}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 py-14 text-center">
            <p className="text-base font-semibold text-slate-900 dark:text-white">
              No articles match &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
              className="mt-4 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
            >
              Show All Articles
            </button>
          </div>
        )}
      </section>

      <Newsletter />
    </div>
  );
}
