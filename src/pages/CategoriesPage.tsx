import { ArrowRight } from 'lucide-react';
import type { AppRoute, Tool } from '../types/directory';
import { CATEGORIES } from '../data/categories';
import { filterTools, getCategoryToolCount } from '../utils/directory';
import { CategoryIcon } from '../components/CategoryIcon';

interface CategoriesPageProps {
  tools: Tool[];
  onNavigate: (route: AppRoute) => void;
}

export function CategoriesPage({ tools, onNavigate }: CategoriesPageProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          Browse AI Tools by Category
        </h1>
        <p className="mt-2.5 text-base leading-relaxed text-slate-600 dark:text-slate-400">
          Jump straight to the best free AI tools for video editing, images, writing, studying, logos, voiceovers, and coding.
        </p>
      </div>

      <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((category) => {
          const count = getCategoryToolCount(tools, category.id);
          const previewNames = filterTools(tools, category.id)
            .slice(0, 3)
            .map((t) => t.name)
            .join(', ');

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onNavigate({ page: 'tools', category: category.id })}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-[0_6px_24px_-10px_rgba(15,23,42,0.08)] transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_14px_32px_-12px_rgba(37,99,235,0.16)] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-800 cursor-pointer"
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${category.accentBg} ${category.accentText} ${category.darkAccentBg} ${category.darkAccentText}`}
                >
                  <CategoryIcon category={category.id} className="h-6 w-6" />
                </span>
                <span className="text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400">
                  {count} {count === 1 ? 'tool' : 'tools'}
                </span>
              </div>

              <h2 className="mt-5 text-xl font-bold text-slate-900 group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-blue-400">
                {category.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {category.description}
              </p>

              <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                Popular: <span className="font-medium text-slate-700 dark:text-slate-300">{previewNames}</span>
              </p>

              <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-[#2563EB] dark:text-blue-400">
                <span>Explore {category.name}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
