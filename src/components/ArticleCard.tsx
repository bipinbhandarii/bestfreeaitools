import React from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { Article } from '../types';
import { ArticleIllustration } from './Illustrations';

interface ArticleCardProps {
  article: Article;
  onSelect: (slug: string) => void;
}

const BADGE_STYLES: Record<Article['categoryBadge'], string> = {
  GUIDE: 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300',
  VIDEO: 'bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300',
  PHOTO: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  VOICE: 'bg-purple-50 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300',
  LOGO: 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
  CODING: 'bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300',
};

export function ArticleCard({ article, onSelect }: ArticleCardProps) {
  return (
    <article className="group flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden card-shadow transition-all duration-200 hover:-translate-y-0.5">
      <button
        type="button"
        onClick={() => onSelect(article.slug)}
        className="w-full aspect-[16/9] overflow-hidden block focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600"
        aria-label={`Read ${article.title}`}
      >
        <ArticleIllustration
          type={article.illustrationKey}
          className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </button>

      <div className="flex flex-col flex-1 p-5">
        <div className="mb-2.5">
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold tracking-wide uppercase ${
              BADGE_STYLES[article.categoryBadge]
            }`}
          >
            {article.categoryBadge}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(article.slug)}
          className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md"
        >
          <h3 className="text-[17px] font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
            {article.title}
          </h3>
        </button>

        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
          {article.excerpt}
        </p>

        <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800/80">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className={`w-8 h-8 rounded-full ${article.authorColor} text-white text-[11px] font-bold inline-flex items-center justify-center shrink-0`}
              aria-hidden="true"
            >
              {article.authorInitials}
            </span>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                {article.author}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {article.date}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-end shrink-0">
            <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
              <Clock className="w-3 h-3" />
              {article.readTime}
            </span>
            <button
              type="button"
              onClick={() => onSelect(article.slug)}
              className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
            >
              <span>Read More</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
