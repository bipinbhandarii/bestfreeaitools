import { useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Bookmark,
  Check,
  CheckCircle2,
  ExternalLink,
  Share2,
  Star,
  XCircle,
} from 'lucide-react';
import type { AppRoute, Tool } from '../types/directory';
import { getRelatedTools } from '../utils/directory';
import { ToolLogo } from '../components/ToolLogo';
import { ToolCard } from '../components/ToolCard';

interface ToolDetailPageProps {
  tool?: Tool;
  allTools: Tool[];
  isBookmarked: boolean;
  onToggleBookmark: (slug: string) => void;
  onNavigate: (route: AppRoute) => void;
}

export function ToolDetailPage({
  tool,
  allTools,
  isBookmarked,
  onToggleBookmark,
  onNavigate,
}: ToolDetailPageProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    const shareUrl = `${window.location.origin}/tool/${tool?.slug ?? ''}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // Clipboard API may be restricted in some preview frames
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  if (!tool) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Tool not found</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          We couldn’t find that AI tool in the directory.
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'tools' })}
          className="mt-6 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
        >
          Browse All Tools
        </button>
      </div>
    );
  }

  const related = getRelatedTools(allTools, tool, 3);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate({ page: 'home' });
          }}
          className="hover:text-[#2563EB] dark:hover:text-blue-400"
        >
          Home
        </a>
        <span aria-hidden="true">/</span>
        <a
          href={`/tools?category=${tool.category}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate({ page: 'tools', category: tool.category });
          }}
          className="hover:text-[#2563EB] dark:hover:text-blue-400"
        >
          {tool.category}
        </a>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-slate-900 dark:text-white">{tool.name}</span>
      </nav>

      {/* Main Hero Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_10px_36px_-14px_rgba(15,23,42,0.1)] sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <ToolLogo slug={tool.slug} name={tool.name} size="lg" />
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
                  {tool.name}
                </h1>
                {tool.verified && (
                  <BadgeCheck
                    className="h-6 w-6 fill-[#2563EB] text-white dark:fill-blue-500"
                    aria-label="Verified tool"
                  />
                )}
                <span className="rounded-md bg-[#DCFCE7] px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-[#15803D] dark:bg-emerald-950/70 dark:text-emerald-300">
                  {tool.freeLabel}
                </span>
              </div>

              <p className="mt-2 max-w-xl text-base text-slate-600 dark:text-slate-300">
                {tool.tagline}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                <div className="inline-flex items-center gap-1.5">
                  <div className="flex items-center gap-0.5" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-4 w-4 ${
                          star <= Math.round(tool.rating)
                            ? 'fill-amber-400 text-amber-400'
                            : 'fill-slate-200 text-slate-200 dark:fill-slate-700'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-bold text-slate-900 tabular-nums dark:text-white">
                    {tool.rating.toFixed(1)}
                  </span>
                  <span className="text-slate-500 tabular-nums dark:text-slate-400">
                    ({tool.reviewCount} reviews)
                  </span>
                </div>
                <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
                <span className="font-medium text-slate-600 dark:text-slate-400">
                  Category: {tool.category}
                </span>
                <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
                <span className="text-slate-500 dark:text-slate-400">
                  Updated {tool.updatedAt}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-stretch shrink-0">
            <a
              href={tool.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-blue-600/25 transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <span>Try Free Tool</span>
              <ExternalLink className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => onToggleBookmark(tool.slug)}
              aria-pressed={isBookmarked}
              className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                isBookmarked
                  ? 'border-[#2563EB] bg-blue-50 text-[#1D4ED8] dark:border-blue-500 dark:bg-blue-950/70 dark:text-blue-300'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
              <span>{isBookmarked ? 'Saved' : 'Save Tool'}</span>
            </button>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4" />
                  <span>Share Link</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-7 border-t border-slate-100 pt-6 dark:border-slate-800">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            About {tool.name}
          </h2>
          <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">
            {tool.description}
          </p>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
            <strong className="text-slate-800 dark:text-slate-200">Best for:</strong> {tool.bestFor}
          </p>
        </div>
      </div>

      {/* Free Plan Details */}
      <section
        aria-labelledby="free-plan-heading"
        className="mt-8 rounded-3xl border border-emerald-200/80 bg-emerald-50/50 p-6 sm:p-8 dark:border-emerald-900/60 dark:bg-emerald-950/25"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            id="free-plan-heading"
            className="text-xl font-bold text-slate-900 dark:text-white"
          >
            Free Plan Details
          </h2>
          <span className="rounded-md bg-[#DCFCE7] px-2.5 py-1 text-xs font-bold text-[#15803D] dark:bg-emerald-900/70 dark:text-emerald-300">
            {tool.freePlanDetails.creditCardRequired
              ? 'Card may be required'
              : 'No credit card required'}
          </span>
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
          {tool.freePlanDetails.summary}
        </p>
        <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {tool.freePlanDetails.limits.map((limit) => (
            <li
              key={limit}
              className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
            >
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>{limit}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Pros & Cons */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <section
          aria-labelledby="pros-heading"
          className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <h2
            id="pros-heading"
            className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white"
          >
            <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <span>Pros</span>
          </h2>
          <ul className="mt-4 space-y-3">
            {tool.pros.map((pro) => (
              <li
                key={pro}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="cons-heading"
          className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <h2
            id="cons-heading"
            className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white"
          >
            <XCircle className="h-5 w-5 text-rose-500 dark:text-rose-400" />
            <span>Cons</span>
          </h2>
          <ul className="mt-4 space-y-3">
            {tool.cons.map((con) => (
              <li
                key={con}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" aria-hidden="true" />
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* How to Use Steps */}
      <section
        aria-labelledby="howto-heading"
        className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900"
      >
        <h2
          id="howto-heading"
          className="text-xl font-bold text-slate-900 dark:text-white"
        >
          How to Use {tool.name}
        </h2>
        <ol className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {tool.howToUse.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-[#2563EB] tabular-nums dark:bg-blue-950/70 dark:text-blue-300">
                {index + 1}
              </span>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {step.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6 dark:border-slate-800">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'tools' })}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#2563EB] dark:text-slate-300 dark:hover:text-blue-400 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to all tools</span>
          </button>

          <a
            href={tool.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#1D4ED8]"
          >
            <span>Try Free Tool</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Related Tools */}
      <section aria-labelledby="related-tools-heading" className="mt-12">
        <h2
          id="related-tools-heading"
          className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white"
        >
          Related Free AI Tools
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <ToolCard
              key={item.slug}
              tool={item}
              onOpen={(slug) => onNavigate({ page: 'tool', slug })}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
