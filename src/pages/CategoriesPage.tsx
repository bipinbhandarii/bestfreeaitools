import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES, TOOLS } from '../data/tools';
import { RouteView } from '../types';
import { filterTools } from '../utils/filters';
import { CategoryIcon } from '../components/Icons';
import { Newsletter } from '../components/Newsletter';

interface CategoriesPageProps {
  onNavigate: (route: RouteView) => void;
}

export function CategoriesPage({ onNavigate }: CategoriesPageProps) {
  return (
    <div>
      <section className="hero-surface border-b border-slate-200/70 dark:border-slate-800/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            Explore AI Tool Categories
          </h1>
          <p className="mt-2.5 text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            Jump straight into the right category to find free AI tools built for your exact task.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => {
            const catTools = filterTools(TOOLS, '', cat.id);
            return (
              <div
                key={cat.id}
                className="flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 card-shadow transition-all hover:-translate-y-0.5"
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span
                    className={`w-12 h-12 rounded-2xl inline-flex items-center justify-center ${cat.iconBg} ${cat.iconColor}`}
                  >
                    <CategoryIcon category={cat.id} className="w-6 h-6" />
                  </span>
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md tabular-nums">
                    {catTools.length} {catTools.length === 1 ? 'tool' : 'tools'}
                  </span>
                </div>

                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  {cat.label} AI Tools
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {cat.description}
                </p>

                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5">
                  {catTools.slice(0, 4).map((tool) => (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => onNavigate({ name: 'tool', slug: tool.slug })}
                      className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-950/60 dark:hover:text-blue-400 transition-colors"
                    >
                      {tool.name}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'tools', initialCategory: cat.id })
                  }
                  className="mt-5 inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
                >
                  <span>Browse {cat.label} Tools</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
