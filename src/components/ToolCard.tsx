import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Tool } from '../types';
import { StarRating, ToolLogo, VerifiedBadge } from './Icons';

interface ToolCardProps {
  tool: Tool;
  onSelect: (slug: string) => void;
}

export function ToolCard({ tool, onSelect }: ToolCardProps) {
  return (
    <article className="group flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 card-shadow transition-all duration-200 hover:-translate-y-0.5">
      {/* Top row: Icon + FREE badge */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <button
          type="button"
          onClick={() => onSelect(tool.slug)}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-2xl"
          aria-label={`View ${tool.name} details`}
        >
          <ToolLogo slug={tool.slug} size="md" />
        </button>

        <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold tracking-wide uppercase">
          {tool.freeLabel}
        </span>
      </div>

      {/* Title + verified */}
      <button
        type="button"
        onClick={() => onSelect(tool.slug)}
        className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md"
      >
        <h3 className="inline-flex items-center gap-1.5 text-[17px] font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
          <span>{tool.name}</span>
          {tool.verified && <VerifiedBadge />}
        </h3>
      </button>

      {/* One-line description */}
      <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2 min-h-[42px]">
        {tool.shortDescription}
      </p>

      {/* Category & Rating */}
      <div className="mt-3.5 mb-4 flex items-center justify-between gap-2 flex-wrap">
        <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/15 px-2.5 py-0.5 rounded-md">
          {tool.category}
        </span>
        <StarRating rating={tool.rating} reviewCount={tool.reviewCount} compact />
      </div>

      {/* CTA Button */}
      <button
        type="button"
        onClick={() => onSelect(tool.slug)}
        className="mt-auto w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
      >
        <span>Try Free</span>
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
      </button>
    </article>
  );
}
