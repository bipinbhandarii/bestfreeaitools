import { ArrowRight, CheckCircle2, RefreshCw, ShieldCheck } from 'lucide-react';
import type { AppRoute } from '../types/directory';

interface AboutPageProps {
  toolCount: number;
  articleCount: number;
  onNavigate: (route: AppRoute) => void;
}

export function AboutPage({ toolCount, articleCount, onNavigate }: AboutPageProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
        About BestFreeAITools
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
        bestfreeaitools.online helps students, creators, and small business owners cut through hype and find genuinely useful AI tools that offer real free plans.
      </p>

      {/* Honest directory metrics */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-2xl font-extrabold text-[#2563EB] tabular-nums dark:text-blue-400">
            {toolCount}
          </div>
          <div className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">
            Featured verified free tools
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-2xl font-extrabold text-[#2563EB] tabular-nums dark:text-blue-400">
            {articleCount}
          </div>
          <div className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">
            Step-by-step free AI guides
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-2xl font-extrabold text-[#2563EB] tabular-nums dark:text-blue-400">
            7
          </div>
          <div className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">
            Curated workflow categories
          </div>
        </div>
      </div>

      <section className="mt-12 space-y-6">
        <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
          How we review every tool
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <ShieldCheck className="h-6 w-6 text-[#2563EB] dark:text-blue-400" />
            <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
              Real free plans first
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              We document daily limits, credit caps, and watermarks clearly before you sign up.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <CheckCircle2 className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
              Balanced pros &amp; cons
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Every listing highlights what works well and where a free tier hits practical limits.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <RefreshCw className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
            <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
              Regular updates
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              AI pricing shifts fast, so readers can flag outdated quotas anytime via our Contact page.
            </p>
          </div>
        </div>
      </section>

      <div className="mt-12 flex flex-wrap items-center gap-4 rounded-3xl border border-blue-100 bg-blue-50/70 p-6 sm:p-8 dark:border-blue-900/60 dark:bg-blue-950/30">
        <div className="flex-1">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Know a great free AI tool?
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Send us your recommendation and our editors will test the free plan.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'contact' })}
          className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
        >
          <span>Submit a Tool</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
