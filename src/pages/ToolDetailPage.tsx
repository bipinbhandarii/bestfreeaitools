import React from 'react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ExternalLink,
  XCircle,
} from 'lucide-react';
import { TOOLS } from '../data/tools';
import { RouteView } from '../types';
import { StarRating, ToolLogo, VerifiedBadge } from '../components/Icons';
import { ToolCard } from '../components/ToolCard';
import { Newsletter } from '../components/Newsletter';

interface ToolDetailPageProps {
  slug: string;
  bookmarkedSlugs: string[];
  onToggleBookmark: (slug: string) => void;
  onNavigate: (route: RouteView) => void;
}

export function ToolDetailPage({
  slug,
  bookmarkedSlugs,
  onToggleBookmark,
  onNavigate,
}: ToolDetailPageProps) {
  const tool = TOOLS.find((t) => t.slug === slug);

  if (!tool) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Tool not found
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          We couldn&apos;t find that AI tool in our directory.
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ name: 'home' })}
          className="mt-6 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
        >
          Back to Homepage
        </button>
      </div>
    );
  }

  const isSaved = bookmarkedSlugs.includes(tool.slug);
  const relatedTools = TOOLS.filter(
    (t) =>
      t.slug !== tool.slug &&
      (t.category === tool.category || t.tags.some((tag) => tool.tags.includes(tag)))
  ).slice(0, 3);

  return (
    <div>
      {/* Header Band */}
      <section className="hero-surface border-b border-slate-200/70 dark:border-slate-800/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'home' })}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all tools</span>
          </button>

          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 card-shadow">
            <div className="flex flex-col sm:flex-row sm:items-start gap-6">
              <ToolLogo slug={tool.slug} size="lg" />

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-wide">
                    {tool.freeLabel}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 text-xs font-semibold">
                    {tool.category}
                  </span>
                </div>

                <h1 className="inline-flex items-center gap-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                  <span>{tool.name}</span>
                  {tool.verified && <VerifiedBadge />}
                </h1>

                <div className="mt-2.5">
                  <StarRating rating={tool.rating} reviewCount={`${tool.reviewCount} reviews`} />
                </div>

                <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                  {tool.description}
                </p>

                <div className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-slate-700 dark:text-slate-200">
                    Best for:
                  </span>{' '}
                  {tool.bestFor}
                </div>

                {/* Big Primary CTA + Save */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={tool.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-base font-bold shadow-md shadow-blue-600/20 transition-colors"
                  >
                    <span>Try Free Tool</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    aria-pressed={isSaved}
                    onClick={() => onToggleBookmark(tool.slug)}
                    className={`inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border text-sm font-semibold transition-colors ${
                      isSaved
                        ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-500 text-blue-700 dark:text-blue-300'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                    <span>{isSaved ? 'Saved' : 'Save Tool'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Details Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Free Plan Details */}
        <section className="bg-blue-50/70 dark:bg-blue-950/30 rounded-2xl border border-blue-200/70 dark:border-blue-800/60 p-6 sm:p-7">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mb-4">
            Free Plan Details
          </h2>
          <ul className="space-y-3">
            {tool.freePlanDetails.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-700 dark:text-slate-200"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Pros & Cons */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 card-shadow">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white mb-4">
              Pros
            </h2>
            <ul className="space-y-3">
              {tool.pros.map((pro) => (
                <li
                  key={pro}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 card-shadow">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white mb-4">
              Cons
            </h2>
            <ul className="space-y-3">
              {tool.cons.map((con) => (
                <li
                  key={con}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                >
                  <XCircle className="w-4 h-4 text-rose-500 dark:text-rose-400 shrink-0 mt-0.5" />
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How to Use Steps */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 card-shadow">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mb-5">
            How to Use {tool.name}
          </h2>
          <ol className="space-y-4">
            {tool.howToUse.map((step, index) => (
              <li key={step} className="flex items-start gap-4">
                <span className="w-8 h-8 rounded-xl bg-blue-600 text-white text-sm font-bold inline-flex items-center justify-center shrink-0 tabular-nums">
                  {index + 1}
                </span>
                <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 pt-1 leading-relaxed">
                  {step}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-7 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Ready to test <strong className="text-slate-900 dark:text-white">{tool.name}</strong> yourself?
            </p>
            <a
              href={tool.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold transition-colors"
            >
              <span>Try Free Tool</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </section>

        {/* Related Tools */}
        {relatedTools.length > 0 && (
          <section className="pt-4">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-5">
              Similar Free AI Tools
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedTools.map((rel) => (
                <ToolCard
                  key={rel.id}
                  tool={rel}
                  onSelect={(nextSlug) => onNavigate({ name: 'tool', slug: nextSlug })}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      <Newsletter />
    </div>
  );
}
