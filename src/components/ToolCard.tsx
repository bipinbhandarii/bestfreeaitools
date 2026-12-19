import { ArrowRight, BadgeCheck, Bookmark, Star } from 'lucide-react';
import type { Tool } from '../types/directory';
import { ToolLogo } from './ToolLogo';

interface ToolCardProps {
  tool: Tool;
  onOpen: (slug: string) => void;
  isBookmarked?: boolean;
  onToggleBookmark?: (slug: string) => void;
}

export function ToolCard({
  tool,
  onOpen,
  isBookmarked = false,
  onToggleBookmark,
}: ToolCardProps) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_6px_24px_-10px_rgba(15,23,42,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-[0_18px_36px_-14px_rgba(37,99,235,0.2)] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700">
      <div className="flex items-start justify-between gap-3">
        <a
          href={`/tool/${tool.slug}`}
          onClick={(e) => {
            e.preventDefault();
            onOpen(tool.slug);
          }}
          className="rounded-2xl transition-transform duration-200 group-hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          aria-label={`View ${tool.name} details`}
        >
          <ToolLogo slug={tool.slug} name={tool.name} size="md" />
        </a>

        <div className="flex items-center gap-1.5">
          <span className="rounded-md bg-[#DCFCE7] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#15803D] dark:bg-emerald-950/70 dark:text-emerald-300">
            {tool.freeLabel}
          </span>
          {onToggleBookmark && (
            <button
              type="button"
              onClick={() => onToggleBookmark(tool.slug)}
              aria-label={isBookmarked ? `Remove ${tool.name} from saved` : `Save ${tool.name}`}
              aria-pressed={isBookmarked}
              className={`flex h-7 w-7 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                isBookmarked
                  ? 'border-blue-200 bg-blue-50 text-[#2563EB] dark:border-blue-800 dark:bg-blue-950/70 dark:text-blue-400'
                  : 'border-slate-200/80 bg-white text-slate-400 hover:border-blue-200 hover:text-[#2563EB] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:text-blue-400'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <h3 className="flex items-center gap-1.5 text-[17px] font-bold tracking-tight text-slate-900 dark:text-white">
          <a
            href={`/tool/${tool.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onOpen(tool.slug);
            }}
            className="transition-colors hover:text-[#2563EB] dark:hover:text-blue-400 focus-visible:outline-none focus-visible:underline"
          >
            {tool.name}
          </a>
          {tool.verified && (
            <BadgeCheck
              className="h-4 w-4 shrink-0 fill-[#2563EB] text-white dark:fill-blue-500"
              aria-label="Verified free tier"
            />
          )}
        </h3>
        <span className="truncate text-xs font-medium text-slate-500 dark:text-slate-400">
          {tool.category}
          {tool.tags[0] ? ` · ${tool.tags[0]}` : ''}
        </span>
      </div>

      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {tool.tagline}
      </p>

      <div className="mt-3.5 flex items-center gap-1.5 text-sm">
        <div className="flex items-center gap-0.5" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className={`h-3.5 w-3.5 ${
                star <= Math.round(tool.rating)
                  ? 'fill-amber-400 text-amber-400'
                  : 'fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700'
              }`}
            />
          ))}
        </div>
        <span className="font-semibold text-slate-800 tabular-nums dark:text-slate-200">
          {tool.rating.toFixed(1)}
        </span>
        <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
          ({tool.reviewCount})
        </span>
      </div>

      <div className="mt-auto pt-4">
        <a
          href={`/tool/${tool.slug}`}
          onClick={(e) => {
            e.preventDefault();
            onOpen(tool.slug);
          }}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-xs shadow-blue-600/15 transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
          <span>Try Free</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
        </a>
      </div>
    </article>
  );
}
