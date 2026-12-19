import { ArrowRight, Clock } from 'lucide-react';
import type { Article } from '../types/directory';
import { ArticleCover } from './ArticleCover';

interface ArticleCardProps {
  article: Article;
  onOpen: (slug: string) => void;
}

const categoryStyle: Record<string, string> = {
  Guide: 'bg-blue-50 text-[#2563EB] dark:bg-blue-950/70 dark:text-blue-300',
  Video: 'bg-violet-50 text-violet-700 dark:bg-violet-950/70 dark:text-violet-300',
  Photo: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300',
  Writing: 'bg-amber-50 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300',
  Voice: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300',
  Logo: 'bg-rose-50 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300',
};

export function ArticleCard({ article, onOpen }: ArticleCardProps) {
  const catClass =
    categoryStyle[article.category] ??
    'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_6px_24px_-10px_rgba(15,23,42,0.08)] transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_14px_32px_-12px_rgba(37,99,235,0.14)] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-800">
      <a
        href={`/blog/${article.slug}`}
        onClick={(e) => {
          e.preventDefault();
          onOpen(article.slug);
        }}
        className="block overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        aria-label={`Read ${article.title}`}
      >
        <div className="transition-transform duration-200 group-hover:scale-[1.02]">
          <ArticleCover variant={article.coverVariant} />
        </div>
      </a>

      <div className="flex flex-1 flex-col p-5">
        <div>
          <span
            className={`inline-block rounded-md px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${catClass}`}
          >
            {article.category}
          </span>
        </div>

        <h3 className="mt-3 text-[17px] font-bold leading-snug tracking-tight text-slate-900 dark:text-white">
          <a
            href={`/blog/${article.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onOpen(article.slug);
            }}
            className="transition-colors hover:text-[#2563EB] dark:hover:text-blue-400 focus-visible:outline-none focus-visible:underline"
          >
            {article.title}
          </a>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {article.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white ${article.authorColor}`}
              aria-hidden="true"
            >
              {article.authorInitials}
            </span>
            <div className="truncate">
              <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                {article.author}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {article.date}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-0.5">
            <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
              <Clock className="h-3 w-3" />
              {article.readTime}
            </span>
            <a
              href={`/blog/${article.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onOpen(article.slug);
              }}
              className="inline-flex items-center gap-1 font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] dark:text-blue-400"
            >
              <span>Read More</span>
              <ArrowRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
