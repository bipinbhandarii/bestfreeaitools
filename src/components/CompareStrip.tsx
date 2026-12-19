import { ArrowRight, Check, Star } from 'lucide-react';
import type { Tool } from '../types/directory';
import { ToolLogo } from './ToolLogo';

interface CompareStripProps {
  tools: Tool[];
  onOpenTool: (slug: string) => void;
}

const featuredSlugs = ['chatgpt', 'canva-ai', 'leonardo-ai', 'runway', 'elevenlabs', 'perplexity'];

export function CompareStrip({ tools, onOpenTool }: CompareStripProps) {
  const rows = featuredSlugs
    .map((slug) => tools.find((tool) => tool.slug === slug))
    .filter((tool): tool is Tool => Boolean(tool));

  return (
    <section
      aria-labelledby="compare-heading"
      className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2
            id="compare-heading"
            className="text-2xl font-bold tracking-tight text-slate-950 sm:text-[26px] dark:text-white"
          >
            Quick Free Plan Comparison
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            See what each top tool actually includes on its free tier before you sign up.
          </p>
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_28px_-14px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-slate-900">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
                <th className="px-5 py-3.5">Tool</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">What’s Included Free</th>
                <th className="px-4 py-3.5">Card Required</th>
                <th className="px-4 py-3.5 text-right">Rating</th>
                <th className="px-5 py-3.5 text-right">Review</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {rows.map((tool) => (
                <tr
                  key={tool.slug}
                  className="transition-colors hover:bg-blue-50/40 dark:hover:bg-slate-800/60"
                >
                  <td className="px-5 py-3.5">
                    <button
                      type="button"
                      onClick={() => onOpenTool(tool.slug)}
                      className="flex items-center gap-3 text-left font-semibold text-slate-900 hover:text-[#2563EB] dark:text-white dark:hover:text-blue-400 cursor-pointer"
                    >
                      <ToolLogo slug={tool.slug} name={tool.name} size="sm" />
                      <span className="whitespace-nowrap">{tool.name}</span>
                    </button>
                  </td>
                  <td className="px-4 py-3.5 text-slate-600 dark:text-slate-300">
                    {tool.category}
                  </td>
                  <td className="max-w-xs px-4 py-3.5 text-slate-600 dark:text-slate-400">
                    {tool.freePlanDetails.limits[0]}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap font-medium text-emerald-700 dark:text-emerald-400">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      {tool.freePlanDetails.creditCardRequired ? 'Optional' : 'No'}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-800 tabular-nums dark:text-slate-200">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                      {tool.rating.toFixed(1)}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => onOpenTool(tool.slug)}
                      className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] dark:text-blue-400 cursor-pointer"
                    >
                      <span>Details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
