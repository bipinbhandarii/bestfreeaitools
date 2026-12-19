import React from 'react';
import { ArrowLeft, Calendar, Check, Clock } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import { TOOLS } from '../data/tools';
import { RouteView } from '../types';
import { ArticleIllustration } from '../components/Illustrations';
import { ToolCard } from '../components/ToolCard';
import { Newsletter } from '../components/Newsletter';

interface ArticleDetailPageProps {
  slug: string;
  onNavigate: (route: RouteView) => void;
}

export function ArticleDetailPage({ slug, onNavigate }: ArticleDetailPageProps) {
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Article not found
        </h1>
        <button
          type="button"
          onClick={() => onNavigate({ name: 'blog' })}
          className="mt-6 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
        >
          Back to Blog
        </button>
      </div>
    );
  }

  const relatedTools = TOOLS.filter((t) =>
    article.relatedToolSlugs.includes(t.slug)
  );

  return (
    <div>
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'blog' })}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all articles</span>
        </button>

        {/* Header */}
        <header>
          <div className="inline-flex items-center px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wide mb-4">
            {article.categoryBadge}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-tight text-slate-950 dark:text-white">
            {article.title}
          </h1>

          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {article.excerpt}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <span
                className={`w-10 h-10 rounded-full ${article.authorColor} text-white text-xs font-bold inline-flex items-center justify-center`}
                aria-hidden="true"
              >
                {article.authorInitials}
              </span>
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {article.author}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {article.authorRole}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {article.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {article.readTime}
              </span>
            </div>
          </div>
        </header>

        {/* Hero Visual */}
        <div className="mt-8 rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 aspect-[16/9] card-shadow">
          <ArticleIllustration type={article.illustrationKey} className="w-full h-full" />
        </div>

        {/* Reading Body */}
        <div className="mt-10 max-w-3xl space-y-9">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3.5">
                {section.heading}
              </h2>
              <div className="space-y-4">
                {section.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-[16px] sm:text-[17px] leading-[1.75] text-slate-700 dark:text-slate-300"
                  >
                    {para}
                  </p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-4 space-y-2.5 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200/70 dark:border-slate-800 p-5">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-[15px] text-slate-700 dark:text-slate-300"
                    >
                      <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-1" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </article>

      {/* Related Tools at Bottom */}
      {relatedTools.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-200/80 dark:border-slate-800/80">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2">
            Related Free AI Tools
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
            Tools mentioned in this guide that you can try for free right now.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedTools.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                onSelect={(nextSlug) => onNavigate({ name: 'tool', slug: nextSlug })}
              />
            ))}
          </div>
        </section>
      )}

      <Newsletter />
    </div>
  );
}
